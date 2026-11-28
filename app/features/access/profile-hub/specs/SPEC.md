# Profile screen

## Intent

A signed-in worker sees who they are and reaches their account options.

## Requirements

- No company logo and no outer card: back button, title, photo, name, username, a compact list of
  details and the account options.
- Areas show only when they add something to the role; marks show only when there are any.
- The change password and personal email screens keep their own card with the logo, under
  `app/(system)/profile/(forms)`, and every profile route renders exactly one main landmark.
- The photo shows on the profile and in the navigation menu; without one, both show the initials.
- The photo is read through a signed address that expires.
