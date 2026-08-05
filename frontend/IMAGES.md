Place your replacement vehicle images here and reference them from the vehicles data in catalog.js.

Recommended location

  frontend/assets/vehicles/

Naming

- Preferred: use the vehicle id as the filename: 1.jpg, 2.jpg, 3.png, etc.
- Alternative: use a human-friendly slug (swift.jpg, baleno.jpg) and update the vehicles[].image field to match.

Supported image extensions

- .jpg, .jpeg, .png, .webp (webp recommended for smaller size)

Recommended image size and optimization

- Aim for ~1200×800 px for good quality and cropping.
- Compress images for web (quality 70-85) to reduce page load time.

How to wire the images into the app

1. Put files into frontend/assets/vehicles/ (create that folder if missing).
2. In frontend/catalog.js, each vehicle object has an "image" field. Set it to a relative path if using a local image, for example:

  {
    id: 1,
    name: 'Swift',
    brand: 'Maruti Suzuki',
    // ... other fields ...
    image: 'assets/vehicles/1.jpg' // local file under frontend/assets/vehicles/
  }

3. The app will prefer a local relative path (non-http) if present; otherwise it will use the remote URL already in the data, and finally fall back to a generated SVG placeholder.

Quick checklist for uploading images

- [ ] Create folder: frontend/assets/vehicles/
- [ ] Upload images named by id (1.jpg, 2.jpg, ...) or by slug and update the "image" fields
- [ ] Open the app in your browser and verify each vehicle card shows the provided photo

If you'd like, upload the images here (or tell me where you will place them) and I can:
- verify the paths and update catalog.js entries to point to the uploaded images, or
- automatically add fallback code to try common extensions for each vehicle id (jpg/png/webp).