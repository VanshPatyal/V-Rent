cmake_minimum_required(VERSION 3.15)
project(v_rent_backend)

# Use C++ 17 standard
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# 1. Create the executable from your C++ file
add_executable(backend_server main.cpp)

# 2. THE BYPASS: Point directly to the downloaded folders! 
# This completely skips Crow's broken internal CMake scripts.
target_include_directories(backend_server PRIVATE 
    ${CMAKE_CURRENT_SOURCE_DIR}/crow/include
    ${CMAKE_CURRENT_SOURCE_DIR}/asio/include
)

# 3. Link the standard Windows networking tools required for servers
target_link_libraries(backend_server PRIVATE ws2_32 mswsock)