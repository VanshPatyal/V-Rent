#include "crow.h"
#include "crow/middlewares/cors.h"
#include <queue>
#include <unordered_map>
#include <string>
#include <iostream>
#include <mutex>
#include <algorithm>
#include <vector>
using namespace std;
// 1. The custom struct for our Priority Queue
struct UserRequest {
    string name;
    int car_id;
    int priority;

    // We overload the '<' operator so the Max-Heap knows to sort by priority number.
    bool operator<(const UserRequest& other) const {
        return priority < other.priority; 
    }
};

// 2. The Hash Map pairing a car_id to its specific Waitlist (Priority Queue)
unordered_map<int, std::priority_queue<UserRequest>> waitlists;

// 3. Thread safety: mutex to protect waitlist operations
mutex waitlist_mutex;

// 4. Helper: Get priority label string from priority value
string getPriorityLabel(int priority) {
    if (priority >= 10) return "Premium";
    if (priority >= 5) return "VIP";
    return "Standard";
}

// 5. Helper: Calculate estimated waiting time
string getEstimatedWaitTime(int waitlistCount, int priority = 1) {
    if (waitlistCount <= 0) return "Instant pickup";
    int baseMinutes = (priority >= 10) ? 45 : (priority >= 5) ? 70 : 95;
    int minutes = std::max(25, baseMinutes + waitlistCount * 20);
    int hours = minutes / 60;
    int mins = minutes % 60;
    if (hours > 0) {
        return std::to_string(hours) + "h " + std::to_string(mins) + "m";
    }
    return std::to_string(mins) + "m";
}

// 6. Helper: Build a JSON response containing the full waitlist state for a car_id.
// Returns the position of new_user_name (if found) via position_out parameter.
crow::json::wvalue buildWaitlistJson(int car_id, const std::string& new_user_name = "", int* position_out = nullptr) {
    crow::json::wvalue response;

lock_guard<std::mutex> lock(waitlist_mutex);

    // Check if waitlist exists and has entries
    auto it = waitlists.find(car_id);
    bool has_waitlist = (it != waitlists.end() && !it->second.empty());

    if (!has_waitlist) {
        response["available"] = true;
        response["message"] = "Vehicle is available for booking.";
        response["waitlist_count"] = 0;
        response["position"] = 0;
        response["queue"] = crow::json::wvalue::list();
        if (position_out) *position_out = 0;
        return response;
    }

    // Build a sorted copy of the queue (priority queue doesn't support iteration)
    auto pq_copy = it->second;
vector<UserRequest> sorted_entries;
    while (!pq_copy.empty()) {
        sorted_entries.push_back(pq_copy.top());
        pq_copy.pop();
    }

    // Build the queue array for the JSON response
    crow::json::wvalue::list queue_list;
    int position = 0;
    int found_position = 0;

    for (const auto& entry : sorted_entries) {
        position++;
        crow::json::wvalue entry_json;
        entry_json["name"] = entry.name;
        entry_json["priority"] = entry.priority;
        entry_json["priority_label"] = getPriorityLabel(entry.priority);
        entry_json["position"] = position;
        queue_list.push_back(std::move(entry_json));

        if (!new_user_name.empty() && entry.name == new_user_name) {
            found_position = position;
        }
    }

    response["available"] = false;
    response["message"] = "Vehicle is currently unavailable. A priority waitlist is active.";
    response["waitlist_count"] = (int)sorted_entries.size();
    response["queue"] = std::move(queue_list);

    // Find the position of the new user if provided
    if (found_position > 0) {
        int user_priority = 1;
        auto pq_copy2 = it->second;
        for (int i = 0; i < found_position; i++) {
            if (i == found_position - 1) {
                user_priority = pq_copy2.top().priority;
                break;
            }
            pq_copy2.pop();
        }
        response["position"] = found_position;
        response["estimated_waiting_time"] = getEstimatedWaitTime(found_position, user_priority);
        if (position_out) *position_out = found_position;
    } else {
        response["position"] = 0;
        response["estimated_waiting_time"] = getEstimatedWaitTime((int)sorted_entries.size());
        if (position_out) *position_out = 0;
    }

    return response;
}

// 7. Helper: CORS headers for all responses
void addCorsHeaders(crow::response& res) {
    res.add_header("Access-Control-Allow-Origin", "*");
    res.add_header("Access-Control-Allow-Methods", "POST, GET, OPTIONS");
    res.add_header("Access-Control-Allow-Headers", "Content-Type");
    res.add_header("Content-Type", "application/json");
}

int main() {
    // Initialize the web server with CORS middleware
    // so OPTIONS preflight and all responses include proper CORS headers.
    crow::App<crow::CORSHandler> app;

    // ---- OPTIONS handlers for CORS preflight ----
    CROW_ROUTE(app, "/book").methods(crow::HTTPMethod::OPTIONS)([]() {
        auto res = crow::response(200);
        addCorsHeaders(res);
        return res;
    });

    CROW_ROUTE(app, "/waitlist/<int>").methods(crow::HTTPMethod::OPTIONS)([](int) {
        auto res = crow::response(200);
        addCorsHeaders(res);
        return res;
    });

    CROW_ROUTE(app, "/waitlist").methods(crow::HTTPMethod::OPTIONS)([]() {
        auto res = crow::response(200);
        addCorsHeaders(res);
        return res;
    });

    // ---- GET /waitlist - Return all waitlists overview ----
    CROW_ROUTE(app, "/waitlist").methods(crow::HTTPMethod::GET)([]() {
        crow::response res;
        addCorsHeaders(res);

        crow::json::wvalue response;
        crow::json::wvalue::list all_waitlists;

        {
            lock_guard<std::mutex> lock(waitlist_mutex);
            for (const auto& pair : waitlists) {
                int car_id = pair.first;
                auto pq = pair.second;
                if (pq.empty()) continue;

                crow::json::wvalue entry;
                entry["car_id"] = car_id;
                entry["waitlist_count"] = (int)pq.size();

                crow::json::wvalue::list queue_list;
                int pos = 0;
                auto pq_copy = pq;
                while (!pq_copy.empty()) {
                    pos++;
                    auto top = pq_copy.top();
                    pq_copy.pop();
                    crow::json::wvalue user_entry;
                    user_entry["name"] = top.name;
                    user_entry["priority"] = top.priority;
                    user_entry["priority_label"] = getPriorityLabel(top.priority);
                    user_entry["position"] = pos;
                    queue_list.push_back(std::move(user_entry));
                }
                entry["queue"] = std::move(queue_list);
                all_waitlists.push_back(std::move(entry));
            }
        }

        response["waitlists"] = std::move(all_waitlists);
        res.body = response.dump();
        return res;
    });

    // ---- GET /waitlist/<car_id> - Return waitlist for a specific vehicle ----
    CROW_ROUTE(app, "/waitlist/<int>").methods(crow::HTTPMethod::GET)([](int car_id) {
        crow::response res;
        addCorsHeaders(res);

        auto waitlist_response = buildWaitlistJson(car_id);
        res.body = waitlist_response.dump();
        return res;
    });

    // ---- POST /book - The main booking endpoint (returns structured JSON) ----
    CROW_ROUTE(app, "/book").methods(crow::HTTPMethod::POST)([](const crow::request& req){
        
        // Parse the JSON envelope sent from the frontend
        auto x = crow::json::load(req.body);
        if (!x) {
            auto res = crow::response(400);
            addCorsHeaders(res);
            crow::json::wvalue error_response;
            error_response["success"] = false;
            error_response["message"] = "Invalid JSON data.";
            res.body = error_response.dump();
            return res;
        }

        string user_name = x["name"].s();
        int priority = x["priority"].i();
        int car_id = x["car_id"].i();

        // --- THE DATABASE LOGIC ---
        // In a fully integrated production environment, you would use mysql-connector-c++ here:
        // e.g., "SELECT status FROM Vehicles WHERE car_id = ?"
        
        // IDs 1, 4, 5, 6, 7, 9, 10, 11, 13, 14, 16, 17, 18 are available.
        // IDs 2, 3, 8, 12, 15 are currently rented and route to the Max-Heap waitlist.
        bool is_car_available = (car_id == 1 || car_id == 4 || car_id == 5 || car_id == 6 ||
                                 car_id == 7 || car_id == 9 || car_id == 10 || car_id == 11 ||
                                 car_id == 13 || car_id == 14 || car_id == 16 || car_id == 17 ||
                                 car_id == 18);

        crow::response res;
        addCorsHeaders(res);

        if (is_car_available) {
            crow::json::wvalue success_response;
            success_response["success"] = true;
            success_response["success_message"] = "\u2713 " + user_name + ", your booking is confirmed!";
            success_response["message"] = "Vehicle is available. You can proceed with pickup.";
            success_response["available"] = true;
            res.body = success_response.dump();
        } else {
            // --- THE DSA KICK-IN ---
            // If the vehicle is rented, push the user into the Max-Heap waitlist.
            // This is an O(log n) operation.
            {
                std::lock_guard<std::mutex> lock(waitlist_mutex);
                UserRequest new_req = {user_name, car_id, priority};
                waitlists[car_id].push(new_req);
            }
            
                cout << "DEBUG: " << user_name << " (priority " << priority 
                      << ") joined waitlist for Vehicle ID " << car_id << "\n";

            // Build the full waitlist response including the queue state
            int user_position = 0;
            auto waitlist_response = buildWaitlistJson(car_id, user_name, &user_position);
            waitlist_response["success"] = true;
            waitlist_response["success_message"] = "You are currently #" + 
                to_string(user_position) + " in the waitlist.";
            waitlist_response["message"] = "Vehicle is currently unavailable. You've been added to the priority waitlist.";

            res.body = waitlist_response.dump();
        }

        return res;
    });

    // Start the server on Port 18080
    cout << "V-Rent C++ Backend running on http://localhost:18080\n";
    cout << "Waitlist API endpoints:\n";
    cout << "  GET  /waitlist        - All waitlists\n";
    cout << "  GET  /waitlist/{id}   - Waitlist for a specific vehicle\n";
    cout << "  POST /book            - Submit a booking request\n";
    app.port(18080).multithreaded().run();
}
