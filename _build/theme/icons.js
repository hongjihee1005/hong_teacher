(function(){/* 메뉴 페이지 이모지 → 같은 굵기의 선 아이콘(직접 그린 24×24, 선 1.8) */
var P={
ladder:'<path d="M6 3.5v17M12 3.5v17M18 3.5v17M6 8h6M12 12.5h6M6 16.5h6"/>',
cloudsun:'<path d="M8 3.6v1.4M3.6 8H5M4.9 4.9l1 1M11.1 4.9l-1 1"/><path d="M5.6 10.6A3 3 0 0 1 10.6 7.6"/><path d="M8.6 19.6h8.8a3.4 3.4 0 0 0 .5-6.8 4.6 4.6 0 0 0-8.8-.7 3.8 3.8 0 0 0-.5 7.5Z"/>',
bowl:'<path d="M3.5 11.5h17a8.5 8.5 0 0 1-17 0Z"/><path d="M8.5 20h7M9.5 8.5c0-1.4 1-2 1-3.5M13.5 8.5c0-1.4 1-2 1-3.5"/>',
traffic:'<rect x="7.5" y="2.8" width="9" height="18.4" rx="3"/><circle cx="12" cy="7.3" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="16.7" r="1.6"/>',
ballot:'<path d="M4 12.5h16v7.7H4Z"/><path d="M8.5 12.5V3.8h7v8.7M7 15.6h10"/><path d="M10.3 7.4l1.3 1.3 2.3-2.5"/>',
qr:'<rect x="3.8" y="3.8" width="6.4" height="6.4" rx="1.2"/><rect x="13.8" y="3.8" width="6.4" height="6.4" rx="1.2"/><rect x="3.8" y="13.8" width="6.4" height="6.4" rx="1.2"/><path d="M13.8 13.8h2.6v2.6M20.2 13.8v.01M13.8 20.2v.01M17.4 17.4h2.8v2.8h-2.8Z"/>',
broom:'<path d="M19 3.5 12.4 10.1"/><path d="M13.2 9.4 9.4 8.4 4 13.8l6.2 6.2 5.4-5.4Z"/><path d="M6.6 16.6l2.6-2.6M8.6 18.4l2.6-2.6"/>',
thermo:'<path d="M10 4.6a2 2 0 0 1 4 0v9.3a4 4 0 1 1-4 0Z"/><path d="M12 9v7.4M17 6h2M17 9h2M17 12h2"/>',
cake:'<path d="M4 20.2h16M5.2 20.2v-6.6a1.6 1.6 0 0 1 1.6-1.6h10.4a1.6 1.6 0 0 1 1.6 1.6v6.6"/><path d="M5.2 16c1.1 0 1.1.9 2.2.9s1.1-.9 2.2-.9 1.1.9 2.2.9 1.1-.9 2.2-.9 1.1.9 2.2.9 1.1-.9 2.2-.9M8.5 12V9.2M12 12V9.2M15.5 12V9.2"/><path d="M8.5 6.4h.01M12 6.4h.01M15.5 6.4h.01" stroke-width="2.6"/>',

rainbow:'<path d="M3 17.5a9 9 0 0 1 18 0M6.2 17.5a5.8 5.8 0 0 1 11.6 0M9.4 17.5a2.6 2.6 0 0 1 5.2 0"/>',
crayon:'<path d="M5 19.5l1-4.2L16.2 5.1l3.2 3.2L9.2 18.5zM14 7.3l3.2 3.2M6 15.3l3.2 3.2"/>',
rain:'<path d="M7.2 14.5a3.9 3.9 0 0 1-.4-7.8 5.4 5.4 0 0 1 10.5 1.3 3.3 3.3 0 0 1-.3 6.5zM8.5 17.5l-1 2.5M12.5 17.5l-1 2.5M16.5 17.5l-1 2.5"/>',
baby:'<path d="M12 3.5a8.5 8.5 0 1 0 0 17a8.5 8.5 0 1 0 0-17zM12 3.5c-1.6 1.6-.8 3.6 1 3.3M9.5 11.2v1M14.5 11.2v1M9.8 15.2c1.3 1 3.1 1 4.4 0"/>',
village:'<path d="M2.5 20.5h19M4 20.5v-7.3l4-3.4 4 3.4v7.3M12 20.5V11l4-3.4 4 3.4v9.5M7 20.5v-3h2v3M15 20.5v-3h2v3"/>',
nope:'<path d="M12 3.5a8.5 8.5 0 1 0 0 17a8.5 8.5 0 1 0 0-17zM6 6l12 12"/>',
snow:'<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.6 4.6 12 7l2.4-2.4M9.6 19.4 12 17l2.4 2.4"/>',
building:'<path d="M5 21V3.5h10V21M15 9h4v12M3 21h18M8 7h1.2M11 7h1.2M8 10.5h1.2M11 10.5h1.2M8 14h1.2M11 14h1.2"/>',
scroll:'<path d="M7 5.2a1.9 1.9 0 0 0-3.8 0V7h3.8M7 5.2V18a2 2 0 0 0 2 2h9.2M7 5.2a1.9 1.9 0 0 1 1.9-1.9h9.3v14.4M18.2 17.7a1.9 1.9 0 0 0 0 2.3 1.9 1.9 0 0 0 1.9-2.3zM10.3 8h4.6M10.3 11.3h4.6M10.3 14.6h3"/>',
smile:'<path d="M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM8.3 14.2c.9 1.5 2.2 2.3 3.7 2.3s2.8-.8 3.7-2.3M9 8.8v1.6M15 8.8v1.6"/>',
grin:'<path d="M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM7.6 12.8h8.8c-.4 2.6-2.1 4.2-4.4 4.2s-4-1.6-4.4-4.2zM9 8.6v1.6M15 8.6v1.6"/>',
neutral:'<path d="M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM8.5 15.2h7M9 8.8v1.6M15 8.8v1.6"/>',
drop:'<path d="M12 3.5c-3.2 4.2-5.6 7.2-5.6 10.1a5.6 5.6 0 0 0 11.2 0c0-2.9-2.4-5.9-5.6-10.1zM9.4 14.2a2.6 2.6 0 0 0 2.4 2.6"/>',
tree:'<path d="M12 21v-7M9.5 21h5M7.6 14a3.6 3.6 0 0 1-.7-7.1 5.1 5.1 0 0 1 10.2-.3A3.7 3.7 0 0 1 16.4 14z"/>',
grain:'<path d="M12 21V4.5M12 8.5 9.2 6.2M12 8.5l2.8-2.3M12 12.5 9.2 10.2M12 12.5l2.8-2.3M12 16.5 9.2 14.2M12 16.5l2.8-2.3"/>',
play:'<path d="M8 5.5v13l10.5-6.5z"/>',
hospital:'<path d="M4.5 21V7.5h15V21M3 21h18M12 10.5v6M9 13.5h6M9 7.5V4h6v3.5"/>',
tv:'<path d="M3.5 7.5h17v11h-17zM8.5 3.5l3.5 4 3.5-4M8.5 21h7"/>',
dove:'<path d="M3.5 13.5c3 .4 5.6-.6 7.4-3l2.6-3.4a3 3 0 0 1 5.2 1.6l2.3 1-2.4 1c-.6 4.6-4.3 7.6-9.4 7.3l-2.7 2.3v-2.9c-1.6-.9-2.6-2.2-3-3.9Z"/><path d="M16.4 8.2h.01" stroke-width="2.6"/>',
hand:'<path d="M8 12.5V6.2a1.5 1.5 0 0 1 3 0v5M11 11V4.8a1.5 1.5 0 0 1 3 0V11M14 11V6.2a1.5 1.5 0 0 1 3 0v6.6c0 4.2-2.6 7.4-6.3 7.4-2.4 0-3.9-1-5.2-3l-2.3-3.6a1.5 1.5 0 0 1 2.4-1.8L8 14"/>',
teddy:'<circle cx="12" cy="13.2" r="6.6"/><circle cx="6.2" cy="6.6" r="2.3"/><circle cx="17.8" cy="6.6" r="2.3"/><path d="M9.6 12.2h.01M14.4 12.2h.01" stroke-width="2.6"/><path d="M10.2 15.6q1.8 1.5 3.6 0"/>',
origami:'<path d="M2.8 9.4 9 12.6l3-7.8 3 7.8 6.2-3.2-3.5 6.2L12 19.2l-5.7-3.6Z"/><path d="M12 4.8v14.4M9 12.6l3 6.6 3-6.6"/>',
drum:'<ellipse cx="12" cy="8.5" rx="8" ry="3"/><path d="M4 8.5v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7M7.5 3.5l3.5 5M16.5 3.5l-3.5 5"/>',
piano:'<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M8.5 5v14M15.5 5v14M3.5 12h17"/>',
violin:'<path d="M19.5 4.5l-7 7"/><path d="M17.5 3l3.5 3.5"/><path d="M11.5 9.5c-2.2-.9-4.7-.2-6 1.6-1.3 1.9-1 4.4.6 6s4.1 1.9 6 .6c1.8-1.3 2.5-3.8 1.6-6"/><path d="M8.5 13.5l2 2"/>',
bag:'<path d="M8 7.5V6a4 4 0 0 1 8 0v1.5"/><rect x="4.5" y="7.5" width="15" height="13" rx="3"/><path d="M8.5 13.5h7v3h-7Z"/>',
brush:'<path d="M14.5 4.5l5 5-7.8 7.8-5-5Z"/><path d="M6.7 12.3c-2.2.6-3.2 2.4-3.2 4.7 0 1.4-.4 2.4-1 3 3.6.4 6.6-.6 8-3.1"/><path d="M16.8 2.8l4.4 4.4"/>',
book:'<path d="M12 6.6C10.2 5.3 7.8 4.7 3.8 4.7v13.4c4 0 6.4.6 8.2 1.9 1.8-1.3 4.2-1.9 8.2-1.9V4.7c-4 0-6.4.6-8.2 1.9Z"/><path d="M12 6.6V20"/>',
pie:'<circle cx="12" cy="12" r="8.4"/><path d="M12 12V3.6M12 12l7.3 4.2"/>',
trophy:'<path d="M7.5 4h9v5a4.5 4.5 0 0 1-9 0Z"/><path d="M7.5 6H4.5a3 3 0 0 0 3 4M16.5 6h3a3 3 0 0 1-3 4M12 13.5v3.5M8.5 20h7M9.5 17h5"/>',
math:'<path d="M7.5 4.5v6M4.5 7.5h6M13.5 7.5h6M5.4 14.4l4.2 4.2M9.6 14.4l-4.2 4.2M13.5 16.5h6"/><path d="M16.5 13.6h.01M16.5 19.4h.01" stroke-width="2.6"/>',
map:'<path d="M9 4.5 3.8 6.4v13.1L9 17.6l6 1.9 5.2-1.9V4.5L15 6.4 9 4.5Z"/><path d="M9 4.5v13.1M15 6.4v13.1"/>',
flask:'<path d="M9.3 3.5h5.4M10.5 3.5v5.4l-5.4 9.3a1.5 1.5 0 0 0 1.3 2.3h11.2a1.5 1.5 0 0 0 1.3-2.3l-5.4-9.3V3.5"/><path d="M7.6 14.3h8.8"/>',
sprout:'<path d="M12 20.5v-8.3"/><path d="M12 12.2C12 8.7 9.6 6.4 5.6 6.4c0 3.5 2.4 5.8 6.4 5.8Z"/><path d="M12 10.2c0-3.2 2.3-5.4 6.4-5.4 0 3.2-2.3 5.4-6.4 5.4Z"/>',
leaf:'<path d="M5.5 18.5C5.5 10 10.6 4.8 19.5 4.5c-.3 8.9-5.5 14-14 14Z"/><path d="M4 20l9.5-9.5"/>',
teacher:'<circle cx="7.6" cy="8.2" r="2.6"/><path d="M3.6 19.8v-1.6a4 4 0 0 1 8 0v1.6"/><path d="M11.2 4.5h9.3v9.2h-6"/><path d="M12.2 11.6l3.4-3"/>',
clock:'<circle cx="12" cy="12" r="8.4"/><path d="M12 7.6V12l2.9 1.9"/>',
apple:'<path d="M12 7.6c-1.3-.9-2.9-1.3-4.4-.9C5.1 7.3 4 9.6 4 12.2c0 4 2.8 8.3 5.1 8.3 1.2 0 1.7-.6 2.9-.6s1.7.6 2.9.6c2.3 0 5.1-4.3 5.1-8.3 0-2.6-1.1-4.9-3.6-5.5-1.5-.4-3.1 0-4.4.9Z"/><path d="M12 7.6c0-2 1.1-3.5 3.1-4.1"/>',
school:'<path d="M3.5 20.5h17M5.5 20.5v-8.8L12 7.3l6.5 4.4v8.8M12 7.3V3.5h3.6M10 20.5v-4h4v4"/><circle cx="12" cy="12.3" r="1.5"/>',
castle:'<path d="M4 20.5V8.5h2.6v2.2h2V8.5h2.8v2.2h1.2V8.5h2.8v2.2h2V8.5H20v12Z"/><path d="M10 20.5v-4a2 2 0 0 1 4 0v4M12 8.5V3.5l3 1.2-3 1.2"/>',rocket:'<path d="M12 2.8c3 2.2 4.5 5.6 4.5 9.4v3.3h-9v-3.3c0-3.8 1.5-7.2 4.5-9.4Z"/><circle cx="12" cy="9.5" r="1.6"/><path d="M7.5 12.5 4.8 15.6v2.6l2.7-1.3M16.5 12.5l2.7 3.1v2.6l-2.7-1.3M10 18.5l2 2.7 2-2.7"/>',ship:'<path d="M3.5 15.5h17l-2.6 4.5H6.1Z"/><path d="M12 3.5v12M12 4.5l6.5 9H12M10 7 5.5 13.5H10"/>',sparkle:'<path d="M11 3.8l1.7 4.9 4.9 1.7-4.9 1.7-1.7 4.9-1.7-4.9-4.9-1.7 4.9-1.7Z"/><path d="M18 14.8l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7Z"/>',
calendar:'<rect x="3.8" y="5.3" width="16.4" height="14.9" rx="2.2"/><path d="M3.8 9.8h16.4M8.2 3.5v3.6M15.8 3.5v3.6"/>',
image:'<rect x="3.8" y="4.5" width="16.4" height="15" rx="2.2"/><circle cx="9" cy="9.6" r="1.6"/><path d="m20.2 15.4-4.3-4.3-8.6 8.4"/>',
music:'<path d="M9 17.5V5.8l10.5-2v11.7"/><circle cx="6.6" cy="17.5" r="2.4"/><circle cx="17.1" cy="15.5" r="2.4"/>',
books:'<rect x="4" y="4" width="4.2" height="16" rx="1"/><rect x="8.2" y="6.5" width="4.2" height="13.5" rx="1"/><path d="m13.6 7.4 3.9-1.1 3.2 12.6-3.9 1.1Z"/>',
chart:'<path d="M4 20h16M7 16.5v-5M12 16.5V6.8M17 16.5v-8"/>',
brain:'<path d="M9 4.5a3 3 0 0 0-3 3 3 3 0 0 0-2 5.2A3.2 3.2 0 0 0 7 18a2.8 2.8 0 0 0 5 1.4V5.6A2.6 2.6 0 0 0 9 4.5Z"/><path d="M15 4.5a3 3 0 0 1 3 3 3 3 0 0 1 2 5.2A3.2 3.2 0 0 1 17 18a2.8 2.8 0 0 1-5 1.4"/><path d="M8.5 10.5c1.2 0 2 .8 2 2M15.5 10.5c-1.2 0-2 .8-2 2"/>',
magicsq:'<rect x="4" y="4" width="16" height="16" rx="2.4"/><path d="M9.3 4v16M14.7 4v16M4 9.3h16M4 14.7h16"/>',
tangram:'<path d="M4 4h16L12 12Z"/><path d="M4 4v16l8-8Z"/><path d="M20 4v8l-4 4-4-4Z"/><path d="M4 20h16v-8"/>',
tower:'<path d="M12 4v15"/><path d="M3.5 20h17"/><rect x="8.5" y="8" width="7" height="3" rx="1"/><rect x="6.5" y="11.5" width="11" height="3.2" rx="1"/><rect x="4.5" y="15.2" width="15" height="3.4" rx="1"/>',
pixel:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9.3h16M4 14.7h16M9.3 4v16M14.7 4v16" stroke-width="1.2"/><path d="M5 5h4v4H5zM15 10h4v4h-4zM10 15h4v4h-4z" fill="currentColor" stroke="none"/>',
target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/>',
fire:'<path d="M12 3.5c.6 3.2 4.8 5 4.8 9.8a4.8 4.8 0 0 1-9.6 0c0-2.3 1.2-3.6 2.3-4.8.3 1.6 1 2.5 2 2.8-.6-2.6-.2-5.3.5-7.8Z"/>',
cubes:'<path d="M12 3 20 7.5v9L12 21l-8-4.5v-9Z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
circlepi:'<circle cx="12" cy="12" r="9"/><path d="M8 9.5h8M10 9.5v6M14 9.5v4.5q0 1.5 1.5 1.5"/>',
rabbit:'<path d="M9 10C8 6 8 3 9.5 3S11 6 11 9.5M15 10c1-4 1-7-.5-7S13 6 13 9.5"/><path d="M6.5 15.5a5.5 5 0 0 1 11 0c0 3-2.5 5-5.5 5s-5.5-2-5.5-5Z"/><path d="M10 15h.01M14 15h.01"/>',
turtle:'<path d="M4.5 15a7.5 6.5 0 0 1 15 0Z"/><path d="M9 10.5 12 15l3-4.5M7 15l-1.5 3M17 15l1.5 3M19.5 13.5H21a1.5 1.5 0 0 0 0-3h-1"/>',ferris:'<circle cx="12" cy="10" r="7"/><circle cx="12" cy="10" r="1.4"/><path d="M12 3v14M5 10h14M7 5l10 10M17 5 7 15M8.5 21 12 11.5 15.5 21M7 21h10"/>',anchor:'<circle cx="12" cy="5" r="2"/><path d="M12 7v14M8 10h8M4.5 13.5A7.5 7.5 0 0 0 12 21a7.5 7.5 0 0 0 7.5-7.5"/><path d="M3 15l1.5-1.5L6 15M18 15l1.5-1.5L21 15"/>',moon:'<path d="M19.5 14.5A8 8 0 1 1 9.5 4.5a6.5 6.5 0 0 0 10 10Z"/><path d="M17 4v3M15.5 5.5h3"/>',bricks:'<path d="M9 4.5h6v4.5H9ZM5.5 9h6.5v5H5.5ZM12 9h6.5v5H12ZM3 14h6v5.5H3ZM9 14h6v5.5H9ZM15 14h6v5.5h-6Z"/>',slidep:'<rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="M9.2 3.5v17M14.8 3.5v11.3M3.5 9.2h17M3.5 14.8h11.3"/>',mirrorp:'<rect x="6" y="2.5" width="12" height="16" rx="6"/><path d="M12 18.5V21.5M8.5 21.5h7M9.5 7l3-3M9.5 11l5-5"/>',torch:'<path d="M3.5 9.5h9l3-2.5v10l-3-2.5h-9Z"/><path d="M7 12h.01M18 9l3-1.5M18.5 12H21M18 15l3 1.5"/>',bucket:'<path d="M4.5 7.5h15l-1.8 12.2a1.6 1.6 0 0 1-1.6 1.3H7.9a1.6 1.6 0 0 1-1.6-1.3Z"/><path d="M5.2 11.5h13.6M7 7.5a5 4.5 0 0 1 10 0"/>',frog:'<path d="M4 15.5c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5-3.6 4.5-8 4.5-8-.5-8-4.5Z"/><circle cx="8" cy="7.5" r="2.4"/><circle cx="16" cy="7.5" r="2.4"/><path d="M8 7.5h.01M16 7.5h.01M9 15.5c1.8 1.4 4.2 1.4 6 0"/>',dino:'<path d="M3 19c2-1 3-4 3-7a6 6 0 0 1 6-6h1l2-2h4a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-3v2c0 4-2 7-5 8"/><path d="M8 19v2M13 18v3M17.5 6h.01"/>',tent:'<path d="M12 3 2.5 20h19Z"/><path d="M12 3v17M9 20l3-6 3 6"/>',cow:'<path d="M6 9a6 5 0 0 1 12 0v5a6 6 0 0 1-12 0Z"/><path d="M6 9 3 7M18 9l3-2"/><ellipse cx="12" cy="16" rx="3.5" ry="2.5"/><path d="M10 16h.01M14 16h.01M9 11h.01M15 11h.01"/>',fish:'<path d="M3 12c3-5 10-6 14 0-4 6-11 5-14 0Z"/><path d="M17 12l4-4v8Z"/><path d="M8 11h.01"/>',train:'<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 21l1.5-4M15 21l-1.5-4M9 14h.01M15 14h.01"/>',plane:'<path d="M2.5 13.5 21 6l-2 3-6 4 2 6-2 1-3.5-5-4 2-1.5 3-1-1 .5-3Z"/>',circus:'<path d="M3 20V11l9-7 9 7v9Z"/><path d="M12 4v16M7.5 20v-6h9v6M12 4l1-2"/>',bread:'<path d="M5 20V11a4 4 0 0 1-1-7c2-1 4 0 5 1 1-1.5 5-1.5 6 0 1-1 3-2 5-1a4 4 0 0 1-1 7v9Z"/><path d="M9 13v3M15 13v3"/>',
bridge:'<path d="M2.5 15h19M2.5 9.5h19"/><path d="M4 15v-2a8 5 0 0 1 16 0v2"/><path d="M8 9.5v2M12 9.5v1.5M16 9.5v2M3 19q2.25-1.5 4.5 0t4.5 0 4.5 0 4.5 0"/>',
mail:'<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m3.5 7 8.5 6.5L20.5 7"/>',
car:'<path d="M4 16.5V12l2-5h12l2 5v4.5Z"/><path d="M4 12h16M7 16.5V19M17 16.5V19"/><circle cx="7.5" cy="14.3" r=".6"/><circle cx="16.5" cy="14.3" r=".6"/>',
ball:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.6"/><path d="M11.2 10.8h1.6v2.4"/>',
stamp:'<path d="M10 3.5h4a1.5 1.5 0 0 1 1.5 1.5v1.2c0 1.4-1.2 2.3-1.8 3.4-.3.6-.2 1.4.4 1.9H18a2 2 0 0 1 2 2V15H4v-1.5a2 2 0 0 1 2-2h3.9c.6-.5.7-1.3.4-1.9-.6-1.1-1.8-2-1.8-3.4V5A1.5 1.5 0 0 1 10 3.5Z"/><path d="M5 18h14M5 20.5h14"/>',
toolbox:'<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V8M3 13h18M10 13v2h4v-2"/>',
bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7Z"/>',
orb:'<circle cx="12" cy="10" r="7"/><path d="M6 20h12M8 17.5l-1 2.5M16 17.5l1 2.5M9 8a3 3 0 0 1 3-2"/>',
store:'<path d="M4 9 5.5 4h13L20 9M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 9M5.5 12v8h13v-8M10 20v-5h4v5"/>',
basket:'<path d="M4 9h16l-2 10H6Z"/><path d="M8 9 11 4M16 9l-3-5M9 13v3M12 13v3M15 13v3"/>',
palette:'<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5S14 15 15 15h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8Z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
coin:'<circle cx="12" cy="12" r="8.4"/><circle cx="12" cy="12" r="5"/>',
moneybag:'<path d="M9 3.5h6l-1.8 3.2h-2.4Z"/><path d="M10.8 6.7C6.5 9 4.5 12.5 4.5 15.5c0 3 2.5 5 7.5 5s7.5-2 7.5-5c0-3-2-6.5-6.3-8.8"/><path d="M13.6 11.6c-.5-.6-1.1-.9-1.8-.9-1 0-1.8.6-1.8 1.4 0 1.9 3.8 1.1 3.8 3 0 .8-.9 1.4-2 1.4-.8 0-1.5-.3-2-.9M12 9.6v1.1M12 16.5v1.1"/>',
pan:'<circle cx="10" cy="13" r="6.5"/><path d="M16 10.5 21 6"/><circle cx="10" cy="13" r="2.2"/>',
four:'<rect x="3.5" y="5" width="17" height="15" rx="2"/><circle cx="8" cy="10" r="1.8"/><circle cx="12" cy="10" r="1.8"/><circle cx="16" cy="10" r="1.8"/><circle cx="8" cy="15" r="1.8" fill="currentColor"/><circle cx="12" cy="15" r="1.8" fill="currentColor"/><circle cx="16" cy="15" r="1.8"/>',
jang:'<path d="M8.7 3.5h6.6l4.7 4.7v6.6l-4.7 4.7H8.7L4 14.8V8.2Z"/><path d="M9 9h6M12 9v6M9.5 15h5"/>',
flip:'<circle cx="12" cy="12" r="8.4"/><path d="M12 3.6a8.4 8.4 0 0 1 0 16.8Z" fill="currentColor"/>',
whale:'<path d="M3 13c0-3.6 3-6 7-6 5 0 6.500 5 10 5"/><path d="M3 13c0 3.500 3.200 5.500 7.500 5.500 5 0 9-2.500 9.500-6.500"/><path d="M20 12c-1.500-1-2-2.500-2-4M20 12c.3-1.800 1-3 2.300-3.800"/><path d="M8.500 7V5M8.500 5c-.4-1.300-1.400-1.800-2.500-1.700M8.500 5c.4-1.300 1.400-1.800 2.500-1.700"/><circle cx="7" cy="12" r=".7"/><path d="M10 15.500c1.500 0 2.500-.5 3-1.500"/>',pickaxe:'<path d="M5 20 15.5 8.5"/><path d="M7.5 5.5c4.5-2 10 .5 12 8-2-3-4-4.5-6-5.5-2-1.2-4-2-6-2.5z"/>',bishop:'<path d="M7 20.5h10"/><path d="M8.5 17.5h7"/><path d="M9 17.5c-.5-3 0-5.5 3-9.5 3 4 3.5 6.5 3 9.5"/><path d="M12 8 14 5.5"/><circle cx="12" cy="4.6" r="1"/>',rook:'<path d="M6.5 20.5h11"/><path d="M8 17.5h8"/><path d="M8.5 17.5 9 9h6l.5 8.5"/><path d="M7.5 9V4.5h2V6h1.5V4.5h2V6h1.5V4.5h2V9Z"/>',queen:'<path d="M6.5 20.5h11"/><path d="M8 17.5h8"/><path d="M8 17.5 6 7l3.5 4L12 5l2.5 6L18 7l-2 10.5"/><circle cx="12" cy="4" r="1"/><circle cx="6" cy="6" r=".9"/><circle cx="18" cy="6" r=".9"/>',king:'<path d="M6.5 20.5h11"/><path d="M8 17.5h8"/><path d="M8.5 17.5c-2.5-4-1-7.5 3.5-7.5s6 3.5 3.5 7.5"/><path d="M12 10V3M9.8 5h4.4"/>',knight:'<path d="M7 20.5h11"/><path d="M8.2 17.5c.2-3.4 2.2-5.3 4.3-6.9-2 .5-3.7 1.4-4.9.7-1.2-.7-1.2-1.9-.5-2.9l3.9-4.1c.5-1.4 1.4-2.6 2.9-3.1l.5-1.7 1.2 1.9c3.1 1.2 4.8 4.3 4.6 8.4-.2 3.1-1.2 5-1 7.7Z"/><circle cx="12.6" cy="6.6" r=".6"/>',pawn:'<circle cx="12" cy="6.5" r="2.8"/><path d="M9.6 9.6h4.8l1.4 7.4H8.2Z"/><path d="M6 20.5h12l-1-3.5H7Z"/>',
boxes:'<path d="M5 5h7v7H5Z" fill="currentColor" opacity=".35"/><path d="M5 5h14v14H5ZM12 5v14M5 12h14" stroke-dasharray="2 2.6"/><path d="M5 5h7v7H5Z"/>',
stones:'<path d="M4 4h16v16H4z"/><path d="M4 12h16M12 4v16"/><circle cx="8" cy="8" r="3" fill="currentColor"/><circle cx="16" cy="16" r="3" fill="#fff"/>',
pin:'<path d="M12 21v-6"/><path d="M8 4h8l-1 6 3 3H6l3-3Z"/>',
diamond:'<path d="M12 3 21 12 12 21 3 12Z"/>',
hat:'<path d="M7 16V7a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v9"/><path d="M3 16h18v2H3ZM7 12h10"/>',
pento:'<path d="M4 9h5V4h5v5h5v5h-5v6H9v-6H4Z"/><path d="M9 9h5v5H9Z" stroke-width="1.4"/>',
gamepad:'<path d="M7.2 7.5h9.6a4.3 4.3 0 0 1 4.2 3.4l1 4.9a2.6 2.6 0 0 1-4.5 2.2L15.6 16H8.4l-1.9 2a2.6 2.6 0 0 1-4.5-2.2l1-4.9a4.3 4.3 0 0 1 4.2-3.4Z"/><path d="M8 10.3v3.4M6.3 12h3.4"/><path d="M15.4 11h.01M17.4 13h.01" stroke-width="2.6"/>',
dice:'<rect x="4" y="4" width="16" height="16" rx="3.4"/><path d="M8.6 8.6h.01M15.4 8.6h.01M12 12h.01M8.6 15.4h.01M15.4 15.4h.01" stroke-width="2.7"/>',
house:'<path d="M3.5 10.5 12 3.8l8.5 6.7M5.5 9.2V20h13V9.2M10 20v-5.5h4V20"/>',
bulb:'<path d="M9 17.2h6M10 20.5h4M12 3.5a6 6 0 0 0-3.6 10.8c.4.3.6.8.6 1.3v1.6h6v-1.6c0-.5.2-1 .6-1.3A6 6 0 0 0 12 3.5Z"/>',
laptop:'<rect x="5" y="5" width="14" height="10" rx="1.6"/><path d="M3 18.8h18"/>',
printer:'<path d="M7 8.5V3.8h10v4.7"/><rect x="3.8" y="8.5" width="16.4" height="7.5" rx="2"/><path d="M7 13.5h10v6.7H7Z"/>',
file:'<path d="M14 3.8H7a1.8 1.8 0 0 0-1.8 1.8v12.8A1.8 1.8 0 0 0 7 20.2h10a1.8 1.8 0 0 0 1.8-1.8V8.6Z"/><path d="M14 3.8v4.8h4.8M9 13h6M9 16.4h4"/>',
lock:'<rect x="5" y="10.5" width="14" height="9.7" rx="2"/><path d="M8.2 10.5V7.8a3.8 3.8 0 0 1 7.6 0v2.7"/>',
star:'<path d="m12 3.9 2.5 5.1 5.6.8-4.1 4 1 5.6-5-2.7-5 2.7 1-5.6-4.1-4 5.6-.8Z"/>',
check:'<circle cx="12" cy="12" r="8.4"/><path d="m8.4 12.2 2.4 2.4 4.8-4.9"/>',
help:'<circle cx="12" cy="12" r="8.4"/><path d="M9.6 9.6a2.5 2.5 0 0 1 4.8.8c0 1.7-2.4 2.2-2.4 3.7M12 17h.01"/>',
timer:'<circle cx="12" cy="13.3" r="7.2"/><path d="M12 9.6v3.7l2.2 1.6M9.6 3.5h4.8"/>',
msg:'<path d="M4.2 6.3a2 2 0 0 1 2-2h11.6a2 2 0 0 1 2 2v8.4a2 2 0 0 1-2 2H10l-4.5 3.6v-3.6h.7a2 2 0 0 1-2-2Z"/>',
search:'<circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.5 15.5 4.7 4.7"/>',
pencil:'<path d="M15.6 4.6a2 2 0 0 1 2.8 0l1 1a2 2 0 0 1 0 2.8L8.6 19.2l-4.4 1 1-4.4Z"/><path d="m13.6 6.6 3.8 3.8"/>',
mic:'<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.8 11.5a6.2 6.2 0 0 0 12.4 0M12 17.7v2.8"/>',
vol:'<path d="M4.5 9.5h3l4.5-4v13l-4.5-4h-3Z"/><path d="M15.8 9a4.2 4.2 0 0 1 0 6M18.4 6.4a8 8 0 0 1 0 11.2"/>',
scale:'<path d="M12 4v16M8 20h8M5 7.3h14M12 4.6l-.01 0"/><path d="M5 7.3 2.8 13a3 3 0 0 0 4.4 0Zm14 0L16.8 13a3 3 0 0 0 4.4 0Z"/>',
ruler:'<path d="m3.8 15.6 11.8-11.8 4.6 4.6L8.4 20.2Z"/><path d="m7.6 11.8 1.8 1.8M10.4 9l1.2 1.2M13.2 6.2l1.8 1.8"/>',
palette:'<path d="M12 3.8a8.2 8.2 0 0 0 0 16.4c1 0 1.6-.8 1.6-1.6 0-1.3-1-1.6-1-2.6 0-.9.7-1.6 1.6-1.6h2.1a3.8 3.8 0 0 0 3.9-3.8c0-3.7-3.7-6.8-8.2-6.8Z"/><path d="M7.8 11h.01M10 7.6h.01M14.3 7.6h.01" stroke-width="2.6"/>',
puzzle:'<path d="M9 4.5h3.2v1.6a1.8 1.8 0 1 0 3.6 0V4.5H19v3.7h-1.4a1.8 1.8 0 1 0 0 3.6H19v7.7H5v-7.7h1.4a1.8 1.8 0 1 0 0-3.6H5V4.5Z"/>',
users:'<circle cx="9" cy="8.3" r="3"/><path d="M3.8 19.5v-1.2a5.2 5.2 0 0 1 10.4 0v1.2M15.6 5.6a3 3 0 0 1 0 5.6M17.6 13.6a5 5 0 0 1 2.6 4.6v1.3"/>',
phone:'<rect x="7" y="3.5" width="10" height="17" rx="2.2"/><path d="M11 17.4h2"/>',
refresh:'<path d="M19.5 12a7.5 7.5 0 0 1-13.2 4.9M4.5 12a7.5 7.5 0 0 1 13.2-4.9"/><path d="M18 3.8v3.6h-3.6M6 20.2v-3.6h3.6"/>',
hourglass:'<path d="M6.5 3.8h11M6.5 20.2h11M7.8 3.8c0 4.2 4.2 5.3 4.2 8.2S7.8 16 7.8 20.2M16.2 3.8c0 4.2-4.2 5.3-4.2 8.2s4.2 4 4.2 8.2"/>',
globe:'<circle cx="12" cy="12" r="8.4"/><path d="M3.6 12h16.8M12 3.6c2.3 2.3 3.4 5.1 3.4 8.4s-1.1 6.1-3.4 8.4c-2.3-2.3-3.4-5.1-3.4-8.4S9.7 5.9 12 3.6Z"/>',
clipboard:'<rect x="5.2" y="5" width="13.6" height="15.2" rx="2"/><path d="M9 3.8h6v2.6H9ZM8.8 11.2h6.4M8.8 14.8h4.4"/>',
news:'<rect x="3.8" y="4.6" width="16.4" height="14.8" rx="2"/><path d="M7.4 8.6h9.2M7.4 12h4.2M7.4 15.4h4.2M14.6 12h2v3.4h-2Z"/>',
camera:'<path d="M4 8.6a2 2 0 0 1 2-2h2l1.5-2h5l1.5 2h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><circle cx="12" cy="12.8" r="3.3"/>',
compass:'<circle cx="12" cy="12" r="8.4"/><path d="m15.4 8.6-2 4.8-4.8 2 2-4.8Z"/>',
landmark:'<path d="M3.8 20.2h16.4M5 9.4h14L12 4.2ZM6.8 9.4v8M10.3 9.4v8M13.7 9.4v8M17.2 9.4v8M5 17.4h14"/>',
video:'<rect x="3.5" y="5" width="17" height="14" rx="3"/><path d="M10.2 9.2v5.6l4.8-2.8Z"/>',
monitor:'<rect x="3.6" y="4.4" width="16.8" height="11.4" rx="1.8"/><path d="M9 20h6M12 15.8V20"/>',
box:'<path d="m12 3.6 7.8 4.2v8.4L12 20.4l-7.8-4.2V7.8Z"/><path d="m4.2 7.8 7.8 4.3 7.8-4.3M12 12.1v8.3"/>',
layers:'<path d="m12 4 8.4 4.4L12 12.8 3.6 8.4Z"/><path d="m3.6 12.6 8.4 4.4 8.4-4.4M3.6 16.4 12 20.8l8.4-4.4"/>',
info:'<circle cx="12" cy="12" r="8.4"/><path d="M12 11v5.2M12 7.9h.01"/>',
plus:'<path d="M12 5.5v13M5.5 12h13"/>',
minus:'<path d="M5.5 12h13"/>',
times:'<path d="m7 7 10 10M17 7 7 17"/>',
divide:'<path d="M5.5 12h13"/><circle cx="12" cy="7" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="17" r="1.3" fill="currentColor" stroke="none"/>',
decimal:'<path d="M5.5 8.2a2.4 3 0 0 1 4.8 0v7.6a2.4 3 0 0 1-4.8 0Z"/><path d="M12.6 18.4h.01" stroke-width="2.8"/><path d="M15.6 7.4 17.8 5.6v13"/>',
hanja:'<rect x="3.8" y="3.8" width="16.4" height="16.4" rx="3"/><path d="M8 7.2h8M12 7.2v3.2M7.4 10.6h9.2M9 13.4h6l-1.6 2M12 13.4v5.2l-1.2-.8"/>',
quote:'<path d="M5 17.5v-4.2c0-3 1.4-5.3 4.2-6.8M13.4 17.5v-4.2c0-3 1.4-5.3 4.2-6.8"/><path d="M5 13h3.6v4.5H5ZM13.4 13h3.6v4.5h-3.6Z"/>',
eye:'<path d="M2.8 12s3.4-6.2 9.2-6.2 9.2 6.2 9.2 6.2-3.4 6.2-9.2 6.2S2.8 12 2.8 12Z"/><circle cx="12" cy="12" r="2.7"/>',
eyeoff:'<path d="M3.5 3.5l17 17M10.2 6a9.6 9.6 0 0 1 1.8-.2c5.8 0 9.2 6.2 9.2 6.2a16 16 0 0 1-2.6 3.4M6.6 7.4C4.2 9 2.8 12 2.8 12s3.4 6.2 9.2 6.2c1.6 0 3-.4 4.2-1.1"/><path d="M10 10.1a2.7 2.7 0 0 0 3.9 3.8"/>',
thought:'<path d="M6.8 15.2h10.4a3.7 3.7 0 0 0 .5-7.4 5.4 5.4 0 0 0-10.2-.5 4 4 0 0 0-.7 7.9Z"/><circle cx="6.6" cy="18.6" r="1.3"/><circle cx="3.9" cy="20.7" r=".8"/>',
talk:'<path d="M4.2 6.3a2 2 0 0 1 2-2h11.6a2 2 0 0 1 2 2v8.4a2 2 0 0 1-2 2H10l-4.5 3.6v-3.6h.7a2 2 0 0 1-2-2Z"/><path d="M8.4 9.2h7.2M8.4 12.4h4.4"/>',
person:'<circle cx="12" cy="7.9" r="3.3"/><path d="M5.6 20.2v-1.1a6.4 6.4 0 0 1 12.8 0v1.1"/>',
pair:'<circle cx="8" cy="8.4" r="2.7"/><circle cx="16" cy="8.4" r="2.7"/><path d="M3.3 19.8v-.9a4.7 4.7 0 0 1 9.4 0v.9M11.3 19.8v-.9a4.7 4.7 0 0 1 9.4 0v.9"/>',
group:'<circle cx="12" cy="6.9" r="2.5"/><circle cx="5.6" cy="10.4" r="2.1"/><circle cx="18.4" cy="10.4" r="2.1"/><path d="M8 19.8v-1.6a4 4 0 0 1 8 0v1.6M2.5 19.8v-.9a3.3 3.3 0 0 1 4.6-3M21.5 19.8v-.9a3.3 3.3 0 0 0-4.6-3"/>',
rows:'<rect x="3.6" y="4.4" width="5" height="3.6" rx="1"/><rect x="15.4" y="4.4" width="5" height="3.6" rx="1"/><rect x="3.6" y="10.9" width="5" height="3.6" rx="1"/><rect x="15.4" y="10.9" width="5" height="3.6" rx="1"/><path d="M3.6 18.8h5M15.4 18.8h5"/><path d="M12 4v16.2" stroke-dasharray="1.4 2.6"/>',
listnum:'<path d="M4.6 5.4 6.4 4.2v6.2M4.4 10.4h4"/><path d="M6.4 14v6.2M4.2 18l2.2 2.2 2.2-2.2"/><path d="M11.6 6h8.6M11.6 12h8.6M11.6 18h5.6"/>',
warn:'<path d="M10.3 4.7 3 17.3a2 2 0 0 0 1.7 3h14.6a2 2 0 0 0 1.7-3L13.7 4.7a2 2 0 0 0-3.4 0Z"/><path d="M12 9.6v4.1M12 16.9h.01"/>',
link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
summit:'<path d="M3 19.8 9.4 9.2l3.3 5.1 2.2-3.1 6.1 8.6Z"/><path d="M14.9 11.2V4.2l3.8 1.6-3.8 1.6"/>',
party:'<path d="M4 20 8.4 8.6l7 7Z"/><path d="M13.6 6.2c.6-1.3.4-2.3-.4-3M17.8 10.4c1.3-.6 2.3-.4 3 .4M15.6 8.4l3.2-3.2"/><path d="M11 4.4h.01M20.2 13.6h.01M19 3.6h.01" stroke-width="2.6"/>',
xcircle:'<circle cx="12" cy="12" r="8.4"/><path d="m9.2 9.2 5.6 5.6M14.8 9.2l-5.6 5.6"/>',
ocircle:'<circle cx="12" cy="12" r="7.4" stroke-width="2.3"/>',
key:'<circle cx="8" cy="15.6" r="3.8"/><path d="m10.8 12.8 8.4-8.4M16.6 7l2.4 2.4M14.4 9.2l1.8 1.8"/>',
unlock:'<rect x="5" y="10.5" width="14" height="9.7" rx="2"/><path d="M8.2 10.5V7.8a3.8 3.8 0 0 1 7.3-1.5"/>',
robot:'<rect x="4.6" y="8" width="14.8" height="11" rx="2.8"/><path d="M12 8V5M2.8 12.4v3.2M21.2 12.4v3.2M9.8 16.2h4.4"/><circle cx="12" cy="4" r="1"/><path d="M9.4 12.6h.01M14.6 12.6h.01" stroke-width="2.6"/>',
gear:'<circle cx="12" cy="12" r="2.8"/><circle cx="12" cy="12" r="6.3"/><path d="M12 3.4v2.3M12 18.3v2.3M3.4 12h2.3M18.3 12h2.3M5.9 5.9l1.6 1.6M16.5 16.5l1.6 1.6M5.9 18.1l1.6-1.6M16.5 7.5l1.6-1.6"/>',
save:'<path d="M5 3.8h11.2L19.2 6.8v11.4a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z"/><path d="M8.2 3.8v4.4h6.6V3.8M8 20.2v-5.4h8v5.4"/>',
wrench:'<path d="M14.8 3.8a4.6 4.6 0 0 0-4.3 6.3l-6.1 6.1a2 2 0 0 0 2.8 2.8l6.1-6.1A4.6 4.6 0 0 0 19.8 8.8l-2.8 2.8-2.7-.6-.6-2.7 2.8-2.8a4.6 4.6 0 0 0-1.7-.7Z"/>',
folder:'<path d="M3.8 7a2 2 0 0 1 2-2h3.9l2 2.2h6.5a2 2 0 0 1 2 2v8.6a2 2 0 0 1-2 2H5.8a2 2 0 0 1-2-2Z"/><path d="M3.8 10.6h16.4"/>',
thumb:'<path d="M7.6 10.6v9.2H4.6a1 1 0 0 1-1-1v-7.2a1 1 0 0 1 1-1Z"/><path d="M7.6 10.6 11 4.3a1.9 1.9 0 0 1 3.5 1.4l-.8 3.7h5a2 2 0 0 1 2 2.4l-1.4 6.4a2 2 0 0 1-2 1.6H7.6"/>',
headphones:'<path d="M4 15.6V13a8 8 0 0 1 16 0v2.6"/><rect x="3.6" y="14" width="4.2" height="6.2" rx="1.6"/><rect x="16.2" y="14" width="4.2" height="6.2" rx="1.6"/>',
medal:'<path d="M8.2 3.6 11 9.4M15.8 3.6 13 9.4M8.2 3.6h7.6"/><circle cx="12" cy="15" r="5.2"/><circle cx="12" cy="15" r="2.1"/>',
backspace:'<path d="M8.6 5.4h10.6a1.8 1.8 0 0 1 1.8 1.8v9.6a1.8 1.8 0 0 1-1.8 1.8H8.6L3 12Z"/><path d="m11.4 9.6 4.8 4.8M16.2 9.6l-4.8 4.8"/>',
erase:'<path d="m8.2 20.2-4.4-4.4a1.6 1.6 0 0 1 0-2.3l9.4-9.4a1.6 1.6 0 0 1 2.3 0l4.6 4.6a1.6 1.6 0 0 1 0 2.3l-8.9 9.2Z"/><path d="M8.2 20.2h12M9.4 9.4l5.4 5.4"/>',
rewind:'<path d="M18.6 5.4v13.2L9.4 12Z"/><path d="M5.6 5.4v13.2"/>',
dot:'<circle cx="12" cy="12" r="3.2"/>'};
var E={};function m(k,s){s.split(' ').forEach(function(c){E[c]=k})}
m('book','📖 📕 📒 📓 📗 📘 📙');m('math','🔢 🧮 🔟');m('plus','➕');m('minus','➖');m('times','✖');m('divide','➗');m('decimal','🔸');m('hanja','🈷');m('quote','📜');m('pie','🍕 🍰');m('ladder','🪜');m('trophy','🏆 🏅');m('map','🗺 🧭');m('flask','🔬 🧪 ⚗');m('sprout','🌸 🌱 🌼 🌿 🪴 🌳 🌾 🍃 🐣 🦋');m('leaf','🍂 🍁');
m('teacher','🧑‍🏫 👩‍🏫 👨‍🏫');m('ferris','🎡');m('anchor','⚓');m('moon','🌙');m('dino','🦖');m('bucket','🪣');m('mirrorp','🪞');m('torch','🔦');m('bricks','🧱');m('slidep','🔲');m('frog','🐸');m('tent','⛺');m('cow','🐄');m('rocket','🛸');m('castle','🏯');m('ship','⛵');m('fish','🐠');m('train','🚂');m('plane','✈️ ✈');m('circus','🎪');m('bread','🍞');m('clock','⏰ 🕰');m('hourglass','🚧');m('apple','🍎 🍏');m('school','🏫 🏢 🎓');m('sparkle','🌟 ✨ 💫 🌈 🚀');m('star','⭐ ★');m('calendar','📅 📆 🗓');
m('image','🖼');m('music','🎵 🎶 🎼');m('books','📚');m('chart','📊 📈');m('dice','🎲 🃏 🁫');m('house','🏠 🏡 🏘');m('bulb','💡');m('laptop','💻');m('monitor','🖥');m('video','🎬 📺');
m('printer','🖨');m('file','📄 📃 📝');m('layers','📑');m('lock','🔒 🔐');m('check','✅ ☑ ✔');m('help','❓ ❔');m('timer','⏱ ⏲');m('hourglass','⏳ ⌛');m('msg','💬 🗨');
m('search','🔎 🔍');m('pencil','✏ ✍ 🖊 🖍');m('mic','🎙 🎤');m('vol','🔈 🔉 🔊 📢');m('scale','⚖');m('ruler','📏 📐');m('puzzle','🧩 🧵');m('users','🤝 👥 🧑‍🤝‍🧑');
m('phone','📱 📞');m('refresh','🔄 🔁 ↻');m('globe','🌏 🌍 🌎');m('clipboard','📋');m('news','📰');m('camera','📷 📸');m('landmark','🏛');m('box','📦');m('teddy','🧸');m('stamp','🔖');m('gamepad','🎮 🕹');m('brain','🧠');m('target','🎯');m('fire','🔥');m('pento','🟩 🟥');m('pin','📌 📍');m('basket','🛒');m('store','🏪 🏮');m('whale','🐳 🐋');m('pickaxe','⛏');m('stones','⚫ ⚪');m('pawn','♟');m('knight','♞');m('bishop','♝');m('rook','♜');m('queen','♛');m('king','♚');m('boxes','⬜');m('four','🔴 🟡');m('jang','🐎');m('flip','🔘');m('coin','🪙');m('moneybag','💰');m('pan','🍳');m('palette','🎨');m('box','🗳');m('toolbox','🧰');m('diamond','🔷 🔶');m('hat','🎩');m('bolt','⚡');m('orb','🔮');m('sun','☀');m('circlepi','🔵');m('rabbit','🐰 🐇');m('turtle','🐢');m('bridge','🌉');m('mail','✉');m('car','🚕 🚗');m('ball','🎱 ⚾');m('cubes','🧊');m('magicsq','✳');m('tangram','🔺');m('tower','🗼');m('pixel','🔳');m('link','🔗');m('dove','🕊');m('hand','🙌 ✋ 🙋');m('bag','🎒');m('brush','🖌');m('drum','🥁 🪘');m('piano','🎹');m('violin','🎻 🪕');m('origami','🦢');m('compass','🧭');m('info','ℹ');
var RX=/(?:\p{Extended_Pictographic}|[★➕➗✖ℹ↻♚-♟])(?:️|‍\p{Extended_Pictographic}|[\u{1F3FB}-\u{1F3FF}])*️?/gu;
function key(e){return e.replace(/[️\u{1F3FB}-\u{1F3FF}]/gu,'')}
function svg(k,c){return '<svg class="'+(c||'hj-li')+'" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+P[k]+'</svg>'}
var TILE='.ico,.h-ico,.r-ico,.ts-chip>i,.td-ico',STRIP='.card:not(.room) .nm,main h2:not(.td-h),main h3';
function grade(el){var c=el.closest('a,h1,.r-item')||el.parentNode,t=(c.querySelector('.nm')||c).textContent;var g=t.replace(RX,'').trim().match(/^(\d)학년$/);return g?g[1]:''}
var SER2=null;function nmOf(c){var n=c&&(c.querySelector('.nm')||c.querySelector('span:not(.r-ico)'));return n?n.textContent.replace(RX,'').trim():''}
function serial(el){var c=el.closest('a.card,div.card,.r-item');if(!c)return '';var t=nmOf(c);
 var b=t.match(/\((\d)·(\d)학년\)/);if(b)return b[1]+'·'+b[2];
 var m=t.match(/^(\d{1,2})(?:급\s*(Ⅱ))?(?=[.\s·급마]|학년|$)/);if(!m)return '';
 if(SER2===null)SER2=[].filter.call(document.querySelectorAll('main .card .nm'),function(n){return /^\D*\d{2}\.\s/.test(n.textContent)}).length>=3;
 if(SER2&&/^\d{2}\.\s/.test(t)){
  var nn=c.querySelector('.nm');if(nn&&!nn.dataset.cut){nn.dataset.cut='1';var w=document.createTreeWalker(nn,NodeFilter.SHOW_TEXT),x;while(x=w.nextNode()){if(/\d{2}\.\s*/.test(x.nodeValue)){x.nodeValue=x.nodeValue.replace(/\d{2}\.\s*/,'');break}}}
  return m[1]}
 var box=c.classList.contains('r-item')?c.parentNode:(c.parentNode.classList.contains('rw')?c.parentNode.parentNode:c.parentNode);
 var sib=[].slice.call(box.querySelectorAll(':scope>a.card,:scope>div.card,:scope>.rw>a.card,:scope>.r-item'));
 var num=sib.filter(function(x){return /^\d/.test(nmOf(x))});if(num.length<3)return '';
 var keys={},dup=false;num.forEach(function(x){var i=x.querySelector('.ico,.r-ico');var e=i&&(i.dataset.em||i.textContent).match(RX);var k=e?E[key(e[0])]||'dot':'dot';if(keys[k])dup=true;keys[k]=1});
 return dup?m[1]+(m[2]||''):''}
function tile(el){if(el.dataset.li)return;var raw=el.textContent.trim(),g=grade(el)||serial(el);el.dataset.li='1';el.dataset.em=raw;
 if(g&&/학년$/.test(nmOf(el.closest('a.card,div.card,.r-item')||el))&&grade(el)){var nn2=(el.closest('a.card,div.card,.r-item')||{}).querySelector&&el.closest('a.card,div.card,.r-item').querySelector('.nm');if(nn2&&/^\s*\d학년\s*$/.test(nn2.textContent))nn2.textContent='학년'}
 if(g){el.innerHTML='<b class="hj-gn'+(g.length>1&&!/학년$/.test(g)&&!/^\d+$/.test(g)?' hj-gn-s':'')+'">'+g+'</b>';return}
 var sec=el.closest('#event,#quote,#art,#music,#book'),TD={event:'calendar',quote:'msg',art:'image',music:'music',book:'books'};
 if(sec&&el.classList.contains('td-ico')){el.innerHTML=svg(TD[sec.id]);return}
 var ms=raw.match(RX);el.innerHTML=svg(ms&&E[key(ms[0])]||'dot');}
function texts(root){var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentNode;
 if(!p||p.closest('script,style,svg,textarea,.hj-contact,[data-li]'))return 2;RX.lastIndex=0;return RX.test(n.nodeValue)?1:2}}),a=[],n;while(n=w.nextNode())a.push(n);return a}
function run(root){root=root||document.body;
 (root.matches&&root.matches(TILE)?[root]:[]).concat([].slice.call(root.querySelectorAll(TILE))).forEach(tile);
 texts(root).forEach(function(n){var p=n.parentNode,strip=!!p.closest(STRIP),v=n.nodeValue;RX.lastIndex=0;
  if(strip){v=v.replace(new RegExp(RX.source+'\\s*','gu'),'');n.nodeValue=n===p.firstChild?v.replace(/^\s+/,''):v;return}
  var f=document.createDocumentFragment(),last=0;v.replace(RX,function(e,i){f.appendChild(document.createTextNode(v.slice(last,i)));last=i+e.length;
   var k=E[key(e)];if(k){var s=document.createElement('span');s.className='hj-ii';s.dataset.li='1';s.innerHTML=svg(k);f.appendChild(s)}
   else if(v.charAt(last)===' ')last++;return e});
  f.appendChild(document.createTextNode(v.slice(last)));p.replaceChild(f,n)});}
run();
new MutationObserver(function(ms){ms.forEach(function(r){r.addedNodes.forEach(function(x){if(x.nodeType===1&&!x.closest('[data-li],svg'))run(x);
 else if(x.nodeType===3&&x.parentNode){RX.lastIndex=0;if(RX.test(x.nodeValue))run(x.parentNode)}})})}).observe(document.body,{childList:true,subtree:true});
})();
