FAVICON FOLDER
==============
favicon.jpg  — Source logo image (shared by user)

Usage in all HTML pages:
  <link rel="icon" type="image/jpeg" href="favicon/favicon.jpg"/>
  <link rel="apple-touch-icon" href="favicon/favicon.jpg"/>

To generate proper .ico / .png favicons (16x16, 32x32, 180x180) for production,
convert favicon.jpg using: https://favicon.io/favicon-converter/
Then replace with:
  <link rel="icon" sizes="32x32" href="favicon/favicon-32x32.png"/>
  <link rel="icon" sizes="16x16" href="favicon/favicon-16x16.png"/>
  <link rel="apple-touch-icon" sizes="180x180" href="favicon/apple-touch-icon.png"/>
