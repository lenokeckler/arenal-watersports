# Profile screen and profile photo

## Intent

A signed-in worker sees who they are, reaches their account options and chooses a photo that makes
their account easy to recognise.

## Requirements

- No company logo and no outer card: back button, title, photo, name, username, a compact list of
  details and the account options.
- Areas show only when they add something to the role; marks show only when there are any.
- A tap on the photo or the camera button opens a bottom sheet: take a photo (touch devices only),
  choose from the gallery or a file, remove the photo (only when there is one), close.
- The chosen image is framed inside a circle: drag with a finger, the mouse or the arrow keys, and zoom
  with the slider or two fingers. Saving sends a square image to a server action.
- Removing asks for confirmation and brings the initials back.
- The photo shows on the profile and in the navigation menu.

## Security

- The server action only acts for the signed-in worker while `is_active_worker()` is true; the server
  key is never reached otherwise.
- The server accepts only JPEG, PNG and WebP by file signature, limits size and pixels, and writes a new
  512 x 512 WebP without metadata under a name it generates.
- The `worker-avatars` bucket is private: active workers can read it and no policy lets them write.
- `workers.avatar_path` is not editable by the worker and must stay inside the account's own folder.
