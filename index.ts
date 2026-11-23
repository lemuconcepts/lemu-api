<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Lume Studio</title>
  <link rel="stylesheet" href="/styles.css">
</head>
<body>
  <button class="menu-toggle" aria-expanded="false" aria-label="Menu">☰</button>
  <nav class="main-nav">
    <a href="#work">Work</a>
    <a href="#about">About</a>
    <a href="#contact">Contact</a>
  </nav>

  <main>
    <h1>Lume Studio</h1>
    <form id="quote-form">
      <input name="name" placeholder="Name" required>
      <input name="email" type="email" placeholder="Email" required>
      <input name="project" placeholder="Project" required>
      <textarea name="message" placeholder="Details" required></textarea>
      <button type="submit">Send inquiry</button>
    </form>
    <p>&copy; <span id="year"></span> Lume Studio</p>
  </main>

  <script src="/script.js" defer></script>
</body>
</html>
