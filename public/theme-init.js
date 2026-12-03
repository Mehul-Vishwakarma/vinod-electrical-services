(function () {
  try {
    var theme = window.localStorage.getItem('rkv-theme');
    if (theme === 'dark' || theme === 'light') {
      document.documentElement.setAttribute('data-theme', theme);
      document.documentElement.classList.toggle('dark', theme === 'dark');
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) {
        meta.setAttribute('content', theme === 'dark' ? '#071521' : '#0b1c2c');
      }
    }
  } catch (error) {
    /* localStorage unavailable — keep the server-rendered light theme */
  }
})();
