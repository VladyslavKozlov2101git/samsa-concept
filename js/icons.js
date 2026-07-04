/* =========================================================
   Inline SVG icon set (stroke-based, currentColor)
   Registered as tiny functional Vue components so templates
   can just use <icon-shop />, <icon-leaf /> etc.
   ========================================================= */
(function () {
  const paths = {
    shop:
      '<path d="M4 9.5 5.2 4h13.6L20 9.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 9.5a2.3 2.3 0 0 0 4.6 0 2.3 2.3 0 0 0 4.6 0 2.3 2.3 0 0 0 4.6 0 2.3 2.3 0 0 0 4.6 0" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 9.5V20h14V9.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M9.5 20v-5.5a2.5 2.5 0 0 1 5 0V20" stroke-linecap="round" stroke-linejoin="round"/>',
    users:
      '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke-linecap="round"/><path d="M15.5 5.3a3.2 3.2 0 0 1 0 6.2M20.7 20c0-2.8-2-5.2-4.7-5.8" stroke-linecap="round"/>',
    pie:
      '<path d="M12 3a9 9 0 1 0 9 9h-9V3Z" stroke-linejoin="round"/><path d="M15 3.6A9 9 0 0 1 20.4 9H15V3.6Z" stroke-linejoin="round"/>',
    history:
      '<path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1" stroke-linecap="round"/><path d="M3 3.6v3.3h3.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 7.5V12l3 2" stroke-linecap="round" stroke-linejoin="round"/>',
    award:
      '<circle cx="12" cy="8.5" r="5"/><path d="M8.3 12.9 6.5 20l5.5-2.6L17.5 20l-1.8-7.1" stroke-linecap="round" stroke-linejoin="round"/>',
    growth:
      '<path d="M4 19h16" stroke-linecap="round"/><path d="M5 15l4.2-4.6L13 13.6 19.5 6" stroke-linecap="round" stroke-linejoin="round"/><path d="M14.5 6H19.5v5" stroke-linecap="round" stroke-linejoin="round"/>',
    chef:
      '<path d="M7 12a4 4 0 0 1-1-7.9A4.5 4.5 0 0 1 12 2.7 4.5 4.5 0 0 1 18 4.1 4 4 0 0 1 17 12" stroke-linejoin="round"/><path d="M7 12v2.2c0 .6.4 1 1 1h8c.6 0 1-.4 1-1V12" stroke-linejoin="round"/><path d="M6.5 20.5h11" stroke-linecap="round"/><path d="M8.2 15.2l.6 5.3M15.8 15.2l-.6 5.3" stroke-linecap="round"/>',
    book:
      '<rect x="5" y="4" width="14" height="16" rx="1.6"/><path d="M9 8.5h6M9 12h6" stroke-linecap="round"/><path d="M9 4v4l1.6-1 1.4 1V4" stroke-linejoin="round"/>',
    truck:
      '<rect x="2.5" y="7" width="11" height="9" rx="1"/><path d="M13.5 10h3.4L20 12.7V16h-6.5z"/><circle cx="7" cy="18" r="1.7"/><circle cx="16.5" cy="18" r="1.7"/>',
    megaphone:
      '<path d="M3 10.5v3a1.4 1.4 0 0 0 1.4 1.4H6l1.4 4.4c.2.6.8 1 1.4.8l.9-.3a1.2 1.2 0 0 0 .8-1.5L9.4 15h1.1L18 18V6l-7.5 3H4.4A1.4 1.4 0 0 0 3 10.5Z" stroke-linejoin="round"/><path d="M20.5 9.3a4.2 4.2 0 0 1 0 5.4" stroke-linecap="round"/>',
    tools:
      '<path d="m6 6 4.2 4.2M18 6l-4.2 4.2" stroke-linecap="round"/><path d="M3.5 3.5 6 6a2.8 2.8 0 0 0 4 4l6.5 6.5a1.8 1.8 0 0 0 2.5-2.5L12.5 7.5a2.8 2.8 0 0 0-4-4L6 6" stroke-linejoin="round"/><path d="m14.5 14.5-2 2 4 4 2.5-2.5-4-3.5Z" stroke-linejoin="round"/>',
    key:
      '<circle cx="7.5" cy="12" r="4"/><circle cx="7.5" cy="12" r="1" fill="currentColor" stroke="none"/><path d="M11.5 12 H21" stroke-linecap="round"/><path d="M17.5 12 V15.6" stroke-linecap="round"/><path d="M20.4 12 V14.8" stroke-linecap="round"/>',
    leaf:
      '<path d="M5 19c8.8 0 14-5.2 14-14 0 0-9.5-2-13 3.5C3.2 12.8 5 19 5 19Z" stroke-linejoin="round"/><path d="M5 19c0-4.5 2-8 6.5-11" stroke-linecap="round"/>',
    heart:
      '<path d="M12 20s-7.5-4.6-9.8-9A5.2 5.2 0 0 1 12 6a5.2 5.2 0 0 1 9.8 5c-2.3 4.4-9.8 9-9.8 9Z" stroke-linejoin="round"/>',
    star:
      '<path d="m12 3 2.6 5.9 6.4.6-4.8 4.3 1.4 6.3L12 17l-5.6 3.1 1.4-6.3-4.8-4.3 6.4-.6L12 3Z" stroke-linejoin="round"/>',
    shield:
      '<path d="M12 3.5 19 6v5.5c0 4.6-3 7.8-7 9-4-1.2-7-4.4-7-9V6l7-2.5Z" stroke-linejoin="round"/><path d="m9.2 12 1.9 1.9 3.8-3.8" stroke-linecap="round" stroke-linejoin="round"/>',
    chevron:
      '<path d="m6 9 6 6 6-6" stroke-linecap="round" stroke-linejoin="round"/>',
    play: '<circle cx="12" cy="12" r="9.3"/><path d="M10.3 8.5 15.5 12l-5.2 3.5V8.5Z" stroke-linejoin="round"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16" stroke-linecap="round"/>',
    close: '<path d="m6 6 12 12M18 6 6 18" stroke-linecap="round"/>',
    check: '<path d="M5 12.5 9.5 17 19 6.5" stroke-linecap="round" stroke-linejoin="round"/>',
    sparkle:
      '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" stroke-linecap="round"/>',
    wheat:
      '<path d="M12 21V4" stroke-linecap="round"/><path d="M12 7c-2 0-3.5-1.5-3.5-3.5C10.5 3.5 12 5 12 7ZM12 7c2 0 3.5-1.5 3.5-3.5C13.5 3.5 12 5 12 7Z" stroke-linejoin="round"/><path d="M12 12c-2 0-3.5-1.5-3.5-3.5C10.5 8.5 12 10 12 12ZM12 12c2 0 3.5-1.5 3.5-3.5C13.5 8.5 12 10 12 12Z" stroke-linejoin="round"/><path d="M12 17c-2 0-3.5-1.5-3.5-3.5C10.5 13.5 12 15 12 17ZM12 17c2 0 3.5-1.5 3.5-3.5C13.5 13.5 12 15 12 17Z" stroke-linejoin="round"/>',
    instagram:
      '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1"/>',
    facebook:
      '<path d="M14 21v-7.5h2.5l.4-3H14V8.4c0-.9.2-1.5 1.5-1.5H17V4.2C16.7 4.1 15.8 4 14.7 4c-2.3 0-3.9 1.4-3.9 4v2.5H8.3v3H10.8V21Z"/>',
    telegram:
      '<path d="m3 12 17-7.5-3 16-5.3-4-2.7 2.6-.5-4L18 7 8 12.9 3 12Z" stroke-linejoin="round"/>',
    pinterest:
      '<circle cx="12" cy="12" r="9"/><path d="M9.5 19c.6-1.8 1.2-4 1.7-6M12 12.5c-.7-2.5.4-5 3-5 2 0 3 1.5 3 3.3 0 2.5-1.3 4.7-3.4 4.7-1 0-1.8-.6-2.1-1.3l-.6 2.4" stroke-linecap="round" stroke-linejoin="round"/>',
  };

  const IconBase = {
    props: { name: String },
    render() {
      return Vue.h("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.6",
        innerHTML: paths[this.name] || "",
      });
    },
  };

  window.SamsaIcons = { IconBase, paths };
})();
