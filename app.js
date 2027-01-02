if (window.top !== window.self) { document.documentElement.textContent = ''; throw new Error('Halloo LMSt hanya dibuka langsung.'); }
const IC = {
"ruang": "<rect x=\"4\" y=\"3\" width=\"16\" height=\"19\" rx=\"2.5\" fill=\"#6FA4EE\"/><rect x=\"7\" y=\"6\" width=\"3\" height=\"3\" rx=\".8\" fill=\"#fff\"/><rect x=\"14\" y=\"6\" width=\"3\" height=\"3\" rx=\".8\" fill=\"#fff\"/><rect x=\"7\" y=\"11\" width=\"3\" height=\"3\" rx=\".8\" fill=\"#fff\"/><rect x=\"14\" y=\"11\" width=\"3\" height=\"3\" rx=\".8\" fill=\"#C9D7F5\"/><rect x=\"10\" y=\"16\" width=\"4\" height=\"6\" rx=\"1\" fill=\"#2B5C99\"/>",
"hotel": "<rect x=\"2\" y=\"11\" width=\"20\" height=\"7\" rx=\"2\" fill=\"#8AA4EA\"/><rect x=\"4\" y=\"7\" width=\"7\" height=\"5\" rx=\"2\" fill=\"#C9C0F2\"/><path d=\"M3 18v3M21 18v3\" stroke=\"#6A5ACD\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"18\" cy=\"5\" r=\"2\" fill=\"#F5C451\"/>",
"tiket": "<path d=\"M2 13l20-8-6 15-3-6z\" fill=\"#A6BCEF\"/><path d=\"M13 14l9-9-11 7z\" fill=\"#A6BCEF\"/>",
"konsumsi": "<path d=\"M3 10a9 6 0 0 1 18 0z\" fill=\"#A6BCEF\"/><rect x=\"2.5\" y=\"11\" width=\"19\" height=\"2.5\" rx=\"1.2\" fill=\"#8AA4EA\"/><rect x=\"3\" y=\"14\" width=\"18\" height=\"3\" rx=\"1.5\" fill=\"#304B9B\"/><path d=\"M3 18h18a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z\" fill=\"#A6BCEF\"/><circle cx=\"9\" cy=\"7.5\" r=\".7\" fill=\"#fff\"/><circle cx=\"14\" cy=\"6.5\" r=\".7\" fill=\"#fff\"/>",
"data": "<rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"3\" fill=\"#A6BCEF\"/><circle cx=\"8\" cy=\"11\" r=\"2.4\" fill=\"#fff\"/><path d=\"M4.5 16.5a3.5 3.5 0 0 1 7 0z\" fill=\"#fff\"/><path d=\"M14 10h5M14 13.5h4\" stroke=\"#fff\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>",
"aset": "<rect x=\"4\" y=\"5\" width=\"16\" height=\"11\" rx=\"2\" fill=\"#6FA4EE\"/><rect x=\"6\" y=\"7\" width=\"12\" height=\"7\" rx=\"1\" fill=\"#B5D4FA\"/><path d=\"M2 18h20l-1.5 2h-17z\" fill=\"#2B5C99\"/>",
"pinjam": "<path d=\"M3 7l9-4 9 4v10l-9 4-9-4z\" fill=\"#A6BCEF\"/><path d=\"M12 11v10l9-4V7z\" fill=\"#304B9B\"/><path d=\"M3 7l9 4 9-4\" stroke=\"#fff\" stroke-width=\"1.4\" fill=\"none\"/>",
"arsip": "<path d=\"M2 6a2 2 0 0 1 2-2h5l2 2.5h9a2 2 0 0 1 2 2V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z\" fill=\"#E8B94A\"/><rect x=\"2\" y=\"9\" width=\"20\" height=\"12\" rx=\"2\" fill=\"#F5D27A\"/>",
"locker": "<rect x=\"4\" y=\"10\" width=\"16\" height=\"12\" rx=\"3\" fill=\"#A6BCEF\"/><path d=\"M7.5 10V7a4.5 4.5 0 0 1 9 0v3\" stroke=\"#304B9B\" stroke-width=\"2.2\" fill=\"none\"/><circle cx=\"12\" cy=\"16\" r=\"2\" fill=\"#fff\"/>",
"aksesdata": "<rect x=\"3\" y=\"3\" width=\"13\" height=\"16\" rx=\"2.5\" fill=\"#A6BCEF\"/><rect x=\"7\" y=\"6\" width=\"14\" height=\"16\" rx=\"2.5\" fill=\"#A6BCEF\"/><path d=\"M10 11h8M10 14.5h6\" stroke=\"#fff\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>",
"akses": "<rect x=\"5\" y=\"2\" width=\"14\" height=\"20\" rx=\"2.5\" fill=\"#8AA4EA\"/><rect x=\"8\" y=\"5\" width=\"8\" height=\"8\" rx=\"1.5\" fill=\"#C9C0F2\"/><circle cx=\"15.5\" cy=\"16\" r=\"1.4\" fill=\"#F5C451\"/>",
"event": "<path d=\"M3 21l5-14 9 9z\" fill=\"#F5C451\"/><path d=\"M5.5 14l4.5 4.5M7 10l7 7\" stroke=\"#304B9B\" stroke-width=\"1.6\"/><circle cx=\"15\" cy=\"5\" r=\"1.6\" fill=\"#8AA4EA\"/><circle cx=\"20\" cy=\"9\" r=\"1.4\" fill=\"#6FA4EE\"/><path d=\"M13 9c1-2 3-2.5 4.5-1.5M17 3.5l.5 2.5M20.5 13l-2.5.5\" stroke=\"#8AA4EA\" stroke-width=\"1.6\" stroke-linecap=\"round\" fill=\"none\"/>",
"lainnya": "<path d=\"M2 5a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H10l-5 4.5V17a3 3 0 0 1-3-3z\" fill=\"#B5D4FA\"/><circle cx=\"8\" cy=\"9.5\" r=\"1.4\" fill=\"#2B5C99\"/><circle cx=\"12\" cy=\"9.5\" r=\"1.4\" fill=\"#2B5C99\"/><circle cx=\"16\" cy=\"9.5\" r=\"1.4\" fill=\"#8AA4EA\"/>",
"dpai": "<circle cx=\"10\" cy=\"10\" r=\"7\" fill=\"#B5D4FA\"/><circle cx=\"10\" cy=\"10\" r=\"4.3\" fill=\"#fff\"/><path d=\"M15 15l6 6\" stroke=\"#2B5C99\" stroke-width=\"3\" stroke-linecap=\"round\"/>",
"drpk": "<path d=\"M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z\" fill=\"#8AA4EA\"/><path d=\"M8.5 12l2.5 2.5 4.5-5\" stroke=\"#fff\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/>",
"dpik": "<path d=\"M12 3v17M7 21h10\" stroke=\"#304B9B\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M4 7h16\" stroke=\"#A6BCEF\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M2 14l3-7 3 7a3 3 0 0 1-6 0z\" fill=\"#A6BCEF\"/><path d=\"M16 14l3-7 3 7a3 3 0 0 1-6 0z\" fill=\"#A6BCEF\"/><circle cx=\"12\" cy=\"4\" r=\"1.8\" fill=\"#F5C451\"/>",
"lmst": "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#C9D7F5\"/><path d=\"M15.5 8.5l-2 5-5 2 2-5z\" fill=\"#304B9B\"/><circle cx=\"12\" cy=\"12\" r=\"1.3\" fill=\"#fff\"/>",
"depkom": "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#B5D4FA\"/><path d=\"M2 12h20M12 2c3 3 3 17 0 20M12 2c-3 3-3 17 0 20\" stroke=\"#2B5C99\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"18.5\" cy=\"5.5\" r=\"2.2\" fill=\"#F5C451\"/>",
"buat": "<rect x=\"3\" y=\"3\" width=\"15\" height=\"18\" rx=\"3\" fill=\"#B5D4FA\"/><path d=\"M6 8h9M6 11.5h7\" stroke=\"#2B5C99\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M13 20l.7-3.2 6.5-6.5 2.5 2.5-6.5 6.5z\" fill=\"#304B9B\"/>",
"mine": "<rect x=\"3.5\" y=\"3\" width=\"17\" height=\"19\" rx=\"3\" fill=\"#C9D7F5\"/><rect x=\"8\" y=\"1.5\" width=\"8\" height=\"4\" rx=\"1.6\" fill=\"#A6BCEF\"/><path d=\"M7 11h10M7 15h7\" stroke=\"#304B9B\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>",
"ark": "<path d=\"M3 10l9-6 9 6v1H3z\" fill=\"#fff\"/><path d=\"M5 12h2v7H5zM11 12h2v7h-2zM17 12h2v7h-2z\" fill=\"#fff\"/><rect x=\"3\" y=\"19.5\" width=\"18\" height=\"2\" rx=\"1\" fill=\"#C9D7F5\"/>",
"tim": "<circle cx=\"8\" cy=\"8\" r=\"4\" fill=\"#A6BCEF\"/><circle cx=\"16\" cy=\"9\" r=\"3.4\" fill=\"#B5D4FA\"/><path d=\"M2 20c.6-4 3-6 6-6s5.4 2 6 6z\" fill=\"#A6BCEF\"/><path d=\"M11 20c.5-3.4 2.4-5.2 5-5.2s4.5 1.8 5 5.2z\" fill=\"#B5D4FA\"/>",
"saya": "<path d=\"M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z\" fill=\"#C9C0F2\"/><path d=\"M19 3l.9 2.1L22 6l-2.1.9L19 9l-.9-2.1L16 6l2.1-.9z\" fill=\"#C9D7F5\"/>",
"info": "<path d=\"M3 10v4h3l9 5V5L6 10z\" fill=\"#F5C451\"/><path d=\"M18 9a4 4 0 0 1 0 6\" stroke=\"#8AA4EA\" stroke-width=\"2\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M6 14l1.5 6h3L9 14\" fill=\"#E8B94A\"/>",
"cal": "<rect x=\"2.5\" y=\"4\" width=\"19\" height=\"17.5\" rx=\"4\" fill=\"#B5D4FA\"/><rect x=\"2.5\" y=\"4\" width=\"19\" height=\"6\" rx=\"3\" fill=\"#6FA4EE\"/><rect x=\"7\" y=\"2\" width=\"2.4\" height=\"5\" rx=\"1.2\" fill=\"#2B5C99\"/><rect x=\"14.6\" y=\"2\" width=\"2.4\" height=\"5\" rx=\"1.2\" fill=\"#2B5C99\"/><circle cx=\"8\" cy=\"14.5\" r=\"1.6\" fill=\"#fff\"/><circle cx=\"12\" cy=\"14.5\" r=\"1.6\" fill=\"#A6BCEF\"/><circle cx=\"16\" cy=\"14.5\" r=\"1.6\" fill=\"#fff\"/>",
"clock": "<circle cx=\"12\" cy=\"13.5\" r=\"8.5\" fill=\"#E8EEFC\"/><circle cx=\"12\" cy=\"13.5\" r=\"6.4\" fill=\"#fff\"/><path d=\"M12 9.5v4l2.8 1.8\" stroke=\"#304B9B\" stroke-width=\"2\" stroke-linecap=\"round\" fill=\"none\"/><rect x=\"9.5\" y=\"1.5\" width=\"5\" height=\"2.6\" rx=\"1.3\" fill=\"#8AA4EA\"/>",
"pin": "<path d=\"M9 2h6l-1 6 3 3H7l3-3z\" fill=\"#8AA4EA\"/><path d=\"M12 11v10\" stroke=\"#A23B57\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
"loc": "<path d=\"M12 22s-7-7-7-12a7 7 0 0 1 14 0c0 5-7 12-7 12z\" fill=\"#8AA4EA\"/><circle cx=\"12\" cy=\"10\" r=\"2.6\" fill=\"#fff\"/>",
"send": "<rect x=\"4\" y=\"16\" width=\"16\" height=\"5\" rx=\"2\" fill=\"#C9D7F5\"/><path d=\"M12 15V4M7 8.5l5-5 5 5\" stroke=\"#6A5ACD\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/>",
"phone": "<path d=\"M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z\" fill=\"#8AA4EA\"/>",
"warn": "<path d=\"M12 3l10 18H2z\" fill=\"#F5C451\"/><path d=\"M12 10v5\" stroke=\"#304B9B\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"12\" cy=\"18\" r=\"1.2\" fill=\"#304B9B\"/>",
"ban": "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#A6BCEF\"/><circle cx=\"12\" cy=\"12\" r=\"6.5\" fill=\"#fff\"/><path d=\"M7.5 16.5l9-9\" stroke=\"#A23B57\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>",
"star": "<path d=\"M12 2.5l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.5l-5.4 2.9 1-6.1L3.2 9l6.1-.9z\" fill=\"#F5C451\"/><path d=\"M12 6.5l1.5 3.1 3.4.5-2.5 2.4.6 3.4-3-1.6z\" fill=\"#FFE7A3\"/>",
"check": "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#A6BCEF\"/><path d=\"M7.5 12.5l3 3 6-6.5\" stroke=\"#304B9B\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/>",
"gear": "<circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"#C9C0F2\"/><circle cx=\"12\" cy=\"12\" r=\"3.5\" fill=\"#fff\"/><path d=\"M12 1v4M12 19v4M1 12h4M19 12h4\" stroke=\"#8AA4EA\" stroke-width=\"3\" stroke-linecap=\"round\"/>",
"new": "<rect x=\"2\" y=\"6\" width=\"20\" height=\"12\" rx=\"4\" fill=\"#B5D4FA\"/><path d=\"M7 12h10\" stroke=\"#2B5C99\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
"doc": "<path d=\"M5 2h10l4 4v16H5z\" fill=\"#C9D7F5\"/><path d=\"M15 2v4h4z\" fill=\"#304B9B\"/><path d=\"M8 11h8M8 14.5h8M8 18h5\" stroke=\"#fff\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>",
"tool": "<rect x=\"2\" y=\"8\" width=\"20\" height=\"13\" rx=\"3\" fill=\"#8AA4EA\"/><path d=\"M8 8V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V8\" stroke=\"#6A5ACD\" stroke-width=\"2\" fill=\"none\"/><rect x=\"2\" y=\"12\" width=\"20\" height=\"2.5\" fill=\"#C9C0F2\"/><rect x=\"10\" y=\"11\" width=\"4\" height=\"4.5\" rx=\"1\" fill=\"#F5C451\"/>",
"city": "<rect x=\"2\" y=\"9\" width=\"7\" height=\"13\" rx=\"1.5\" fill=\"#B5D4FA\"/><rect x=\"8\" y=\"3\" width=\"8\" height=\"19\" rx=\"1.5\" fill=\"#6FA4EE\"/><rect x=\"15\" y=\"11\" width=\"7\" height=\"11\" rx=\"1.5\" fill=\"#C9C0F2\"/><path d=\"M11 7h2M11 11h2M11 15h2\" stroke=\"#fff\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>",
"key": "<circle cx=\"8\" cy=\"12\" r=\"5\" fill=\"#F5C451\"/><circle cx=\"8\" cy=\"12\" r=\"2\" fill=\"#fff\"/><path d=\"M12.5 12H22M18 12v3M21 12v2.5\" stroke=\"#E8B94A\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>",
"bulb": "<path d=\"M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z\" fill=\"#F5C451\"/><rect x=\"8.5\" y=\"18\" width=\"7\" height=\"2\" rx=\"1\" fill=\"#E8B94A\"/><rect x=\"9.5\" y=\"21\" width=\"5\" height=\"1.6\" rx=\".8\" fill=\"#E8B94A\"/>",
"person": "<circle cx=\"12\" cy=\"7\" r=\"4.5\" fill=\"#A6BCEF\"/><path d=\"M3.5 22c.8-5 4-8 8.5-8s7.7 3 8.5 8z\" fill=\"#6FA4EE\"/><path d=\"M12 14l-1.5 3 1.5 3 1.5-3z\" fill=\"#2B5C99\"/>",
"people": "<circle cx=\"8\" cy=\"8\" r=\"4\" fill=\"#A6BCEF\"/><circle cx=\"16\" cy=\"9\" r=\"3.4\" fill=\"#B5D4FA\"/><path d=\"M2 20c.6-4 3-6 6-6s5.4 2 6 6z\" fill=\"#A6BCEF\"/><path d=\"M11 20c.5-3.4 2.4-5.2 5-5.2s4.5 1.8 5 5.2z\" fill=\"#B5D4FA\"/>",
"lock": "<rect x=\"4\" y=\"10\" width=\"16\" height=\"12\" rx=\"3\" fill=\"#A6BCEF\"/><path d=\"M7.5 10V7a4.5 4.5 0 0 1 9 0v3\" stroke=\"#304B9B\" stroke-width=\"2.2\" fill=\"none\"/><circle cx=\"12\" cy=\"16\" r=\"2\" fill=\"#fff\"/>",
"eye": "<path d=\"M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z\" fill=\"#C9C0F2\"/><circle cx=\"12\" cy=\"12\" r=\"3\" fill=\"#fff\"/><path d=\"M4 20L20 4\" stroke=\"#A23B57\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>",
"mobile": "<rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"3\" fill=\"#6FA4EE\"/><rect x=\"8\" y=\"5\" width=\"8\" height=\"12\" rx=\"1\" fill=\"#DCE7FA\"/><circle cx=\"12\" cy=\"19.3\" r=\"1\" fill=\"#fff\"/>",
"bell": "<path d=\"M4 17a8 8 0 0 1 16 0z\" fill=\"#fff\"/><rect x=\"2\" y=\"17\" width=\"20\" height=\"3\" rx=\"1.5\" fill=\"#fff\"/><rect x=\"10.5\" y=\"6\" width=\"3\" height=\"2.5\" rx=\"1\" fill=\"#fff\"/>",
"target": "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#E8EEFC\"/><circle cx=\"12\" cy=\"12\" r=\"6.5\" fill=\"#A6BCEF\"/><circle cx=\"12\" cy=\"12\" r=\"3\" fill=\"#7C93E8\"/><path d=\"M12 12l8-8\" stroke=\"#2B5C99\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
"refresh": "<path d=\"M4 11a7 7 0 0 1 12-5l2 2\" stroke=\"#A6BCEF\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M18 3v5h-5\" stroke=\"#A6BCEF\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M20 13a7 7 0 0 1-12 5l-2-2\" stroke=\"#6FA4EE\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M6 21v-5h5\" stroke=\"#6FA4EE\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
"chart": "<rect x=\"3\" y=\"12\" width=\"4\" height=\"9\" rx=\"1.5\" fill=\"#C9C0F2\"/><rect x=\"10\" y=\"7\" width=\"4\" height=\"14\" rx=\"1.5\" fill=\"#8AA4EA\"/><rect x=\"17\" y=\"3\" width=\"4\" height=\"18\" rx=\"1.5\" fill=\"#6A5ACD\"/>",
"fire": "<path d=\"M12 2c1 4 6 5.5 6 11a6 6 0 0 1-12 0c0-2.6 1.2-4 2.4-5 0 2.2 1 3.4 2.2 3.4C10.6 7 10 4.8 12 2z\" fill=\"#A6BCEF\"/><path d=\"M12 11c.6 2 3 2.8 3 5.2a3 3 0 0 1-6 0c0-1.4.8-2.2 1.4-2.6.2 1 .7 1.5 1.3 1.5-.3-1.6-.3-2.8.3-4.1z\" fill=\"#E8EEFC\"/>",
"mail": "<rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"3\" fill=\"#B5D4FA\"/><path d=\"M3 7l9 6 9-6\" stroke=\"#2B5C99\" stroke-width=\"1.8\" fill=\"none\" stroke-linejoin=\"round\"/>",
"plate": "<circle cx=\"12\" cy=\"13\" r=\"8\" fill=\"#E8EEFC\"/><circle cx=\"12\" cy=\"13\" r=\"5\" fill=\"#fff\"/><path d=\"M3 3v6M5 3v6M4 9v12\" stroke=\"#304B9B\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M20 3c-1.5 1-2 3-2 6h2v12\" stroke=\"#304B9B\" stroke-width=\"1.6\" stroke-linecap=\"round\" fill=\"none\"/>",
"suitcase": "<rect x=\"3\" y=\"7\" width=\"18\" height=\"14\" rx=\"3\" fill=\"#C9C0F2\"/><path d=\"M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2\" stroke=\"#6A5ACD\" stroke-width=\"2\" fill=\"none\"/><path d=\"M8 7v14M16 7v14\" stroke=\"#8AA4EA\" stroke-width=\"1.6\"/>",
"search": "<circle cx=\"10\" cy=\"10\" r=\"7\" fill=\"#B5D4FA\"/><circle cx=\"10\" cy=\"10\" r=\"4.3\" fill=\"#fff\"/><path d=\"M15 15l6 6\" stroke=\"#2B5C99\" stroke-width=\"3\" stroke-linecap=\"round\"/>",
"compass": "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#C9D7F5\"/><path d=\"M15.5 8.5l-2 5-5 2 2-5z\" fill=\"#304B9B\"/><circle cx=\"12\" cy=\"12\" r=\"1.3\" fill=\"#fff\"/>",
"numpad": "<rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"4\" fill=\"#C9C0F2\"/><circle cx=\"7\" cy=\"12\" r=\"1.6\" fill=\"#fff\"/><circle cx=\"12\" cy=\"12\" r=\"1.6\" fill=\"#fff\"/><circle cx=\"17\" cy=\"12\" r=\"1.6\" fill=\"#F5C451\"/>",
"see": "<path d=\"M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z\" fill=\"#C9C0F2\"/><circle cx=\"12\" cy=\"12\" r=\"3\" fill=\"#6A5ACD\"/>"
};
IC.globe = IC.depkom; IC.shield = IC.drpk; IC.scale = IC.dpik;
IC.arkc = '<rect x="3" y="19" width="18" height="2.5" rx="1.2" fill="#A6BCEF"/><path d="M3 9.5 12 4l9 5.5v1.3H3z" fill="#6FA4EE"/><path d="M5.5 12h2.4v6H5.5zM10.8 12h2.4v6h-2.4zM16.1 12h2.4v6h-2.4z" fill="#B5D4FA"/><circle cx="12" cy="7.6" r="1.2" fill="#F5C451"/>';

/* ============ PENGATURAN ============
   Tempel URL Web app Google Apps Script di antara tanda kutip (lihat panduan). Harus diawali https:// */
const API_URL = 'https://script.google.com/macros/s/AKfycbwlxeWsdrMc8Fa6jEy3aBBLKlC6FkgdxHx9U8rGIwitWFyCZknh_Nm2RDxgu1B1nHNiMg/exec'; // ← tempel URL Web app BARU (deployment v3.7.0) di antara tanda kutip
const VERSI = '3.13.0';

/* ============ KODE UNDANGAN ============
   Saat pertama kali membuka aplikasi, pegawai wajib memasukkan kode undangan dari LMSt ARK.
   Kode diperiksa di server (sheet Config → Kode Undangan), tidak tertulis di file ini. */
const normUndangan = v => String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
let UNDANGAN = (() => { try { return localStorage.getItem('lmst_undangan') || ''; } catch (e) { return ''; } })();
function lupakanUndangan() { UNDANGAN = ''; try { localStorage.removeItem('lmst_undangan'); } catch (e) {} }

/* ============ BAHASA ============ */
let LANG = (() => { try { return localStorage.getItem('lmst_lang') || 'id'; } catch (e) { return 'id'; } })();
const L = (id, en) => (LANG === 'en' && en ? en : id);
function setLang(l) { LANG = l; try { localStorage.setItem('lmst_lang', l); } catch (e) {} document.documentElement.lang = l; render(); }
document.documentElement.lang = LANG;

const BULAN = { id: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'], en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] };
const BULAN_PANJANG = { id: ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
const STATUS = {
  'Baru': ['#DCE7FA', '#304B9B', 'New', '🆕'],
  'Diproses': ['#E4E9FB', '#304B9B', 'In progress', '⏳'],
  'Menunggu review': ['#F0F4FF', '#304B9B', 'Awaiting review', '🔎'],
  'Selesai': ['#DCE7FA', '#304B9B', 'Done', '✅'],
  'Tidak bisa diproses': ['#E8EEFC', '#A8406A', 'Cannot be processed', '🚫'],
  'Dibatalkan': ['#EEF1F8', '#56617E', 'Cancelled', '❌']
};
const LAY_EMO = { ruang: '🏢', hotel: '🏨', tiket: '✈️', konsumsi: '🍔', update: '🪪', kebutuhan: '☕', jemput: '🚘', konsultasi: '🗓️', jemput: '🚘', konsultasi: '🗓️', aset: '💻', pinjam: '📦', arsip: '📁', locker: '🔐', aksesdata: '🗂️', akses: '🚪', aplikasi: '🧩', event: '🎉', mutasipeg: '🤝', lainnya: '💬' };
const FINAL = ['Selesai', 'Tidak bisa diproses', 'Dibatalkan'];
const SATKER = {
  'DPAI': ['dpai', '#DCE7FA', 'Departemen Audit Internal', 'Internal Audit Department'],
  'DRPK': ['drpk', '#E4E9FB', 'Departemen Manajemen Risiko dan Pengendalian Kualitas', 'Risk Management and Quality Assurance Department'],
  'DPIK': ['dpik', '#DCE7FA', 'Departemen Penegakan Integritas dan Audit Khusus', 'Integrity Enforcement and Special Audit Department'],
  'LMSt ARK': ['lmst', '#E8EEFC', 'Layanan Manajemen Strategis', 'Strategic Management Services'],
  'Depkom ARK': ['depkom', '#DCE7FA', 'Lintas satker di ARK', 'Across ARK units']
};
const LAY_BG = { ruang: '#DCE7FA', hotel: '#E4E9FB', tiket: '#DCE7FA', konsumsi: '#E8EEFC', update: '#E8EEFC', kebutuhan: '#DCE7FA', jemput: '#DCE7FA', konsultasi: '#DCE7FA', aset: '#DCE7FA', pinjam: '#E8EEFC', arsip: '#F0F4FF', locker: '#E8EEFC', aksesdata: '#DCE7FA', akses: '#E4E9FB', aplikasi: '#DCE7FA', event: '#F0F4FF', mutasipeg: '#DCE7FA', lainnya: '#EEF1F8' };
const AV_BG = ['#C9C0F2', '#C9D7F5', '#A6BCEF', '#B5D4FA', '#A6BCEF', '#FFE29A'];

/* ============ DOM ============ */
function el(tag, props, ...kids) {
  const n = document.createElement(tag);
  for (const k in (props || {})) {
    const v = props[k];
    if (v == null || v === false) continue;
    if (k === 'class') n.className = v;
    else if (k === 'style') n.style.cssText = v;
    else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), v);
    else if (k === 'value') n.value = v;
    else if (k === 'html') n.innerHTML = v;
    else if (v === true) n.setAttribute(k, '');
    else n.setAttribute(k, v);
  }
  kids.flat(Infinity).forEach(c => { if (c == null || c === false) return; n.append(c.nodeType ? c : document.createTextNode(String(c))); });
  return n;
}
const nn = (...a) => a.flat(Infinity).filter(x => x != null && x !== false);
const sp = (t, s) => el('span', { style: s || '' }, t);
function svg(name, size) {
  if (typeof EMO !== 'undefined' && EMO[name]) return el('span', { class: 'emo', 'aria-hidden': 'true', style: 'font-size:' + Math.round((size || 22) * 0.92) + 'px;flex-shrink:0' }, EMO[name]);
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true');
  if (size) { s.setAttribute('width', size); s.setAttribute('height', size); }
  s.innerHTML = IC[name] || IC.lainnya;
  return s;
}
const EMO = { ruang: '🏢', hotel: '🏨', tiket: '✈️', konsumsi: '🍔', data: '🪪', update: '🪪', kebutuhan: '☕', jemput: '🚘', konsultasi: '🗓️', aset: '💻', pinjam: '📦', arsip: '📁', locker: '🔐', aksesdata: '🗂️', akses: '🚪', aplikasi: '🧩', event: '🎉', lainnya: '💬', dpai: '🔍', drpk: '🛡️', dpik: '⚖️', lmst: '🧭', depkom: '🌐', buat: '📝', mine: '📋', ark: '🏛️', arkc: '🏛️', infoark: '📚', tim: '👥', saya: '✨', info: '📣', cal: '📅', clock: '🕒', pin: '📌', loc: '📍', send: '📤', phone: '📞', warn: '⚠️', ban: '🚫', star: '⭐', check: '✅', gear: '⚙️', new: '🆕', doc: '📄', tool: '🛠️', city: '🏙️', key: '🔑', bulb: '💡', person: '👤', people: '👥', lock: '🔒', eye: '👁️', mobile: '📱', bell: '🔔', target: '🎯', refresh: '🔁', chart: '📊', fire: '🔥', mail: '✉️', plate: '🍽️', suitcase: '🧳', search: '🔍', compass: '🧭', cake: '🎂', medal: '🏅', glow: '🌟', party: '🎉', chat: '💬', tent: '🎪', upacara: '🎖️', webinar: '🎤', wfh: '🏠', libur: '🏖️', pengumuman: '📣', penting: '⚠️', ultah: '🎂', pangkat: '📈', promosi: '🌟', mutasi: '🔄', tubel: '🎓', award: '🏅', awardsatker: '🏆', ev_flagship: '🌟', ev_konsinyering: '🏕️', ev_budaya: '🎨', ev_perayaan: '🥳', ev_lainnya: '✨', mutasipeg: '🤝', poll: '🗳️', wa: '💬', numpad: '🔢', see: '👀', globe: '🌐', shield: '🛡️', scale: '⚖️' };
const IKON = {"infoark": "halloo-info-ark", "buat": "halloo-ajukan", "mine": "halloo-permintaanku", "tim": "halloo-tim", "saya": "halloo-saya", "ruang": "halloo-ruang-rapat", "hotel": "halloo-hotel", "tiket": "halloo-tiket-perjalanan", "jemput": "halloo-penjemputan", "konsumsi": "halloo-konsumsi", "data": "halloo-update-data", "mutasipeg": "halloo-mutasi-pegawai", "kebutuhan": "halloo-kebutuhan-harian", "aset": "halloo-aset", "pinjam": "halloo-pinjam-barang", "arsip": "halloo-arsip", "locker": "halloo-locker", "aksesdata": "halloo-akses-data", "akses": "halloo-akses-gedung", "aplikasi": "halloo-aplikasi", "event": "halloo-event", "konsultasi": "halloo-konsultasi", "lainnya": "halloo-lainnya", "dpai": "halloo-dpai", "drpk": "halloo-drpk", "dpik": "halloo-dpik", "lmst": "halloo-lmst", "depkom": "halloo-depkom-ark", "jadwalruang": "halloo-jadwal-ruang", "saranbulb": "halloo-saran", "konsulcard": "halloo-diskusi", "loc": "halloo-check-in", "arkc": "halloo-tentang-ark", "check": "halloo-berhasil", "pengumuman": "halloo-pengumuman", "penting": "halloo-penting", "upacara": "halloo-upacara", "webinar": "halloo-webinar", "wfh": "halloo-kerja-dari-rumah", "libur": "halloo-libur", "poll": "halloo-polling", "cal": "halloo-kalender-event", "kesehatan": "halloo-kesehatan", "cuti": "halloo-cuti", "tetaplain": "halloo-info-lain", "ultah": "halloo-ulang-tahun", "pangkat": "halloo-kenaikan-pangkat", "promosi": "halloo-promosi", "mutasi": "halloo-mutasi-rotasi", "tubel": "halloo-tugas-belajar", "award": "halloo-penghargaan", "awardsatker": "halloo-penghargaan-satker", "ev_flagship": "halloo-event-flagship", "ev_konsinyering": "halloo-konsinyering", "ev_budaya": "halloo-program-budaya", "ev_perayaan": "halloo-perayaan", "ev_lainnya": "halloo-event-lain", "globe": "halloo-bahasa", "key": "halloo-ganti-kode", "shield": "halloo-privasi", "bulb": "halloo-pertanyaan-umum", "ban": "halloo-keluar", "info": "halloo-kelola-info", "tent": "halloo-kelola-event", "lock": "halloo-reset-kode", "logo": "halloo-ikon-aplikasi", "kosong": "halloo-kosong", "cari": "halloo-tidak-ditemukan"};
function ikonImg(name, size) { const s = size || 30; return el('span', { class: 'mi', style: 'width:' + s + 'px;height:' + s + 'px' }, el('img', { src: 'icons/' + IKON[name] + '.png', alt: '', 'aria-hidden': 'true', decoding: 'async' })); }
const emo = name => IKON[name] ? ikonImg(name, 30) : el('span', { class: 'emo', 'aria-hidden': 'true' }, EMO[name] || '💬');
function ic(name, bg, cls) { if (IKON[name]) return el('span', { class: 'ic ' + (cls || ''), style: 'background:none;box-shadow:none' }, ikonImg(name, cls === 'lg' ? 52 : cls === 'sm' ? 36 : 44)); return el('span', { class: 'ic ' + (cls || ''), style: 'background:' + (bg || 'var(--pri-l)') }, EMO[name] ? emo(name) : svg(name)); }
const LINE_IC = {
  cari: '<circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M20 20l-3.5-3.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  back: '<path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>',
  wa: '<path d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5z" fill="#fff"/><path d="M8.6 7.6c.3-.6.6-.6.9-.6h.6c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.5.7c-.1.2-.2.3 0 .6.6 1 1.4 1.8 2.5 2.4.3.2.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.2.4.4 0 .5-.2 1.4-1 1.8-.7.4-1.6.5-3.2-.1-2.1-.8-3.6-2.5-4.3-3.6-.6-.9-.9-2-.5-3.1z" fill="#25A35A"/>',
  x: '<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
  chev: '<path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
  plus: '<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
  share: '<path d="M12 3v12M7.5 7.5L12 3l4.5 4.5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/>'
};
function lic(name, size) {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true');
  s.setAttribute('width', size || 22); s.setAttribute('height', size || 22);
  s.innerHTML = LINE_IC[name]; return s;
}
function logoSVG(size) {
  const id = 'lg' + Math.random().toString(36).slice(2, 7);
  return el('span', { style: 'display:inline-flex;flex-shrink:0', html: `<svg width="${size}" height="${size}" viewBox="0 0 64 64" role="img" aria-label="LMSt ARK" style="display:block;border-radius:${Math.round(size * .28)}px"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#304B9B"/><stop offset="1" stop-color="#8AA4EA"/></linearGradient></defs><rect width="64" height="64" rx="18" fill="url(#${id})"/><text x="32" y="40" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="20" letter-spacing="1" fill="#fff">ARK</text><path d="M20 46h24" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".8"/><path d="M50 10l1.3 3 3 1.3-3 1.3-1.3 3-1.3-3-3-1.3 3-1.3z" fill="#fff"/></svg>` });
}
const backBtn = (fn) => el('button', { class: 'iconbtn', 'aria-label': L('Kembali', 'Back'), onclick: fn || (() => history.back()) }, lic('back'));
function pill(text, bg, fg) { return el('span', { class: 'pill', style: `background:${bg};color:${fg}` }, text); }
function statusTxt(st) { const c = STATUS[st]; return c ? L(st, c[2]) : st; }
function statusPill(st) { const c = STATUS[st] || STATUS['Baru']; return pill(c[3] + ' ' + statusTxt(st), c[0], c[1]); }
function avatar(nama, i, size) {
  const s = size || 44;
  let foto = null; try { foto = S.me && nama === S.me.nama ? localStorage.getItem('lmst_foto') : null; } catch (e) {}
  if (foto) return el('img', { class: 'av', src: foto, alt: '', style: `width:${s}px;height:${s}px;object-fit:cover;padding:0` });
  return el('span', { class: 'av', style: `width:${s}px;height:${s}px;background:${AV_BG[(i || 0) % AV_BG.length]};font-size:${Math.round(s * .38)}px` }, (nama || '?').trim()[0].toUpperCase());
}
function short(n) { return String(n || '').trim().split(/\s+/)[0]; }

/* ============ TANGGAL ============ */
const pad = n => ('0' + n).slice(-2);
function todayISO() { const d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function fmtD(s, year) { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s || ''); return m ? (+m[3]) + ' ' + BULAN[LANG][+m[2] - 1] + (year ? ' ' + m[1] : '') : (s || ''); }
function fmtDT(s) { const m = /^(\d{4})-(\d{2})-(\d{2}) (\d{2}:\d{2})/.exec(s || ''); return m ? (+m[3]) + ' ' + BULAN[LANG][+m[2] - 1] + ', ' + m[4] : fmtD(s); }
function dparse(s) { const m = /^(\d{4})-(\d{2})-(\d{2})(?: (\d{2}):(\d{2}))?/.exec(s || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0)) : null; }
function daysBetween(a, b) { return Math.round((b - a) / 864e5 * 10) / 10; }
function isLate(t) { return FINAL.indexOf(t.status) < 0 && t.target && t.target < todayISO(); }
function greet() { const h = new Date().getHours(); return h < 11 ? L('Selamat pagi', 'Good morning') : h < 15 ? L('Selamat siang', 'Good afternoon') : h < 18 ? L('Selamat sore', 'Good afternoon') : L('Selamat malam', 'Good evening'); }

/* ============ API ============ */
const LOCAL = ['localhost', '127.0.0.1'].includes(location.hostname);
let API = (LOCAL && new URLSearchParams(location.search).get('api')) || API_URL.trim();
if (API && !/^(https?:\/\/|\/)/.test(API)) API = 'https://' + API;
async function api(body, withAuth) {
  if (!API) throw new Error(L('Aplikasi belum tersambung ke Google Sheet. Hubungi tim LMSt ARK.', 'The app is not connected yet. Please contact LMSt ARK.'));
  if (withAuth !== false && S.nama) { body.nama = S.nama; body.token = S.token; }
  body.undangan = UNDANGAN;
  let res;
  try { res = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), redirect: 'follow' }); }
  catch (e) { throw new Error(L('Tidak ada koneksi. Coba lagi.', 'No connection. Please try again.')); }
  let j;
  try { j = await res.json(); } catch (e) { throw new Error(L('Server belum siap. Coba lagi sebentar lagi.', 'Server is not ready. Try again shortly.')); }
  if (!j.ok) {
    if (j.error === 'UNDANGAN_SALAH') { if (body.action === 'cek_undangan') throw new Error('undangan'); lupakanUndangan(); S.screen = 'undangan'; render(); throw new Error(L('Kode undangan tidak berlaku. Minta kode terbaru ke LMSt ARK.', 'Invitation code is no longer valid. Ask LMSt ARK for the latest code.')); }
    if (j.error === 'KODE_BELUM_DIBUAT' || /Kode akses salah|Sesi berakhir/.test(j.error || '')) { if (S.nama && S.token && withAuth !== false) { logout(true); } }
    throw new Error(String(j.error || 'Error').replace(/Tempelan/g, 'Konten').replace(/tempelan/g, 'konten').replace(/ditempel/g, 'ditambahkan'));
  }
  return j;
}

/* ============ STATE ============ */
const S = { screen: 'login', p: {}, nama: '', token: '', me: null, boot: null, hello: null, mine: null, tim: null, untuk: '', busy: false, pinKabag: '' };
const LS = {
  get(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} }
};
const app = document.getElementById('app');
let toastT;
function toast(msg, err) {
  document.querySelectorAll('.toast').forEach(x => x.remove());
  const t = el('div', { class: 'toast' + (err ? ' err' : ''), role: 'status' }, msg);
  document.body.append(t); clearTimeout(toastT); toastT = setTimeout(() => t.remove(), err ? 4800 : 2600);
}
function go(screen, p, replace) {
  S.screenPrev = S.screen; S.screen = screen; S.p = p || {}; S.komFirst = null;
  document.querySelectorAll('.toast').forEach(x => x.remove());
  const st = { screen, p: S.p };
  if (replace) history.replaceState(st, ''); else history.pushState(st, '');
  render(); window.scrollTo(0, 0);
}
window.addEventListener('popstate', e => {
  const st = e.state;
  if (st && st.screen && S.nama && st.screen !== 'login') { S.screenPrev = S.screen; S.screen = st.screen; S.p = st.p || {}; render(); }
});
function saveSess() { LS.set('lmst3_sess', { nama: S.nama, token: S.token, me: S.me, boot: S.boot }); }
function logout(expired, sudahTanya) {
  if (!expired && !sudahTanya && qrAmbil()) return openSheet(close => [el('h2', { class: 'h2' }, L('Hapus juga QR Akses Gedung dari HP ini?', 'Also delete the building access QR from this phone?')),
    el('p', { class: 'hint', style: 'margin:0' }, L('Sarankan hapus kalau HP ini bukan milikmu, atau kamu mutasi keluar atau berhenti.', 'We suggest deleting it if this is not your phone, or you are moving out or leaving.')),
    el('button', { class: 'btn', onclick: () => { qrHapus(); close(); logout(false, true); } }, L('Hapus QR lalu keluar', 'Delete QR and sign out')),
    el('button', { class: 'btn ghost', onclick: () => { close(); logout(false, true); } }, L('Simpan QR, tetap keluar', 'Keep QR and sign out'))]);
  if (S.token && !expired) { const b = { action: 'keluar' }; api(b).catch(() => {}); }
  S.nama = ''; S.token = ''; S.me = null; S.boot = null; S.mine = null; S.tim = null; S.pinKabag = ''; S.md = null; S.mdf = null; S.mdk = null; S.kodeLama = ''; S.lewatKode = false; Object.keys(mdFoto).forEach(k => { delete mdFoto[k]; });
  LS.del('lmst3_sess'); try { localStorage.removeItem('lmst_foto'); } catch (e) {}
  go('login', {}, true);
  if (expired) toast(L('Sesi berakhir. Silakan masuk lagi.', 'Session ended. Please sign in again.'), true);
}
async function busy(btn, fn) {
  if (S.busy) return; S.busy = true;
  const old = btn ? Array.from(btn.childNodes) : null;
  if (btn) { btn.disabled = true; btn.replaceChildren(el('span', { class: 'spin', style: btn.classList.contains('ghost') || btn.classList.contains('line') ? 'border-color:#B9CFF0;border-top-color:#5678D5' : '' })); }
  try { return await fn(); }
  catch (e) { toast(e.message, true); }
  finally { S.busy = false; if (btn && btn.isConnected) { btn.disabled = false; btn.replaceChildren(...old); } }
}
function openSheet(build) {
  const bg = el('div', { class: 'sheetbg', onclick: e => { if (e.target === bg) close(); } });
  const close = () => bg.remove();
  const sh = el('div', { class: 'sheet', role: 'dialog', 'aria-modal': 'true' });
  sh.append(...[].concat(build(close)));
  bg.append(sh); document.body.append(bg);
  const f = sh.querySelector('input,textarea,button'); if (f) setTimeout(() => f.focus(), 50);
  return close;
}
function waOpen(text) { window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener'); }
const layByKode = k => ((S.boot && S.boot.layanan) || []).filter(x => x.kode === k)[0];
const layName = (kode, fallback) => { const l = layByKode(kode); return l ? L(l.nama, l.namaEn) : (fallback || kode); };
function kvVal(v) { return /^\d{4}-\d{2}-\d{2}$/.test(v) ? fmtD(v, true) : v; }
function lineList(text) { return String(text || '').split('\n').map(s => s.trim()).filter(Boolean); }

/* ============ BOTTOM NAV ============ */
function nav(active) {
  const items = [['ark', 'infoark', L('Info ARK', 'ARK Info')], ['buat', 'buat', L('Ajukan', 'Request')], ['mine', 'mine', L('Permintaanku', 'My requests')]];
  if (S.me && S.me.tim) items.push(['tim', 'tim', L('Tim', 'Team')]);
  items.push(['saya', 'saya', L('Saya', 'Me')]);
  const target = { buat: 'beranda', mine: 'mine', ark: 'ark', tim: 'papan', saya: 'saya' };
  return el('nav', { class: 'nav', 'aria-label': L('Menu utama', 'Main menu') }, items.map(([k, i, t]) => {
    const on = k === active;
    let badge = null;
    if (k === 'tim' && S.tim) { const n = timBadge(); if (n) badge = el('span', { class: 'badge' }, n > 99 ? '99+' : n); }
    if (k === 'mine') { const ch = mineChanged().map(t => t.no); const n = ch.length + (S.mine || []).filter(t => komUnread(t) && ch.indexOf(t.no) < 0).length; if (n) badge = el('span', { class: 'badge', 'aria-label': n + L(' kabar baru', ' updates') }, n > 99 ? '99+' : n); }
    return el('button', { class: on ? 'on' : '', 'aria-current': on ? 'page' : null, onclick: () => go(target[k]) }, el('span', { class: 'pillic' }, emo(i)), el('span', {}, t), badge);
  }));
}
/* kabar baru di Permintaanku: bandingkan status sekarang dengan yang terakhir dilihat di HP ini */
function seenKey() { return 'lmst_seen_' + (S.me ? S.me.nama : ''); }
function markSeen() { if (!S.mine || !S.me) return; const m = {}; S.mine.forEach(t => { m[t.no] = t.status; }); LS.set(seenKey(), m); }
function mineChanged() {
  if (!S.mine || !S.me) return [];
  const seen = LS.get(seenKey());
  if (!seen) { markSeen(); return []; }
  return S.mine.filter(t => (t.no in seen) ? seen[t.no] !== t.status : t.status !== 'Baru');
}
function shell(kids, active) {
  document.body.classList.toggle('hasnav', !!active);
  return [el('main', { class: 'page' }, kids), active ? nav(active) : null];
}

/* ============ DEFINISI FORMULIR ============
   Nilai yang disimpan selalu dalam Bahasa Indonesia (kolom pertama opsi), tampilan mengikuti bahasa. */
const O = (...a) => a.map(x => Array.isArray(x) ? x : [x, x]);
const YT = O(['Ya', 'Yes'], ['Tidak', 'No']);
const GEDUNG = O('BI MRP', 'Gd. Soemitro', 'Wisma Mulia 1', 'Wisma Mulia 2');
/* Ruang rapat kantor baru (Wisma Mulia 1, Lantai 41). Nama harus sama dengan daftar RUANG di layar TV. */
const LOK41 = 'WM1 Lt. 41', GEDUNG41 = 'Wisma Mulia 1', LANTAI41 = '41';
const KAP41 = { 'Ruang Asurans 1': 30, 'Ruang Asurans 2': 20, 'Ruang Asurans 3': 10, 'Ruang Integritas': 30, 'Ruang Akuntabilitas 1': 20, 'Ruang Akuntabilitas 2': 20, 'Ruang Independen 1': 10, 'Ruang Independen 2': 10, 'Ruang Independen 3': 10, 'Ruang Independen 4': 10 };
/* v3.9.15: nama ruang lama (sebelum 29 Des 2026). Pemesanan dan QR pintu lama tetap dikenali dengan nama barunya. */
const RUANG_LAMA41 = { 'Rapat Khusus 1': 'Ruang Asurans 1', 'Auditor Eksternal 1': 'Ruang Asurans 2', 'Auditor Eksternal 2': 'Ruang Asurans 3', 'Rapat Khusus 2': 'Ruang Integritas', 'Rapat Besar 1': 'Ruang Akuntabilitas 1', 'Rapat Besar 2': 'Ruang Akuntabilitas 2', 'Serbaguna 1': 'Ruang Independen 1', 'Serbaguna 2': 'Ruang Independen 2', 'Serbaguna 3': 'Ruang Independen 3', 'Serbaguna 4': 'Ruang Independen 4' };
const baruRuang = n => { const t = String(n || '').trim().replace(/\s+/g, ' '); const k = Object.keys(RUANG_LAMA41).filter(o => o.toLowerCase() === t.toLowerCase())[0]; return k ? RUANG_LAMA41[k] : t; };
const lamaRuang = n => Object.keys(RUANG_LAMA41).filter(o => RUANG_LAMA41[o] === n)[0] || '';
const RUANG41 = Object.keys(KAP41);
const slugRuang = n => String(n || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const ruangDariSlug = sl => RUANG41.filter(n => slugRuang(n) === slugRuang(sl) || slugRuang(lamaRuang(n)) === slugRuang(sl) || slugRuang(n) === 'ruang-' + slugRuang(sl))[0] || '';
const is41 = v => v.lokasi === LOK41;
const isLain = v => v.lokasi === 'Lainnya';
const multiHari = v => v.lama === 'Lebih dari 1 hari';
/* Denah Lantai 41 (v3.9.10): gambar denah dari Putri; kotak ruang [x, y, lebar, tinggi, kode] di atas gambar untuk dipilih. */
const DENAH41 = { 'Ruang Asurans 1': [338, 61, 320, 85], 'Ruang Asurans 2': [340, 171, 155, 124], 'Ruang Asurans 3': [508, 171, 152, 124], 'Ruang Akuntabilitas 1': [841, 57, 232, 76], 'Ruang Independen 1': [841, 144, 232, 74], 'Ruang Independen 2': [841, 229, 232, 74], 'Ruang Integritas': [841, 316, 232, 74], 'Ruang Independen 3': [841, 401, 232, 74], 'Ruang Independen 4': [841, 484, 232, 74], 'Ruang Akuntabilitas 2': [841, 570, 232, 83] };
const DENAH41_URUT = ['Ruang Asurans 1', 'Ruang Asurans 2', 'Ruang Asurans 3', 'Ruang Integritas', 'Ruang Akuntabilitas 1', 'Ruang Akuntabilitas 2', 'Ruang Independen 1', 'Ruang Independen 2', 'Ruang Independen 3', 'Ruang Independen 4'];
function denah41(pilih, onPick) {
  const NS = 'http://www.w3.org/2000/svg';
  const mk = (t, a, txt) => { const n = document.createElementNS(NS, t); Object.keys(a).forEach(k => n.setAttribute(k, a[k])); if (txt != null) n.textContent = txt; return n; };
  const s = mk('svg', { viewBox: '0 0 1115 945', role: 'img', 'aria-label': L('Denah ruang rapat Lantai 41', 'Floor 41 meeting room map'), style: 'width:100%;height:auto;display:block' });
  s.append(mk('image', { href: 'icons/denah-lantai-41-v2.jpg', x: 0, y: 0, width: 1115, height: 945 }));
  RUANG41.forEach(n => {
    const [x, y, w, h] = DENAH41[n], on = n === pilih;
    const r = mk('rect', { x: x - 3, y: y - 3, width: w + 6, height: h + 6, rx: 16, fill: on ? 'rgba(86,120,213,.30)' : 'rgba(255,255,255,0)', stroke: on ? '#304B9B' : 'none', 'stroke-width': on ? 6 : 0, style: onPick ? 'cursor:pointer' : '' });
    if (onPick) { r.append(mk('title', {}, n)); r.addEventListener('click', () => onPick(n)); }
    s.append(r);
  });
  return s;
}
function bukaDenah(pilih, onPick) {
  openSheet(close => {
    const baris = n => el('div', { style: 'line-height:1.35' }, el('b', { style: 'color:var(--ink)' }, n), el('span', {}, ' · ' + KAP41[n] + L(' orang', ' people')));
    return [
      el('div', { class: 'between' }, el('b', { style: 'font-size:18px' }, '📍 ' + L('Denah Lantai 41', 'Floor 41 map')), el('button', { class: 'iconbtn', 'aria-label': L('Tutup', 'Close'), onclick: close }, '✕')),
      el('p', { class: 'hint', style: 'margin:0' }, pilih ? L(pilih + ' ditandai biru.', pilih + ' is marked in blue.') : '', L(' Ketuk kotak ruangan untuk memilihnya.', ' Tap a room to choose it.')),
      el('div', { style: 'border:1px solid rgba(255,255,255,.95);border-radius:22px;padding:10px 8px;background:rgba(248,250,255,.9);box-shadow:0 10px 28px rgba(70,95,200,.10)' }, denah41(pilih, n => { close(); onPick(n); })),
      el('div', { style: 'display:grid;grid-template-columns:78px 1fr 1fr;gap:10px;align-items:center;border:1px solid rgba(255,255,255,.95);border-radius:22px;padding:12px;background:rgba(248,250,255,.9);box-shadow:0 10px 28px rgba(70,95,200,.10);font-size:11.5px;color:var(--muted)' },
        el('div', { style: 'display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;background:#E8EEFC;border-radius:16px;padding:10px 4px;font-weight:800;color:var(--ink);font-size:11.5px;line-height:1.25' }, el('span', { style: 'font-size:28px;line-height:1' }, '👥'), L('Daftar Ruang Rapat & Kapasitas', 'Meeting rooms & capacity')),
        el('div', { class: 'stack', style: 'gap:3px' }, DENAH41_URUT.slice(0, 5).map(baris)),
        el('div', { class: 'stack', style: 'gap:3px;border-left:1px solid #DCE5FB;padding-left:10px' }, DENAH41_URUT.slice(5).map(baris)))
    ];
  });
}
const MODA = O(['Pesawat', 'Plane'], ['Kereta', 'Train'], ['Bus/Travel', 'Bus/Shuttle'], ['Lainnya', 'Other']);
const CARA = O(['Dipesankan LMSt ARK', 'Booked by LMSt ARK'], ['Pesan sendiri (reimburse)', 'Self-booked (reimburse)']);
const and = (a, b) => (v) => (!a || a(v)) && (!b || b(v));

function legFields(p, title, titleEn, cond) {
  const c = and(cond, null);
  return [
    { t: 'section', l: [title, titleEn], ic: p === 'pg' ? 'tiket' : 'refresh', show: c },
    { t: 'pair', show: c, f: [{ k: p + '_dari', l: [title + ': dari', titleEn + ': from'], t: 'text', req: true }, { k: p + '_ke', l: [title + ': ke', titleEn + ': to'], t: 'text', req: true }] },
    { k: p + '_tgl', l: [title + ': tanggal', titleEn + ': date'], t: 'date', req: true, show: c },
    { k: p + '_moda', l: [title + ': moda', titleEn + ': mode'], t: 'chips', opt: MODA, req: true, show: c },
    { k: p + '_cara', l: [title + ': cara pemesanan', titleEn + ': booking'], t: 'chips', opt: CARA, cols: 1, req: true, show: c },
    { k: p + '_reimb', l: [title + ': jumlah reimburse (Rp)', titleEn + ': reimburse amount (IDR)'], t: 'money', req: true, hint: ['Bukti pembayaran diserahkan ke LMSt ARK.', 'Hand the receipt to LMSt ARK.'], show: and(c, v => v[p + '_cara'] === 'Pesan sendiri (reimburse)') }
  ];
}
function tiketCore(cond) {
  const pg = v => ['Pulang pergi', 'Pergi saja'].includes(v.perjalanan);
  const pl = v => ['Pulang pergi', 'Pulang saja'].includes(v.perjalanan);
  return [
    { k: 'penumpang', l: ['Nama penumpang (sesuai KTP)', 'Passenger name (as on ID card)'], t: 'long', req: true, rows: 2, hint: ['Tulis persis seperti di KTP. Satu nama per baris.', 'Exactly as on the ID card. One name per line.'], show: cond },
    { k: 'perjalanan', l: ['Perjalanan', 'Trip'], t: 'chips', cols: 3, req: true, opt: O(['Pulang pergi', 'Round trip'], ['Pergi saja', 'Outbound only'], ['Pulang saja', 'Return only']), show: cond },
    ...legFields('pg', 'Berangkat', 'Outbound', and(cond, pg)),
    ...legFields('pl', 'Pulang', 'Return', and(cond, pl))
  ];
}
function hotelCore(cond, head) {
  return [
    head ? { t: 'section', l: ['Hotel', 'Hotel'], ic: 'hotel', show: cond } : null,
    { k: 'kota', l: ['Kota tujuan', 'Destination city'], t: 'text', req: true, show: cond },
    { t: 'pair', show: cond, f: [{ k: 'checkin', l: ['Check-in', 'Check-in'], t: 'date', req: true }, { k: 'checkout', l: ['Check-out', 'Check-out'], t: 'date', req: true }] },
    { k: 'kamar', l: ['Jumlah kamar', 'Rooms'], t: 'number', req: true, show: cond }
  ];
}

const FORMS = {
  ruang: [
    { k: 'judul', l: ['Judul rapat', 'Meeting title'], t: 'text', req: true },
    { k: 'pic', l: ['Nama PIC rapat', 'Meeting PIC name'], t: 'text', req: true, ph: ['Contoh: Budi Santoso', 'E.g. Budi Santoso'], hint: ['Ketik manual, boleh berbeda dari pemesan. Nama ini tampil di jadwal ruang rapat dan layar TV.', 'Type it in; it can differ from the booker. This name shows on the room schedule and the TV screen.'] },
    { k: 'lokasi', l: ['Gedung', 'Building'], t: 'chips', opt: O([LOK41, 'WM1 Fl. 41'], ['Lainnya', 'Other']), req: true },
    { k: 'ruang', l: ['Pilih ruangan', 'Choose a room'], t: 'chips', box: 'ruang41', opt: O(...RUANG41), req: true, sub: n => KAP41[n] + L(' orang', ' people'), hint: ['Wisma Mulia 1, Lantai 41. Angka di bawah nama ruangan adalah kapasitasnya.', 'Wisma Mulia 1, Floor 41. The number under each room is its capacity.'], show: is41 },
    { t: 'denah', show: is41 },
    { k: 'gedung', l: ['Nama gedung', 'Building name'], t: 'text', req: true, ph: ['Contoh: Gd. Soemitro', 'E.g. Gd. Soemitro'], show: isLain },
    { k: 'lantai', l: ['Lantai', 'Floor'], t: 'text', req: true, ph: ['Contoh: 4', 'E.g. 4'], show: isLain },
    { k: 'ruang', l: ['Nama ruangan', 'Room name'], t: 'text', req: true, show: isLain },
    { k: 'lama', l: ['Lama rapat', 'Meeting length'], t: 'chips', opt: O(['1 hari', '1 day'], ['Lebih dari 1 hari', 'More than 1 day']), req: true },
    { k: 'tanggal', l: ['Tanggal', 'Date'], t: 'date', req: true, show: v => !multiHari(v) },
    { t: 'pair', show: multiHari, f: [{ k: 'tanggal', l: ['Tanggal mulai', 'Start date'], t: 'date', req: true }, { k: 'tanggal_selesai', l: ['Tanggal selesai', 'End date'], t: 'date', req: true }] },
    { t: 'jampair', f: [{ k: 'mulai', l: ['Jam mulai', 'Start'], t: 'jam', req: true }, { k: 'selesai', l: ['Jam selesai', 'End'], t: 'jam', req: true }] },
    { t: 'note', tone: 'blue', ic: 'info', l: ['Jam yang sama berlaku untuk setiap hari rapat.', 'The same hours apply to every day of the meeting.'], show: multiHari },
    { t: 'note', tone: 'blue', ic: 'info', l: ['Jangan lupa check-in di Halloo, paling lambat 30 menit setelah rapat mulai. Kalau tidak check-in, pemesanan batal otomatis dan ruangnya dibuka lagi.', 'Remember to check in on Halloo, at the latest 30 minutes after the start. Without a check-in, the booking is cancelled automatically and the room is freed.'], show: is41 },
    { t: 'clash' },
    { k: 'peserta', l: ['Jumlah peserta', 'Participants'], t: 'number', req: true },
    { t: 'kap' },
    { k: 'kebutuhan', l: ['Kebutuhan ruangan', 'Room needs'], t: 'long', ph: ['Misalnya proyektor atau mikrofon', 'E.g. projector or microphone'] },
    { t: 'section', l: ['Konsumsi', 'Food'], ic: 'plate' },
    { k: 'snack', l: ['Butuh snack?', 'Need snacks?'], t: 'chips', opt: YT, req: true },
    { k: 'makan', l: ['Butuh makan?', 'Need meals?'], t: 'chips', opt: YT, req: true },
    { k: 'pemesan', l: ['Siapa yang memesan?', 'Who orders?'], t: 'chips', opt: O(['LMSt ARK', 'LMSt ARK'], ['Tim sendiri', 'Own team']), req: true, show: v => v.snack === 'Ya' || v.makan === 'Ya' },
    { k: 'ket_konsumsi', l: ['Keterangan pemesanan', 'Order notes'], t: 'long', ph: ['Misalnya tanpa seafood, porsi vegetarian, jam antar', 'E.g. no seafood, vegetarian portions, delivery time'], show: v => v.snack === 'Ya' || v.makan === 'Ya' }
  ],
  hotel: [
    { k: 'kegiatan', l: ['Nama kegiatan', 'Activity name'], t: 'text', req: true },
    ...hotelCore(null),
    { k: 'tamu', l: ['Nama tamu', 'Guest names'], t: 'long', req: true, rows: 2, hint: ['Satu nama per baris.', 'One name per line.'] },
    { k: 'paket', l: ['Yang dipesan', 'Booking'], t: 'chips', cols: 1, req: true, opt: O(['Hotel saja', 'Hotel only'], ['Hotel + tiket perjalanan', 'Hotel + travel tickets']) },
    { t: 'section', l: ['Tiket perjalanan', 'Travel tickets'], ic: 'tiket', show: v => v.paket === 'Hotel + tiket perjalanan' },
    ...tiketCore(v => v.paket === 'Hotel + tiket perjalanan'),
    { k: 'catatan', l: ['Catatan', 'Notes'], t: 'long', ph: ['Misalnya dekat lokasi kegiatan', 'E.g. close to the venue'] }
  ],
  tiket: [
    { k: 'kegiatan', l: ['Nama kegiatan', 'Activity name'], t: 'text', req: true },
    ...tiketCore(null),
    { k: 'tambah_hotel', l: ['Tambah hotel?', 'Add a hotel?'], t: 'chips', cols: 2, req: true, opt: O(['Tidak', 'No'], ['Ya, sekalian hotel', 'Yes, add hotel']) },
    ...hotelCore(v => v.tambah_hotel === 'Ya, sekalian hotel', true),
    { k: 'catatan', l: ['Catatan', 'Notes'], t: 'long', ph: ['Misalnya preferensi jam berangkat', 'E.g. preferred departure time'] }
  ],
  konsumsi: [
    { k: 'kegiatan', l: ['Nama kegiatan', 'Activity name'], t: 'text', req: true },
    { k: 'jenis', l: ['Jenis', 'Type'], t: 'chips', req: true, opt: O(['Snack saja', 'Snacks only'], ['Makan siang saja', 'Lunch only'], ['1x snack + makan siang', '1 snack + lunch'], ['2x snack + makan siang', '2 snacks + lunch'], ['Makan malam', 'Dinner']) },
    { t: 'pair', f: [{ k: 'tanggal', l: ['Tanggal', 'Date'], t: 'date', req: true }, { k: 'jam', l: ['Jam antar', 'Delivery time'], t: 'time', req: true }] },
    { k: 'jumlah', l: ['Jumlah orang', 'Number of people'], t: 'number', req: true, max: 50, hint: ['Maksimal 50.', 'Maximum 50.'] },
    { k: 'pic', l: ['Nama PIC', 'PIC name'], t: 'text', req: true, me: true },
    { k: 'gedung', l: ['Lokasi gedung', 'Building'], t: 'chips', opt: GEDUNG, req: true },
    { k: 'lantai', l: ['Lantai', 'Floor'], t: 'text', req: true, ph: ['Contoh: 4', 'E.g. 4'] },
    { k: 'ruang', l: ['Nama ruangan', 'Room name'], t: 'text', req: true },
    { k: 'ket', l: ['Keterangan', 'Notes'], t: 'long', ph: ['Misalnya tanpa seafood, ada peserta vegetarian', 'E.g. no seafood, vegetarian guests'] }
  ],
  update: [
    { t: 'note', tone: 'red', ic: 'ban', l: ['<b>Jangan tulis NIK, nomor rekening, nomor KK</b> atau data pribadi lain di aplikasi ini. Cukup sebutkan jenis perubahannya. Dokumen pendukung dikirim lewat <b>formulir Microsoft</b> atau diserahkan langsung ke LMSt ARK.', '<b>Do not write ID numbers, bank account or family card numbers</b> or other personal data here. Just state what changes. Send documents through the <b>Microsoft form</b> or hand them to LMSt ARK.'] },
    { k: 'jenis', l: ['Jenis perubahan data', 'Type of change'], t: 'multi', cols: 1, req: true, opt: O(['Data profil (alamat, kontak darurat)', 'Profile (address, emergency contact)'], ['Pendidikan', 'Education'], ['Pelatihan / training', 'Training'], ['Sertifikasi', 'Certification'], ['Data keluarga', 'Family data'], ['Perubahan rekening gaji', 'Salary account change'], ['Lainnya', 'Other']), hint: ['Boleh pilih lebih dari satu.', 'You can choose more than one.'] },
    { k: 'keterangan', l: ['Keterangan singkat', 'Short description'], t: 'long', ph: ['Misalnya: lulus S2, sertifikat baru', 'E.g. finished master degree, new certificate'], hint: ['Tanpa nomor identitas atau nomor rekening.', 'No ID or account numbers.'] },
    { t: 'section', l: ['Cara menyampaikan dokumen', 'How to send documents'], ic: 'mail' },
    { k: 'cara', l: ['Pilih cara', 'Choose'], t: 'chips', cols: 1, req: true, opt: O(['Unggah lewat formulir Microsoft', 'Upload via Microsoft form'], ['Serahkan langsung ke LMSt ARK', 'Hand directly to LMSt ARK']) }
  ],
  mutasipeg: [
    { k: 'jenis', l: ['Jenis mutasi', 'Transfer type'], t: 'chips', cols: 3, req: true, opt: O(['Mutasi Masuk', 'Transfer in'], ['Mutasi Keluar/CLTO', 'Transfer out/CLTO'], ['Berhenti', 'Leaving']) },
    { k: 'alasan', l: ['Alasan berhenti', 'Reason for leaving'], t: 'chips', cols: 3, req: true, opt: O(['Pensiun', 'Retirement'], ['Mengundurkan Diri', 'Resignation'], ['Lainnya', 'Other']), show: v => v.jenis === 'Berhenti' },
    { k: 'alasan_lain', l: ['Alasan lainnya', 'Other reason'], t: 'text', req: true, ph: ['Tulis di sini', 'Write here'], show: v => v.jenis === 'Berhenti' && v.alasan === 'Lainnya' },
    { k: 'tujuan', l: ['Pindah ke', 'Moving to'], t: 'chips', cols: 2, req: true, opt: O(['Kantor Pusat', 'Head office'], ['KO / CLTO', 'Regional office / CLTO']), show: v => v.jenis === 'Mutasi Keluar/CLTO' },
    { k: 'nama', l: ['Nama pegawai', 'Employee name'], t: 'text', req: true },
    { k: 'efektif_masuk', l: ['Efektif Mutasi Masuk', 'Transfer-in effective date'], t: 'date', req: true, show: v => v.jenis === 'Mutasi Masuk' },
    { k: 'efektif_keluar', l: ['Efektif Mutasi Keluar', 'Transfer-out effective date'], t: 'date', req: true, show: v => v.jenis === 'Mutasi Keluar/CLTO' },
    { k: 'efektif_keluar', l: ['Efektif Berhenti', 'Leaving effective date'], t: 'date', req: true, show: v => v.jenis === 'Berhenti' },
    { k: 'fasilitas', l: ['Fasilitas', 'Facilities'], t: 'multi', cols: 2, req: true, show: v => v.jenis === 'Mutasi Masuk', opt: O(['Meja / Ruangan', 'Desk / Room'], ['Fasilitas IT sesuai level', 'IT equipment per level'], ['Akses Gedung', 'Building access'], 'Locker', ['Akses Document/Sistem/Share folder', 'Document/System/Shared folder access'], ['Join WAG/mailing', 'Join WhatsApp group/mailing list'], ['Induksi/Pengenalan', 'Induction'], ['Penginapan', 'Lodging'], ['Surat Jalan', 'Travel letter'], ['Akomodasi', 'Accommodation'], ['Lainnya', 'Other']), hint: ['Boleh pilih lebih dari satu.', 'You can choose more than one.'] },
    { k: 'fasilitas', l: ['Pengembalian Barang', 'Items to return'], t: 'multi', cols: 2, req: true, show: v => v.jenis === 'Mutasi Keluar/CLTO' && v.tujuan === 'Kantor Pusat', opt: O(['Kunci Locker', 'Locker key'], 'BAST', ['Akses Document/Sistem/Share folder', 'Document/System/Shared folder access'], ['Lainnya', 'Other']), hint: ['Boleh pilih lebih dari satu.', 'You can choose more than one.'] },
    { k: 'fasilitas', l: ['Pengembalian Barang', 'Items to return'], t: 'multi', cols: 2, req: true, show: v => v.jenis === 'Mutasi Keluar/CLTO' && v.tujuan === 'KO / CLTO', opt: O('Laptop', ['Perangkat IT lain', 'Other IT devices'], ['Kunci Locker', 'Locker key'], 'BAST', ['Akses Document/Sistem/Share folder', 'Document/System/Shared folder access'], ['Penginapan', 'Lodging'], ['Surat Jalan', 'Travel letter'], ['Akomodasi', 'Accommodation'], ['Lainnya', 'Other']), hint: ['Boleh pilih lebih dari satu.', 'You can choose more than one.'] },
    { k: 'fasilitas', l: ['Pengembalian Barang', 'Items to return'], t: 'multi', cols: 2, req: true, show: v => v.jenis === 'Berhenti', opt: O('Laptop', ['Perangkat IT lain', 'Other IT devices'], ['Kunci Locker', 'Locker key'], 'BAST', 'ID Card', ['Akses Document/Sistem/Share folder', 'Document/System/Shared folder access'], ['Lainnya', 'Other']), hint: ['Boleh pilih lebih dari satu.', 'You can choose more than one.'] },
    { k: 'fasilitas_lain', l: ['Lainnya, sebutkan', 'Other, please specify'], t: 'text', req: true, ph: ['Tulis di sini', 'Write here'], show: v => !!v.jenis && (v.jenis !== 'Mutasi Keluar/CLTO' || !!v.tujuan) && Array.isArray(v.fasilitas) && v.fasilitas.includes('Lainnya') },
    { k: 'ket', l: ['Keterangan (opsional)', 'Notes (optional)'], t: 'long', hint: ['Jangan tulis NIK, nomor rekening, atau data pribadi lain.', 'Do not write ID numbers, bank accounts or other personal data.'] }
  ],
  jemput: [
    { t: 'note', tone: 'blue', ic: 'shield', l: ['Demi keamanan pimpinan, <b>detail tidak ditulis di aplikasi</b>. Setelah kamu mengajukan, tim LMSt ARK akan <b>menghubungimu lewat telepon</b> untuk menanyakan nama pimpinan, lokasi, dan jadwal lengkap.', 'For leadership security, <b>details are not written in the app</b>. After you submit, the LMSt ARK team will <b>call you</b> to ask for the leader, locations and full schedule.'] },
    { k: 'jenis', l: ['Jenis layanan', 'Service type'], t: 'chips', req: true, opt: O(['Jemput', 'Pick-up'], ['Antar', 'Drop-off'], ['Antar-jemput', 'Round trip']) },
    { k: 'tanggal', l: ['Tanggal dibutuhkan', 'Date needed'], t: 'date', req: true },
    { k: 'waktu', l: ['Perkiraan waktu', 'Approximate time'], t: 'chips', req: true, opt: O(['Pagi', 'Morning'], ['Siang', 'Midday'], ['Sore', 'Afternoon'], ['Malam', 'Evening']) },
    { t: 'note', tone: 'red', ic: 'ban', l: ['<b>Jangan tulis</b> nama pimpinan, alamat, titik jemput, atau nomor penerbangan/kereta di aplikasi ini, termasuk di kolom chat.', '<b>Do not write</b> the leader’s name, addresses, pick-up points or flight/train numbers in this app, including the chat.'] }
  ],
  konsultasi: [
    { k: 'topik', l: ['Topik', 'Topic'], t: 'chips', req: true, opt: O(['💰 Anggaran', '💰 Budget'], ['👥 SDM', '👥 HR'], ['🎉 Event', '🎉 Events'], ['🛒 Pengadaan', '🛒 Procurement'], ['🗄️ Aset dan arsip', '🗄️ Assets & archives'], ['💬 Lainnya', '💬 Other']) },
    { k: 'topik_lain', l: ['Topik lainnya', 'Other topic'], t: 'text', req: true, show: v => /Lainnya/.test(v.topik || '') },
    { k: 'agenda', l: ['Yang ingin didiskusikan', 'What to discuss'], t: 'long', req: true, rows: 4, ph: ['Ceritakan singkat konteks dan pertanyaanmu', 'Briefly describe the context and your questions'], hint: ['Jangan tulis detail kasus, masalah pribadi, atau data rahasia. Ceritakan langsung saat konsultasi.', 'Do not write case details, personal issues or confidential data. Share them during the session.'] },
    { t: 'section', l: ['Waktu yang diinginkan', 'Preferred time'], ic: 'cal' },
    { k: 'tanggal', l: ['Tanggal', 'Date'], t: 'date', req: true },
    { k: 'jam', l: ['Jam', 'Time'], t: 'time', req: true },
    { k: 'alt', l: ['Tanggal/jam alternatif', 'Alternative date/time'], t: 'text', ph: ['Contoh: Kamis 10.00 atau Jumat pagi', 'E.g. Thursday 10:00 or Friday morning'] },
    { k: 'format', l: ['Format', 'Format'], t: 'chips', req: true, opt: O(['Tatap muka', 'In person'], ['Online (Teams/Zoom)', 'Online (Teams/Zoom)']) },
    { k: 'peserta', l: ['Jumlah peserta', 'Participants'], t: 'number', req: true },
    { k: 'ket', l: ['Keterangan', 'Notes'], t: 'long' }
  ],
  kebutuhan: [
    { k: 'jenis', l: ['Jenis kebutuhan', 'What is needed'], t: 'multi', req: true, opt: O(['☕ Kopi, teh, gula', '☕ Coffee, tea, sugar'], ['🍜 Mi instan & camilan', '🍜 Instant noodles & snacks'], ['🧻 Tisu & tisu basah', '🧻 Tissues & wet wipes'], ['🧴 Sabun & hand sanitizer', '🧴 Soap & hand sanitizer'], ['💧 Air minum / galon', '💧 Drinking water'], ['🍽️ Peralatan makan', '🍽️ Cutlery & dishes'], ['🪑 Kursi / meja tambahan', '🪑 Extra chairs / tables'], ['💬 Lainnya', '💬 Other']), hint: ['Boleh pilih lebih dari satu.', 'You can choose more than one.'] },
    { k: 'rincian', l: ['Rincian barang dan jumlah', 'Items and quantities'], t: 'long', req: true, rows: 3, ph: ['Contoh: kopi sachet 2 kotak, kursi 6 buah', 'E.g. 2 boxes of coffee sachets, 6 chairs'] },
    { t: 'section', l: ['Lokasi', 'Location'], ic: 'loc' },
    { k: 'gedung', l: ['Gedung', 'Building'], t: 'chips', opt: GEDUNG, req: true },
    { k: 'lantai', l: ['Lantai', 'Floor'], t: 'text', req: true, ph: ['Contoh: 4', 'E.g. 4'] },
    { k: 'area', l: ['Area / ruangan', 'Area / room'], t: 'text', req: true, ph: ['Contoh: ruang makan bersama', 'E.g. shared dining room'] },
    { t: 'section', l: ['Waktu', 'Timing'], ic: 'cal' },
    { k: 'waktu', l: ['Dibutuhkan', 'Needed'], t: 'chips', req: true, opt: O(['Secepatnya', 'As soon as possible'], ['Tanggal tertentu', 'On a specific date']) },
    { k: 'tanggal', l: ['Tanggal', 'Date'], t: 'date', req: true, show: v => v.waktu === 'Tanggal tertentu' },
    { k: 'sifat', l: ['Sifat permintaan', 'Frequency'], t: 'chips', req: true, opt: O(['Sekali saja', 'One time'], ['Rutin (stok berkala)', 'Regular (restock)']), hint: ['Rutin: tim LMSt ARK mengisi ulang stok secara berkala.', 'Regular: LMSt ARK restocks it periodically.'] },
    { k: 'ket', l: ['Keterangan', 'Notes'], t: 'long', ph: ['Misalnya untuk makan siang bersama tiap Jumat', 'E.g. for the Friday team lunch'] }
  ],
  aset: [
    { k: 'jenis', l: ['Jenis permintaan', 'Request type'], t: 'chips', req: true, opt: O(['Permintaan baru', 'New request'], ['Perbaikan', 'Repair'], ['Pengembalian', 'Return'], ['Peminjaman', 'Loan']) },
    { k: 'aset', l: ['Jenis aset', 'Asset type'], t: 'chips', cols: 3, req: true, opt: O('Laptop', ['Komputer', 'Computer'], 'Printer', 'Hard disk', ['Lainnya', 'Other']) },
    { t: 'pair', show: v => v.jenis === 'Peminjaman', f: [{ k: 'mulai', l: ['Mulai pinjam', 'Loan start'], t: 'date', req: true }, { k: 'kembali', l: ['Tanggal kembali', 'Return date'], t: 'date', req: true }] },
    { k: 'kode_aset', l: ['Kode / nomor aset (opsional)', 'Asset code (optional)'], t: 'text', ph: ['Lihat stiker di perangkat', 'See the sticker on the device'], show: v => v.jenis === 'Perbaikan' || v.jenis === 'Pengembalian' },
    { k: 'rusak', l: ['Apa yang rusak?', 'What is broken?'], t: 'long', req: true, rows: 2, ph: ['Misalnya layar berkedip, tidak bisa menyala', 'E.g. screen flickers, will not turn on'], show: v => v.jenis === 'Perbaikan' },
    { t: 'section', l: ['Lokasi aset', 'Asset location'], ic: 'loc', show: v => v.jenis === 'Perbaikan' },
    { k: 'gedung', l: ['Gedung', 'Building'], t: 'chips', opt: GEDUNG, req: true, show: v => v.jenis === 'Perbaikan' },
    { k: 'lantai', l: ['Lantai', 'Floor'], t: 'text', req: true, ph: ['Contoh: 4', 'E.g. 4'], show: v => v.jenis === 'Perbaikan' },
    { k: 'meja', l: ['Meja / ruangan', 'Desk / room'], t: 'text', req: true, ph: ['Contoh: meja 12, ruang DPAI', 'E.g. desk 12, DPAI room'], show: v => v.jenis === 'Perbaikan' },
    { k: 'ket', l: ['Keterangan', 'Notes'], t: 'long', ph: ['Misalnya untuk audit lapangan', 'E.g. for field audit'] }
  ],
  pinjam: [
    { k: 'barang', l: ['Nama barang', 'Item'], t: 'text', req: true },
    { k: 'jumlah', l: ['Jumlah', 'Quantity'], t: 'number', req: true },
    { t: 'pair', f: [{ k: 'mulai', l: ['Tanggal pinjam', 'Loan date'], t: 'date', req: true }, { k: 'kembali', l: ['Tanggal kembali', 'Return date'], t: 'date', req: true }] },
    { k: 'keperluan', l: ['Keperluan', 'Purpose'], t: 'text' },
    { k: 'ambil', l: ['Pengambilan', 'Pick-up'], t: 'chips', req: true, opt: O(['Diambil sendiri', 'I will collect it'], ['Diantar', 'Deliver it']) },
    { k: 'antar_ke', l: ['Diantar ke', 'Deliver to'], t: 'text', req: true, ph: ['Gedung, lantai, ruangan', 'Building, floor, room'], show: v => v.ambil === 'Diantar' }
  ],
  arsip: [
    { k: 'jenis', l: ['Jenis layanan', 'Service'], t: 'chips', req: true, opt: O(['Penyimpanan arsip', 'Store archive'], ['Peminjaman arsip', 'Borrow archive'], ['Pencarian dokumen', 'Find a document'], ['Pemusnahan', 'Disposal'], ['Lainnya', 'Other']) },
    { k: 'nomor_dok', l: ['Nomor dokumen', 'Document number'], t: 'text', req: true, hint: ['Cukup nomor dokumen. Jangan tulis perihal surat yang bersifat rahasia.', 'The document number is enough. Do not write confidential subjects.'] },
    { k: 'ket', l: ['Keterangan', 'Notes'], t: 'long' }
  ],
  locker: [
    { k: 'jenis', l: ['Jenis permintaan', 'Request type'], t: 'chips', cols: 3, req: true, opt: O(['Locker baru', 'New locker'], ['Ganti kunci', 'Replace key'], ['Kunci hilang', 'Lost key'], ['Locker rusak/macet', 'Broken/stuck locker'], ['Pengembalian', 'Return']) },
    { k: 'nomor', l: ['Nomor locker (opsional)', 'Locker number (optional)'], t: 'text', ph: ['Contoh: L-12', 'E.g. L-12'] },
    { k: 'ket', l: ['Keterangan', 'Notes'], t: 'long' }
  ],
  aksesdata: [
    { k: 'jenis', l: ['Jenis permintaan', 'Request type'], t: 'chips', cols: 3, req: true, opt: O(['Beri akses', 'Grant'], ['Cabut akses', 'Revoke'], ['Ubah akses', 'Change']) },
    { k: 'sistem', l: ['Folder / sistem / data', 'Folder / system / data'], t: 'text', req: true },
    { k: 'alasan', l: ['Alasan dan keperluan', 'Reason'], t: 'long', req: true },
    { k: 'masa', l: ['Masa berlaku akses', 'Access period'], t: 'text' }
  ],
  akses: [
    { k: 'jenis', l: ['Jenis akses', 'Access type'], t: 'chips', cols: 3, req: true, opt: O(['Kartu baru', 'New card'], ['Kartu hilang/rusak', 'Lost/broken card'], ['Akses gedung', 'Building access']) },
    { k: 'gedung', l: ['Gedung', 'Building'], t: 'multi', opt: GEDUNG, req: true, show: v => v.jenis === 'Akses gedung', hint: ['Boleh pilih lebih dari satu.', 'You can choose more than one.'] },
    { k: 'lantai', l: ['Lantai yang perlu diakses', 'Floors you need'], t: 'text', ph: ['Contoh: 4 dan 15', 'E.g. 4 and 15'], show: v => v.jenis === 'Akses gedung' },
    { k: 'ket', l: ['Keterangan', 'Notes'], t: 'long' }
  ],
  event: [
    { k: 'jenis', l: ['Jenis event', 'Event type'], t: 'chips', req: true, opt: O(['Event flagship', 'Flagship event'], ['Konsinyering', 'Retreat'], ['FGD dan rapat lain', 'FGD and other meetings'], ['Pengadaan barang/jasa', 'Procurement'], ['Program budaya', 'Culture program'], ['Lainnya', 'Other']) },
    { k: 'kegiatan', l: ['Nama kegiatan', 'Activity name'], t: 'text', req: true },
    { t: 'pair', f: [{ k: 'dari', l: ['Dari tanggal', 'From'], t: 'date', req: true }, { k: 'sampai', l: ['Sampai tanggal', 'Until'], t: 'date', req: true }] },
    { t: 'pair', f: [{ k: 'mulai', l: ['Jam mulai', 'Start'], t: 'time', req: true }, { k: 'selesai', l: ['Jam selesai', 'End'], t: 'time', req: true }] },
    { k: 'tempat', l: ['Tempat kegiatan', 'Venue type'], t: 'chips', req: true, opt: O(['Di kantor', 'At the office'], ['Di luar kantor', 'Off-site']) },
    { k: 'gedung', l: ['Gedung', 'Building'], t: 'chips', opt: GEDUNG, req: true, show: v => v.tempat === 'Di kantor' },
    { t: 'pair', show: v => v.tempat === 'Di kantor', f: [{ k: 'lantai', l: ['Lantai', 'Floor'], t: 'text', req: true, ph: ['Contoh: 4', 'E.g. 4'] }, { k: 'ruang', l: ['Ruangan', 'Room'], t: 'text', req: true }] },
    { k: 'lokasi', l: ['Lokasi kegiatan', 'Venue'], t: 'text', req: true, ph: ['Nama tempat dan kota', 'Venue and city'], show: v => v.tempat === 'Di luar kantor' },
    { k: 'dukungan', l: ['Dukungan dari LMSt ARK', 'Support from LMSt ARK'], t: 'multi', opt: O(['Alat vicon', 'Video call kit'], ['Peminjaman audio', 'Audio loan'], ['Proyektor/layar', 'Projector/screen'], 'Laptop', ['Dokumentasi', 'Documentation'], ['Konsumsi', 'Catering'], ['Lainnya', 'Other']), hint: ['Boleh pilih lebih dari satu.', 'You can choose more than one.'] },
    { k: 'rincian', l: ['Rincian dukungan', 'Support details'], t: 'long', ph: ['Misalnya 2 mic wireless, link Zoom untuk 30 peserta', 'E.g. 2 wireless mics, Zoom link for 30 people'] },
    { k: 'pic', l: ['PIC kegiatan', 'Activity PIC'], t: 'text', req: true, me: true },
    { k: 'ket', l: ['Keterangan', 'Notes'], t: 'long', ph: ['Misalnya jumlah peserta, susunan acara', 'E.g. participants, agenda'] }
  ],
  aplikasi: [
    { k: 'jenis', l: ['Jenis pengajuan', 'Request type'], t: 'chips', cols: 1, req: true, opt: O(['Aplikasi/Software dengan izin DPSI', 'App/Software with DPSI permission'], ['Aplikasi berbayar/Subscribe', 'Paid app/Subscription']) },
    { t: 'note', tone: 'blue', l: ['Aplikasi atau software yang diinstal di laptop kantor memerlukan <b>izin DPSI</b>. Tim LMSt ARK membantu mengajukan izinnya.', 'Apps or software installed on office laptops need <b>DPSI permission</b>. The LMSt ARK team helps request it.'], show: v => v.jenis === 'Aplikasi/Software dengan izin DPSI' },
    { t: 'note', tone: 'blue', l: ['Aplikasi berbayar menyesuaikan <b>ketersediaan anggaran</b>. Tulis paket yang dibutuhkan bila sudah tahu, misalnya Canva Pro atau Canva Teams.', 'Paid apps depend on <b>available budget</b>. Mention the plan if you know it, e.g. Canva Pro or Canva Teams.'], show: v => v.jenis === 'Aplikasi berbayar/Subscribe' },
    { k: 'aplikasi', l: ['Nama aplikasi', 'App name'], t: 'text', req: true, ph: ['Contoh: Foxit PDF Editor, Canva Pro', 'E.g. Foxit PDF Editor, Canva Pro'] },
    { k: 'durasi', l: ['Durasi langganan (opsional)', 'Subscription period (optional)'], t: 'chips', cols: 3, opt: O(['Bulanan', 'Monthly'], ['Tahunan', 'Yearly'], ['Belum tahu', 'Not sure']), show: v => v.jenis === 'Aplikasi berbayar/Subscribe' },
    { k: 'biaya', l: ['Perkiraan biaya (Rp, opsional)', 'Estimated cost (IDR, optional)'], t: 'money', hint: ['Bila tahu, misalnya harga per bulan atau per tahun dari situs resminya.', 'If known, e.g. the monthly or yearly price from the official site.'], show: v => v.jenis === 'Aplikasi berbayar/Subscribe' },
    { k: 'pic', l: ['Nama PIC', 'PIC name'], t: 'text', req: true, me: true },
    { k: 'pengguna', l: ['Kebutuhan untuk', 'Needed for'], t: 'chips', req: true, opt: O(['Diri sendiri', 'Myself'], ['Tim', 'Team']) },
    { k: 'jumlah', l: ['Jumlah pengguna (orang)', 'Number of users'], t: 'number', req: true, max: 200, ph: ['Contoh: 5', 'E.g. 5'], show: v => v.pengguna === 'Tim' },
    { k: 'anggota', l: ['Nama anggota tim', 'Team member names'], t: 'long', req: true, rows: 4, ph: ['Satu nama per baris', 'One name per line'], hint: ['Tulis semua yang akan memakai aplikasinya, satu nama per baris.', 'List everyone who will use the app, one name per line.'], show: v => v.pengguna === 'Tim' },
    { k: 'ket', l: ['Keperluan (opsional)', 'Purpose (optional)'], t: 'long', ph: ['Misalnya untuk menyunting PDF laporan audit', 'E.g. to edit audit report PDFs'], hint: ['Jangan tulis kata sandi atau data rahasia.', 'Do not write passwords or confidential data.'] }
  ],
  lainnya: [
    { k: 'judul', l: ['Judul permintaan', 'Request title'], t: 'text', req: true },
    { k: 'ket', l: ['Keterangan', 'Details'], t: 'long', req: true, hint: ['Jangan tulis NIK, nomor rekening, kata sandi, atau data rahasia.', 'Do not write ID numbers, bank accounts, passwords or confidential data.'] }
  ]
};

Object.keys(FORMS).forEach(k => { FORMS[k] = FORMS[k].filter(Boolean); });

/* ============ RENDER FORMULIR ============ */
function flatFields(kode) {
  const out = [];
  (FORMS[kode] || []).forEach(f => { if (f.t === 'pair' || f.t === 'jampair') f.f.forEach(x => out.push(Object.assign({ show: f.show }, x))); else if (f.k) out.push(f); });
  return out;
}
const visible = (f, v) => !f.show || f.show(v);
const optLabel = (f, val) => { const o = (f.opt || []).filter(x => x[0] === val)[0]; return o ? L(o[0], o[1]) : val; };

function labelEl(f, forId, lid) {
  return el(forId ? 'label' : 'span', { class: 'lbl', for: forId || null, id: lid || null }, L(f.l[0], f.l[1]), f.req ? el('span', { class: 'req' }, ' *') : null);
}
let FID = 0;
function fieldEl(f, F, rerender) {
  const v = F.vals;
  if (f.t === 'section') return el('div', { class: 'secthead' }, ic(f.ic || 'pin', 'var(--pri-l)', 'sm'), el('span', { class: 'sec' }, L(f.l[0], f.l[1])));
  if (f.t === 'note') return el('div', { class: 'note ' + (f.tone || 'blue') }, svg(f.ic || 'bulb', 22), el('span', { html: L(f.l[0], f.l[1]) }));
  if (f.t === 'clash') return F.clashBox || (F.clashBox = el('div', { 'aria-live': 'polite' }));
  if (f.t === 'kap') return F.kapBox || (F.kapBox = el('div', { 'aria-live': 'polite' }));
  if (f.t === 'denah') return el('button', { type: 'button', class: 'btn line', style: 'margin-top:-6px', onclick: () => bukaDenah(v.ruang, n => { v.ruang = n; if (F.errors) delete F.errors.ruang; rerender(); }) }, '📍 ' + (v.ruang ? L('Lihat letak ' + v.ruang + ' di denah', 'See where ' + v.ruang + ' is') : L('Lihat denah ruang rapat', 'See the room map')));
  if (f.t === 'pair') return el('div', { class: 'grid2' }, f.f.map(x => fieldEl(x, F, rerender)));
  if (f.t === 'jampair') return jamPicker(v, F.errors, F.jamSt || (F.jamSt = { open: '' }), k => { if (F.onInput) F.onInput(k); });
  const id = 'f' + (++FID);
  const hint = f.hint ? el('span', { class: 'hint' }, L(f.hint[0], f.hint[1])) : null;
  const errEl = F.errors && F.errors[f.k] ? el('span', { class: 'err' }, F.errors[f.k]) : null;
  if (f.t === 'chips' || f.t === 'multi') {
    const lid = id + 'l';
    const cur = v[f.k];
    const cols = f.cols || 2;
    const opts = typeof f.opt === 'function' ? f.opt(v) : f.opt;
    return el('div', { class: 'field' }, labelEl(f, null, lid),
      el('div', { class: 'chips' + (f.box ? ' ' + f.box : ''), role: 'group', 'aria-labelledby': lid, style: `grid-template-columns:repeat(${cols},minmax(0,1fr))` },
        opts.map(o => {
          const on = f.t === 'multi' ? (Array.isArray(cur) && cur.includes(o[0])) : cur === o[0];
          return el('button', { type: 'button', class: 'chipbtn' + (on ? ' on' : ''), 'aria-pressed': on ? 'true' : 'false', onclick: () => {
            if (f.t === 'multi') { const a = Array.isArray(v[f.k]) ? v[f.k].slice() : []; const i = a.indexOf(o[0]); if (i >= 0) a.splice(i, 1); else a.push(o[0]); v[f.k] = a; }
            else if (f.toggle && v[f.k] === o[0]) delete v[f.k];
            else v[f.k] = o[0];
            if (F.errors) delete F.errors[f.k];
            rerender();
          } }, L(o[0], o[1]), f.sub ? el('span', { class: 'chipsub' }, f.sub(o[0])) : null);
        })), hint, errEl);
  }
  const common = { id, class: 'in', name: f.k, value: v[f.k] || '', oninput: e => { v[f.k] = e.target.value; if (F.errors && F.errors[f.k]) { delete F.errors[f.k]; const er = e.target.parentNode.querySelector('.err'); if (er) er.remove(); } if (F.onInput) F.onInput(f.k); },
    placeholder: f.ph ? L(f.ph[0], f.ph[1]) : null, 'aria-required': f.req ? 'true' : null };
  let input;
  if (f.t === 'long') input = el('textarea', Object.assign({ rows: f.rows || 3 }, common));
  else if (f.t === 'number') input = el('input', Object.assign({ type: 'number', inputmode: 'numeric', min: '1', max: f.max || null }, common));
  else if (f.t === 'money') input = el('input', Object.assign({ type: 'text', inputmode: 'numeric', placeholder: '650000' }, common));
  else input = el('input', Object.assign({ type: f.t === 'date' ? 'date' : f.t === 'time' ? 'time' : 'text', autocomplete: 'off' }, common));
  if (f.t === 'date' || f.t === 'time') input.addEventListener('change', e => { v[f.k] = e.target.value; if (F.onInput) F.onInput(f.k); });
  return el('div', { class: 'field' }, labelEl(f, id), input, hint, errEl);
}

// v3.9.5: pilihan multi yang tidak ada di daftar yang sedang tampil dibuang (mis. setelah ganti jenis mutasi)
function rapikanMulti(kode, v) {
  flatFields(kode).forEach(f => {
    if (f.t !== 'multi' || !visible(f, v) || !Array.isArray(v[f.k])) return;
    const opts = (typeof f.opt === 'function' ? f.opt(v) : f.opt).map(o => o[0]);
    v[f.k] = v[f.k].filter(x => opts.includes(x));
  });
}
function validateForm(kode, v) {
  rapikanMulti(kode, v);
  const err = {};
  flatFields(kode).forEach(f => {
    if (!visible(f, v)) return;
    const val = v[f.k];
    const empty = Array.isArray(val) ? !val.length : !String(val || '').trim();
    if (f.req && empty) err[f.k] = L('Wajib diisi', 'Required');
    else if (f.t === 'number' && !empty && (!(+val > 0) || (f.max && +val > f.max))) err[f.k] = f.max ? L('Isi angka 1 sampai ' + f.max, 'Enter 1 to ' + f.max) : L('Isi angka yang benar', 'Enter a valid number');
    else if (f.t === 'money' && !empty && !/^[\d.,\s]+$/.test(val)) err[f.k] = L('Isi angka saja', 'Numbers only');
  });
  const order = [['checkin', 'checkout'], ['dari', 'sampai'], ['mulai', 'kembali'], ['pg_tgl', 'pl_tgl']];
  order.forEach(([a, b]) => { if (v[a] && v[b] && v[b] < v[a] && visible(flatFields(kode).filter(x => x.k === b)[0] || {}, v)) err[b] = L('Tanggal tidak boleh sebelum ' + v[a], 'Must not be before ' + v[a]); });
  if (kode === 'aplikasi' && v.pengguna === 'Tim' && +v.jumlah > 0 && v.anggota) { const n = String(v.anggota).split(/\n+/).map(x => x.trim()).filter(Boolean).length; if (n !== +v.jumlah) err.anggota = L('Ada ' + n + ' nama, sedangkan jumlah pengguna ' + v.jumlah + ' orang. Samakan dulu ya.', n + ' names listed but ' + v.jumlah + ' users entered.'); }
  if (kode === 'ruang' && multiHari(v) && v.tanggal && v.tanggal_selesai && v.tanggal_selesai <= v.tanggal) err.tanggal_selesai = L('Harus setelah tanggal mulai', 'Must be after the start date');
  if ((kode === 'ruang' || kode === 'event') && v.mulai && v.selesai && v.selesai <= v.mulai && /^\d\d:\d\d$/.test(v.mulai)) err.selesai = L('Jam selesai harus setelah jam mulai', 'End must be after start');
  return err;
}

function summarize(kode, v) {
  rapikanMulti(kode, v);
  const lines = [], data = {};
  flatFields(kode).forEach(f => {
    if (!visible(f, v)) return;
    const val = v[f.k];
    if (val == null || (Array.isArray(val) ? !val.length : !String(val).trim())) return;
    data[f.k] = val;
    lines.push(f.l[0] + ': ' + (Array.isArray(val) ? val.join(', ') : String(val).trim().replace(/\n+/g, '; ')));
  });
  if (kode === 'ruang' && data.lokasi) {
    const i = lines.indexOf('Gedung: ' + data.lokasi);
    if (data.lokasi === LOK41) {
      data.gedung = GEDUNG41; data.lantai = LANTAI41;
      if (i >= 0) lines.splice(i, 1, 'Gedung: ' + GEDUNG41, 'Lantai: ' + LANTAI41);
      const j = lines.indexOf('Pilih ruangan: ' + data.ruang); if (j >= 0) lines[j] = 'Nama ruangan: ' + data.ruang;
    } else if (i >= 0) lines.splice(i, 1);
  }
  return { lines, data };
}

/* ============ KOMPONEN KODE 4 ANGKA (keyboard tidak menutup) ============ */
function codeBox(len, onDone, label) {
  const boxes = Array.from({ length: len }, () => el('span'));
  const input = el('input', { type: 'password', inputmode: 'numeric', pattern: '[0-9]*', maxlength: String(len), autocomplete: 'one-time-code', 'aria-label': label });
  const wrap = el('div', { class: 'codebox' }, boxes, input);
  const paint = () => {
    const v = input.value;
    boxes.forEach((b, i) => { b.textContent = i < v.length ? '•' : ''; b.classList.toggle('cur', document.activeElement === input && i === Math.min(v.length, len - 1)); });
  };
  input.addEventListener('input', () => { input.value = input.value.replace(/\D/g, '').slice(0, len); paint(); if (input.value.length === len && onDone) onDone(input.value); });
  input.addEventListener('focus', paint); input.addEventListener('blur', paint);
  wrap.get = () => input.value; wrap.clear = () => { input.value = ''; paint(); }; wrap.focus = () => input.focus();
  return wrap;
}
function langToggle() {
  return el('div', { class: 'lang', role: 'group', 'aria-label': 'Bahasa / Language' },
    ['id', 'en'].map(l => el('button', { class: LANG === l ? 'on' : '', 'aria-pressed': LANG === l ? 'true' : 'false', onclick: () => setLang(l) }, l.toUpperCase())));
}
const INFO_STYLE = { Upacara: ['upacara', '#E8EEFC'], 'Webinar/Seminar': ['webinar', '#DCE7FA'], WFH: ['wfh', '#F0F4FF'], Libur: ['libur', '#DCE7FA'], Pengumuman: ['pengumuman', '#E4E9FB'], Penting: ['penting', '#E8EEFC'] };
const INFO_EN = { Upacara: 'Ceremony', 'Webinar/Seminar': 'Webinar/Seminar', WFH: 'WFH', Libur: 'Holiday', Pengumuman: 'Announcement', Penting: 'Important' };
const infoSt = j => INFO_STYLE[j] || INFO_STYLE.Pengumuman;
const HARI = { id: ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'], en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] };
// v3.9.0: tanggal & jam acara pada Info (terpisah dari tanggal tampil)
function infoWaktu(i, panjang) {
  const a = i.acaraMulai; if (!a || !dparse(a)) return null;
  const b = i.acaraSampai && i.acaraSampai > a ? i.acaraSampai : a;
  const hr = s => HARI[LANG][dparse(s).getDay()];
  const bl = s => (panjang ? BULAN_PANJANG : BULAN)[LANG][+s.slice(5, 7) - 1];
  const d = s => String(+s.slice(8, 10));
  let tgl;
  if (a === b) tgl = hr(a) + ', ' + d(a) + ' ' + bl(a) + (panjang ? ' ' + a.slice(0, 4) : '');
  else {
    const th = panjang ? ' ' + b.slice(0, 4) : '';
    tgl = hr(a) + '–' + hr(b) + ', ' + (a.slice(0, 7) === b.slice(0, 7) ? d(a) + '–' + d(b) + ' ' + bl(b) + th
      : d(a) + ' ' + bl(a) + (a.slice(0, 4) !== b.slice(0, 4) && panjang ? ' ' + a.slice(0, 4) : '') + ' – ' + d(b) + ' ' + bl(b) + th);
  }
  const jam = i.jamMulai ? i.jamMulai.replace(':', '.') + (i.jamSelesai ? '–' + i.jamSelesai.replace(':', '.') + ' WIB' : L(' WIB – selesai', ' WIB – until finished')) : '';
  return { tgl, jam, hari: Math.round((dparse(b) - dparse(a)) / 864e5) + 1 };
}
function infoIcs(i) {
  const b = i.acaraSampai && i.acaraSampai > i.acaraMulai ? i.acaraSampai : i.acaraMulai;
  icsEvent({ id: i.id || 'info', nama: i.judul, jenis: L(i.jenis, INFO_EN[i.jenis] || i.jenis), mulai: i.acaraMulai, sampai: b, jamMulai: i.jamMulai || '', jamSelesai: i.jamSelesai || '', link: i.link, dress: i.dress, ket: i.isi });
}
function infoWA(i) {
  return EMO[infoSt(i.jenis)[0]] + ' *' + L(i.jenis, INFO_EN[i.jenis] || i.jenis) + ': ' + i.judul + '*\n📅 ' + (infoWaktu(i, true) ? infoWaktu(i, true).tgl + (infoWaktu(i, true).jam ? '\n⏰ ' + infoWaktu(i, true).jam : '') : fmtD(i.mulai) + (i.sampai && i.sampai !== i.mulai ? ' – ' + fmtD(i.sampai, true) : '')) +
    (i.isi ? '\n\n' + i.isi : '') + (i.dress ? '\n\n👔 Dress code: ' + i.dress : '') + (i.link ? '\n🔗 ' + i.link : '') + ((i.lampiran || []).length ? '\n📄 ' + i.lampiran.map(a => a.url).join('\n📄 ') : '') + WA_FOOT;
}
function infoExtras(i, dark) {
  const w = infoWaktu(i);
  if (!i.dress && !i.link && !w) return null;
  const c = dark ? 'background:rgba(255,255,255,.18);color:#fff' : 'background:var(--pri-l);color:var(--pri-d)';
  return el('div', { class: 'row', style: 'gap:6px;flex-wrap:wrap' },
    w ? el('span', { style: c + ';font-size:12px;font-weight:800;border-radius:99px;padding:4px 10px' }, '🗓️ ' + w.tgl + (w.jam ? ' · ' + w.jam : '')) : null,
    w ? el('button', { type: 'button', onclick: () => infoIcs(i), style: c + ';border:0;cursor:pointer;font:inherit;font-size:12px;font-weight:800;border-radius:99px;padding:6px 12px' }, '📲 ' + L('Simpan ke kalender', 'Add to calendar')) : null,
    i.dress ? el('span', { style: c + ';font-size:12px;font-weight:800;border-radius:99px;padding:4px 10px' }, '👔 ' + i.dress) : null,
    i.link ? el('a', { href: i.link, target: '_blank', rel: 'noopener', style: c + ';font-size:12px;font-weight:800;border-radius:99px;padding:6px 12px;text-decoration:none' }, '🔗 ' + L('Buka link', 'Open link')) : null);
}
function infoRow(i, first) {
  const st = infoSt(i.jenis);
  return el('div', { style: 'display:flex;gap:12px;align-items:flex-start;padding:12px 0;' + (first ? '' : 'border-top:1px solid var(--line)') },
    ic(st[0], st[1], 'sm'),
    el('div', { class: 'grow stack', style: 'gap:4px' }, el('b', { style: 'font-size:14px' }, i.judul), i.isi ? el('span', { class: 'hint', style: 'font-size:12.5px' }, i.isi) : null, infoExtras(i), lampiranLinks(i.lampiran)),
    el('span', { class: 'small' }, fmtD(i.acaraMulai || i.mulai)));
}
function lampiranLinks(a, dark) {
  if (!a || !a.length) return null;
  return el('div', { class: 'stack', style: 'gap:4px;margin-top:4px' }, a.map(x => el('a', { href: x.url, target: '_blank', rel: 'noopener', 'aria-label': L('Buka lampiran ', 'Open attachment ') + x.nama, style: 'display:flex;align-items:center;gap:6px;font-size:12.5px;font-weight:800;' + (dark ? 'color:#fff;background:rgba(255,255,255,.18);' : 'color:var(--pri-d);background:var(--pri-l);') + 'border-radius:10px;padding:6px 10px;text-decoration:none;overflow:hidden' }, el('span', {}, '📄'), el('span', { style: 'white-space:nowrap;overflow:hidden;text-overflow:ellipsis' }, x.nama))));
}
function infoList(list) {
  if (!list || !list.length) return null;
  return el('div', { class: 'stack', style: 'gap:6px' }, el('span', { class: 'lbl' }, L('Info LMSt ARK', 'LMSt ARK info')),
    el('div', { class: 'card', style: 'padding:2px 14px;gap:0' }, list.map((x, i) => infoRow(x, i === 0))));
}

/* ============ UNDANGAN ============ */
function undanganScreen() {
  const inp = el('input', { id: 'inv', class: 'in', type: 'text', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false', placeholder: 'HALLOO-ARK-XXXXXX', style: 'text-transform:uppercase;letter-spacing:1px;text-align:center;font-weight:800', onkeydown: e => { if (e.key === 'Enter') btn.click(); } });
  const btn = el('button', { class: 'btn', onclick: () => busy(btn, async () => {
    const v = normUndangan(inp.value);
    if (!v) throw new Error(L('Isi kode undangan dulu', 'Enter the invitation code first'));
    UNDANGAN = v;
    try { await api({ action: 'cek_undangan' }, false); }
    catch (e) { UNDANGAN = ''; throw new Error(/undangan/i.test(e.message) ? L('Kode undangan salah', 'Wrong invitation code') : e.message); }
    try { localStorage.setItem('lmst_undangan', v); } catch (e) {}
    if (S.nama && !S.token) { location.reload(); return; } // sesi lama: lanjutkan penukaran kode → token
    go(S.nama ? 'beranda' : 'login', {}, true);
  }) }, L('Lanjut', 'Continue'));
  setTimeout(() => inp.focus(), 60);
  return shell([
    el('div', { style: 'display:flex;justify-content:flex-end' }, langToggle()),
    el('div', { class: 'stack', style: 'align-items:center;text-align:center;gap:10px;padding:6px 0 4px' },
      logoSVG(76), el('h1', { class: 'h1', style: 'font-size:28px' }, 'Halloo LMSt..'),
      el('p', { class: 'muted', style: 'margin:-2px 0 0;font-size:15px' }, L('Layanan LMSt untuk Pegawai ARK', 'LMSt services for ARK employees'))),
    el('div', { class: 'card', style: 'gap:16px' },
      el('div', { class: 'field' }, el('label', { class: 'lbl', for: 'inv' }, L('Kode undangan', 'Invitation code')), inp,
        el('span', { class: 'hint' }, L('Hanya diminta sekali saat pertama membuka aplikasi. Kode didapat dari LMSt ARK.', 'Asked only once, the first time you open the app. Get the code from LMSt ARK.'))),
      btn)
  ], null);
}

/* ============ MASUK ============ */
function loginScreen() {
  let picked = null, t;
  const sugg = el('div', { class: 'sugg', hidden: true });
  const nameIn = el('input', { id: 'nm', class: 'in', type: 'search', autocomplete: 'off', placeholder: L('Ketik namamu', 'Type your name'), oninput: () => {
    picked = null; clearTimeout(t);
    const q = nameIn.value.trim();
    if (q.length < 2) { sugg.hidden = true; return; }
    t = setTimeout(async () => {
      try {
        const r = await api({ action: 'cari', q }, false);
        if (nameIn.value.trim() !== q) return;
        sugg.replaceChildren(...r.hasil.map(h => el('button', { type: 'button', onclick: () => { picked = h; nameIn.value = h.label; sugg.hidden = true; code.focus(); } }, h.label, el('span', { class: 'small' }, h.satker))));
        sugg.hidden = !r.hasil.length;
        if (!r.hasil.length) { sugg.replaceChildren(el('div', { class: 'hint', style: 'padding:12px 14px' }, L('Nama tidak ditemukan', 'Name not found'))); sugg.hidden = false; }
      } catch (e) { toast(e.message, true); }
    }, 250);
  } });
  const code = codeBox(6, null, L('Kode akses', 'Access code'));
  const btn = el('button', { class: 'btn', onclick: () => submit() }, L('Lanjut', 'Continue'));
  const submit = () => busy(btn, async () => {
    if (!picked) throw new Error(L('Ketik namamu, lalu pilih dari daftar', 'Type your name, then pick it from the list'));
    const r = await api({ action: 'login', pid: picked.id, kode: code.get() }, false);
    if (r.perluBuat) { go('buatkode', { pid: picked.id, label: r.label, aktivasi: r.perluAktivasi }); return; }
    if (r.perluKode) { code.focus(); throw new Error(L('Isi kode aksesmu', 'Enter your access code')); }
    S.nama = r.me.nama; S.token = r.token; S.me = r.me; S.boot = r.boot;
    S.kodeLama = r.me.gantiKode ? code.get() : ''; if (!S.kodeLama) saveSess(); // kode 4 angka: tersimpan di HP setelah diganti
    go('beranda', {}, true);
  });
  // v3.9.5: Info LMSt ARK tidak ditampilkan sebelum login (rahasia)
  return shell([
    el('div', { style: 'display:flex;justify-content:flex-end' }, langToggle()),
    el('div', { class: 'stack', style: 'align-items:center;text-align:center;gap:10px;padding:6px 0 4px' },
      logoSVG(76), el('h1', { class: 'h1', style: 'font-size:28px' }, 'Halloo LMSt..'),
      el('p', { class: 'muted', style: 'margin:-2px 0 0;font-size:15px' }, L('Layanan LMSt untuk Pegawai ARK', 'LMSt services for ARK employees'))),
    el('div', { class: 'card', style: 'gap:16px' },
      el('div', { class: 'field' }, el('label', { class: 'lbl', for: 'nm' }, L('Nama pegawai', 'Employee name')), nameIn, sugg),
      el('div', { class: 'field' }, el('span', { class: 'lbl' }, L('Kode akses', 'Access code')), code,
        el('span', { class: 'hint' }, L('Kode pribadi 6 angka (kode lama 4 angka akan diminta diganti). Pertama kali? Kosongkan saja, lalu siapkan kode aktivasi dari LMSt ARK.', 'Your personal 6-digit code (old 4-digit codes will need changing). First time? Leave it empty and have your activation code from LMSt ARK ready.'))),
      btn)
  ], null);
}

// Kode 4 angka diganti sekali. Kalau baru saja masuk, kode lamanya tidak ditanya lagi.
function gantiWajibScreen() {
  const lama = S.kodeLama, k = lama ? null : codeBox(6, null, L('Kode sekarang', 'Current code')), a = codeBox(6, () => b.focus(), L('Kode baru', 'New code')), b = codeBox(6, null, L('Ulangi kode baru', 'Repeat new code'));
  const beres = (r, pesan) => { S.token = r.token; S.me = r.me; S.kodeLama = ''; saveSess(); go('beranda', {}, true); toast(pesan); };
  const btn = el('button', { class: 'btn', onclick: () => busy(btn, async () => {
    const kode = lama || k.get();
    if (kode.length < 4) { k.focus(); throw new Error(L('Isi kode aksesmu sekarang', 'Enter your current code')); }
    if (!lama && kode.length === 6 && !a.get()) return beres(await api({ action: 'login', nama: S.nama, kode }, false), L('Kodemu sudah 6 angka', 'Your code already has 6 digits'));
    if (a.get().length !== 6) throw new Error(L('Kode baru harus 6 angka', 'New code must be 6 digits'));
    if (a.get() !== b.get()) { b.clear(); throw new Error(L('Kode baru tidak sama. Ulangi lagi.', 'New codes do not match.')); }
    beres(await api({ action: 'ganti_kode', nama: S.nama, kode, baru: a.get() }, false), L('Kode akses diganti', 'Access code changed'));
  }) }, L('Simpan', 'Save'));
  return shell([
    el('div', { id: 'gantikode', class: 'stack', style: 'align-items:center;text-align:center;gap:8px;padding-top:12px' },
      ic('shield', 'var(--pri-l)', 'lg'), el('h1', { class: 'h1', style: 'font-size:24px' }, L('Perbarui kode aksesmu', 'Update your access code')),
      el('p', { class: 'muted', style: 'margin:0;font-size:14px;line-height:1.45;max-width:320px' }, L('Supaya akunmu lebih aman, semua kode akses sekarang 6 angka. Cukup diganti sekali.', 'To keep your account safer, every access code now has 6 digits. You only need to do this once.'))),
    el('div', { class: 'card', style: 'gap:14px' },
      k ? el('div', { class: 'field' }, el('span', { class: 'lbl' }, L('Kode sekarang', 'Current code')), k, el('span', { class: 'hint' }, L('Kalau kodemu ternyata sudah 6 angka, isi bagian ini saja lalu Simpan.', 'If your code already has 6 digits, fill in only this part, then Save.'))) : null,
      el('div', { class: 'field' }, el('span', { class: 'lbl' }, L('Kode baru, 6 angka', 'New code, 6 digits')), a),
      el('div', { class: 'field' }, el('span', { class: 'lbl' }, L('Ulangi kode baru', 'Repeat new code')), b), btn),
    k ? el('p', { class: 'hint', style: 'margin:0;text-align:center' }, L('Lupa kode sekarang? Minta reset ke LMSt ARK. Sambil menunggu, Halloo tetap bisa dipakai.', 'Forgot your current code? Ask LMSt ARK for a reset. You can keep using Halloo meanwhile.')) : null,
    k ? el('button', { class: 'btn ghost', onclick: () => { S.lewatKode = true; render(); } }, L('Nanti dulu', 'Later')) : null
  ], null);
}

function buatKodeScreen() {
  const akt = S.p.aktivasi ? codeBox(6, () => a.focus(), L('Kode aktivasi', 'Activation code')) : null;
  const a = codeBox(6, () => b.focus(), L('Kode baru', 'New code'));
  const b = codeBox(6, null, L('Ulangi kode', 'Repeat code'));
  const btn = el('button', { class: 'btn', onclick: () => busy(btn, async () => {
    if (a.get().length !== 6) throw new Error(L('Kode harus 6 angka', 'Code must be 6 digits'));
    if (a.get() !== b.get()) { b.clear(); throw new Error(L('Kode tidak sama. Ulangi lagi.', 'Codes do not match.')); }
    if (akt && akt.get().length !== 6) throw new Error(L('Kode aktivasi harus 6 angka', 'Activation code must be 6 digits'));
    const r = await api({ action: 'set_kode', pid: S.p.pid, kode: a.get(), aktivasi: akt ? akt.get() : '' }, false);
    S.nama = r.me.nama; S.token = r.token; S.me = r.me; S.boot = r.boot; saveSess();
    go('beranda', {}, true);
    toast(L('Kode akses tersimpan', 'Access code saved'));
  }) }, L('Simpan dan masuk', 'Save and sign in'));
  setTimeout(() => (akt || a).focus(), 60);
  return shell([
    el('div', { class: 'top' }, backBtn(() => go('login', {}, true))),
    el('div', { class: 'stack', style: 'align-items:center;text-align:center;gap:8px' },
      ic('shield', 'var(--pri-l)', 'lg'), el('h1', { class: 'h1', style: 'font-size:24px' }, L('Halo, ', 'Hi, ') + (S.p.label || '')),
      el('p', { class: 'muted', style: 'margin:0;font-size:14px;line-height:1.45;max-width:320px' }, L('Ini pertama kalinya kamu masuk. Buat kode akses pribadi 6 angka supaya namamu tidak bisa dipakai orang lain.', 'This is your first sign-in. Create a personal 6-digit access code so nobody else can use your name.'))),
    el('div', { class: 'card', style: 'gap:14px' },
      akt ? el('div', { class: 'field' }, el('span', { class: 'lbl' }, L('Kode aktivasi (6 angka dari LMSt ARK)', 'Activation code (6 digits from LMSt ARK)')), akt) : null,
      el('div', { class: 'field' }, el('span', { class: 'lbl' }, L('Kode akses baru', 'New access code')), a),
      el('div', { class: 'field' }, el('span', { class: 'lbl' }, L('Ulangi kode', 'Repeat code')), b), btn),
    el('div', { class: 'panduan blue' }, el('ul', {},
      el('li', {}, svg('eye', 17), L('Jangan bagikan kode ini ke siapa pun.', 'Never share this code.')),
      el('li', {}, svg('refresh', 17), L('Lupa kode? Minta reset ke LMSt ARK, lalu buat kode baru.', 'Forgot it? Ask LMSt ARK for a reset.')),
      el('li', {}, svg('mobile', 17), L('Di HP ini kamu tidak perlu memasukkan kode lagi.', 'This phone will remember you.'))))
  ], null);
}

/* ============ BERANDA ============ */
function satkerGrid(onPick) {
  const sats = (S.boot.satkerList || Object.keys(SATKER));
  return el('div', { class: 'grid2' }, sats.map(s => {
    const st = SATKER[s] || ['lainnya', '#EEF1F8', s, s];
    return el('button', { class: 'sat', style: s === 'Depkom ARK' ? 'grid-column:1/-1' : '', onclick: () => onPick(s) },
      ic(st[0], st[1]), el('b', {}, s), el('span', { class: 'hint' }, L(st[2], st[3])));
  }));
}
function konsulSatScreen() {
  return shell([
    el('div', { class: 'top' }, backBtn()),
    el('h1', { class: 'h1', style: 'font-size:24px' }, L('Jadwalkan konsultasi', 'Schedule a consultation') + ' 🗓️'),
    el('p', { class: 'hint', style: 'margin:-6px 0 0;font-size:13.5px' }, L('Untuk satker mana? Permintaanmu masuk ke tim LMSt ARK yang menangani satker itu.', 'For which unit? Your request goes to the LMSt ARK team for that unit.')),
    satkerGrid(s => { S.untuk = s; go('form', { kode: 'konsultasi' }); })
  ], 'buat');
}
function berandaScreen() {
  const info = (S.boot && S.boot.info) || [];
  const qr = qrRuang();
  const ciList = (S.mine || []).filter(t => { const c = ciInfo(t); return c && c.st === 'buka'; }).sort((a, b) => (baruRuang(b.data.ruang) === qr) - (baruRuang(a.data.ruang) === qr));
  const qrCi = qr && ciList.some(t => baruRuang(t.data.ruang) === qr);
  const recent = [];
  (S.mine || []).forEach(t => { if (t.kode && FORMS[t.kode] && !recent.some(x => x.kode === t.kode) && recent.length < 2) recent.push(t); });
  return shell([
    el('div', { class: 'hero', style: 'flex-direction:row;align-items:center;gap:12px' }, el('div', { class: 'stack grow', style: 'gap:4px' }, el('span', { style: 'font-size:12.5px;opacity:.9' }, greet() + ' ☀️'), el('span', { class: 'fr', style: 'font-size:24px;line-height:1.15' }, L('Halo, ', 'Hi, ') + short(S.me.nama) + ' 👋'),
      el('span', { style: 'font-size:15px;font-weight:700' }, L('Hi, kamu butuh bantuan?', 'Hi, need a hand?')), el('span', { style: 'font-size:12.5px;opacity:.9' }, '🏢 ' + L('Pilih dulu ya untuk satker mana.', 'First, pick which unit it is for.'))), ikonImg('buat', 72)),
    el('button', { class: 'card', style: 'flex-direction:row;align-items:center;gap:12px;padding:12px 14px;text-align:left;cursor:pointer;font-family:inherit;color:var(--ink)', onclick: () => qrAmbil() ? qrLayarPenuh() : go('qrgedung') }, ic('akses', 'none', 'sm'), el('div', { class: 'grow stack', style: 'gap:1px' }, el('b', { style: 'font-size:14.5px' }, L('QR Akses Gedung', 'Building access QR')), el('span', { class: 'hint', style: 'font-size:12.5px' }, qrAmbil() ? L('Ketuk untuk tampilkan di gate', 'Tap to show at the gate') : L('Simpan QR gedungmu di HP ini', 'Save your building QR on this phone'))), lic('chev')),
    ciList.map(t => { const b = el('button', { class: 'btn sm', style: 'flex:none', onclick: () => ciKirim(t, b) }, L('Check-in', 'Check in'));
      return el('div', { class: 'card', style: 'flex-direction:row;align-items:center;gap:12px;padding:14px;background:#DCE7FA;border-color:#C9D7F5' }, ikonImg('loc', 30),
        el('div', { class: 'grow stack', style: 'gap:1px' }, el('b', { style: 'font-size:15px' }, L('Waktunya check-in · ', 'Time to check in · ') + baruRuang(t.data.ruang)),
          el('span', { class: 'hint', style: 'font-size:12.5px' }, jwJam(t.data.mulai) + '–' + jwJam(t.data.selesai) + L(' · paling lambat ', ' · by ') + ciJam(t.data._batas) + L(', kalau tidak batal otomatis', ', or it is cancelled'))), b); }),
    qr && !qrCi ? el('div', { class: 'note blue', role: 'status' }, '📍', el('span', { class: 'grow' }, el('b', {}, L('Pesan ' + qrRuang() + '. ', 'Book ' + qrRuang() + '. ')), L('Pilih dulu satkernya, lalu formulir langsung terbuka dengan ruangan ini.', 'Pick the unit first, then the form opens with this room.')),
      el('button', { class: 'btn sm line', style: 'flex:none', onclick: () => { qrRuangHapus(); render(); } }, L('Batal', 'Cancel'))) : null,
    satkerGrid(s => { S.untuk = s; const r = qrRuang(); if (r) { qrRuangHapus(); go('form', { kode: 'ruang', prefill: { lokasi: LOK41, ruang: r } }); } else go('layanan'); }),
    recent.length ? el('div', { class: 'stack', style: 'gap:8px' }, el('span', { class: 'sec' }, '🔁 ' + L('Pesan lagi', 'Order again')),
      recent.map(t => el('div', { class: 'card', style: 'flex-direction:row;align-items:center;padding:12px 14px' }, ic(layIcon(t.kode), LAY_BG[t.kode]),
        el('div', { class: 'grow stack', style: 'gap:1px' }, el('b', { style: 'font-size:14px' }, layName(t.kode, t.kategori)), el('span', { class: 'hint' }, fmtD(t.waktu) + ' · ' + t.untuk)),
        el('button', { class: 'btn soft sm', onclick: () => pesanLagi(t) }, L('Pesan lagi', 'Again'))))) : null,
    el('button', { class: 'card jw-big', style: 'background:#DCE7FA;border-color:#C9D7F5', onclick: () => go('jadwal') },
      ikonImg('jadwalruang', 40),
      el('div', { class: 'grow stack', style: 'gap:1px' }, el('div', { class: 'row', style: 'gap:6px' }, el('b', { style: 'font-size:15px' }, L('Jadwal ruang rapat', 'Meeting room schedule')), el('span', { class: 'jw-tag' }, L('Baru', 'New'))),
        el('span', { class: 'hint', style: 'font-size:12.5px' }, L('Lihat ruang yang kosong dan pesan untuk kapan saja · WM1 Lt. 41', 'See free rooms and book for any time · WM1 Fl. 41'))), lic('chev')),
    el('button', { class: 'card', style: 'flex-direction:row;align-items:center;gap:12px;padding:14px;background:#E8EEFC;border-color:#C9D7F5;text-align:left;cursor:pointer;font-family:inherit;color:var(--ink)', onclick: () => go('saran') },
      ikonImg('saranbulb', 40),
      el('div', { class: 'grow stack', style: 'gap:1px' }, el('b', { style: 'font-size:15px' }, L('Saran dan masukan untuk LMSt', 'Feedback for LMSt')), el('span', { class: 'hint', style: 'font-size:12.5px' }, L('Bantu kami melayani ARK Squad lebih baik', 'Help us serve the ARK Squad better'))), lic('chev')),
    layByKode('konsultasi') ? el('button', { class: 'card', style: 'flex-direction:row;align-items:center;gap:12px;padding:14px;background:#DCE7FA;border-color:#DCE7FA;text-align:left;cursor:pointer;font-family:inherit;color:var(--ink)', onclick: () => go('konsulsat') },
      ikonImg('konsulcard', 40),
      el('div', { class: 'grow stack', style: 'gap:1px' }, el('b', { style: 'font-size:15px' }, L('Butuh diskusi dan konsultasi dengan LMSt?', 'Need to discuss with LMSt?')), el('span', { class: 'hint', style: 'font-size:12.5px' }, L('Yuk request penjadwalan: anggaran, SDM, event, pengadaan, aset dan arsip', 'Request a session: budget, HR, events, procurement, assets & archives'))), lic('chev')) : null
  ], 'buat');
}

/* ============ JADWAL RUANG RAPAT untuk semua pegawai (v3.9.6) ============
   Hanya tampil setelah masuk. Yang ditampilkan ruang, jam, satker dan (v3.9.7) nama PIC rapat; nama rapat tidak. */
const JW_BUKA = 420, JW_TUTUP = 1080;
const jwM = t => { const a = String(t || '0:0').split(':'); return (+a[0] || 0) * 60 + (+a[1] || 0); };
const jwT = m => pad(Math.floor(m / 60)) + ':' + pad(m % 60);
const jwJam = t => LANG === 'id' ? String(t || '').replace(':', '.') : String(t || '');
const JW_JAM = []; for (let m = JW_BUKA; m <= JW_TUTUP; m += 30) JW_JAM.push(jwT(m));
const jwIso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const jwAdd = (s, n) => { const d = dparse(s); d.setDate(d.getDate() + n); return jwIso(d); };
const jwSenin = s => { const d = dparse(s); return jwAdd(s, -((d.getDay() + 6) % 7)); };
const jwHari = s => { const d = dparse(s); return HARI[LANG][d.getDay()] + ', ' + fmtD(s); };
const jwNow = () => { const d = new Date(); return pad(d.getHours()) + ':' + pad(d.getMinutes()); };
const jwOn = (b, s) => s >= b.d && s <= b.d2;
const jwHariKe = (b, s) => b.d2 > b.d ? L(' · hari ', ' · day ') + (Math.round((dparse(s) - dparse(b.d)) / 864e5) + 1) + L(' dari ', ' of ') + (Math.round((dparse(b.d2) - dparse(b.d)) / 864e5) + 1) : '';
const jwPic = b => b.pic ? ' · PIC ' + b.pic : '';
const jwCi = (b, s) => b.ci === 'menunggu' && s === b.d && b.bt ? L(' · menunggu check-in s.d. ', ' · check-in by ') + jwJam(b.bt.slice(11, 16)) : '';
const jwUrut = (a, b) => a.m < b.m ? -1 : a.m > b.m ? 1 : RUANG41.indexOf(a.r) - RUANG41.indexOf(b.r);
const JWC = {};
function jwMuat(dari, sampai) {
  const k = dari + '|' + sampai, c = JWC[k];
  if (c && Date.now() - c.t < 60000) return Promise.resolve(c.list);
  return api({ action: 'jadwal_ruang', dari, sampai }).then(r => {
    const list = (r.jadwal || []).map(x => Object.assign({}, x, { ruang: baruRuang(x.ruang) })).filter(x => RUANG41.includes(x.ruang)).map(x => ({ r: x.ruang, d: x.tanggal, d2: x.tanggal_selesai && x.tanggal_selesai > x.tanggal ? x.tanggal_selesai : x.tanggal, m: x.mulai, s: x.selesai, sat: x.satker, pic: x.pic || '', ci: x.checkin || '', bt: x.batas || '' }));
    JWC[k] = { t: Date.now(), list };
    return list;
  });
}
function jwSlot(list, r, s) {
  const today = todayISO();
  if (s < today) return [];
  const mulai = s === today ? Math.max(JW_BUKA, Math.ceil(jwM(jwNow()) / 30) * 30) : JW_BUKA;
  const busy = list.filter(b => b.r === r && jwOn(b, s)).map(b => [jwM(b.m), jwM(b.s)]).sort((a, b) => a[0] - b[0]);
  const out = []; let t = mulai;
  busy.forEach(([a, z]) => { if (a - t >= 30) out.push([t, a]); t = Math.max(t, z); });
  if (JW_TUTUP - t >= 30) out.push([t, JW_TUTUP]);
  return out;
}
/* Pesan: tanya satker dulu (formulir butuh satker), lalu buka formulir ruang yang sudah terisi */
function jwPesan(prefill) {
  if (!layByKode('ruang')) { toast(L('Layanan pemesanan ruangan belum tersedia.', 'Room booking is not available yet.'), true); return; }
  openSheet(close => [
    el('div', { class: 'between' }, el('b', { style: 'font-size:18px' }, '🏢 ' + L('Untuk satker mana?', 'For which unit?')), el('button', { class: 'iconbtn', 'aria-label': L('Tutup', 'Close'), onclick: close }, '✕')),
    el('p', { class: 'hint', style: 'margin:0' }, (prefill.ruang ? prefill.ruang + (prefill.tanggal ? ' · ' + fmtD(prefill.tanggal) : '') + (prefill.mulai ? ' · ' + jwJam(prefill.mulai) + '–' + jwJam(prefill.selesai) : '') + '. ' : '') + L('Pilih satkernya, lalu formulir terbuka dan sudah terisi.', 'Pick the unit, then the form opens already filled in.')),
    satkerGrid(s => { close(); S.untuk = s; go('form', { kode: 'ruang', prefill: Object.assign({ lokasi: LOK41, lama: '1 hari' }, prefill) }); })
  ]);
}
function jwSlotPesan(r, s, a, z) { jwPesan({ ruang: r, tanggal: s, lama: '1 hari', mulai: jwT(a), selesai: jwT(Math.min(a + 60, z)) }); }
function jwDenah() { bukaDenah('', n => jwPesan({ ruang: n })); }
/* Pilih jam per 30 menit di dalam halaman (bukan roda jam iPhone). Hanya bagian ini yang digambar ulang. */
function jamPicker(o, err, st, onPick) {
  const wrap = el('div', { class: 'stack', style: 'gap:8px' });
  const paint = () => {
    const btn = (k, l) => {
      const id = 'jw' + k + (++FID);
      return el('div', { class: 'field' }, el('span', { class: 'lbl', id: id + 'l' }, L(l[0], l[1]), el('span', { class: 'req' }, ' *')),
        el('button', { type: 'button', id, class: 'jw-jbtn' + (st.open === k ? ' open' : '') + (o[k] ? '' : ' empty'), 'aria-expanded': st.open === k ? 'true' : 'false', 'aria-labelledby': id + 'l ' + id,
          onclick: () => { st.open = st.open === k ? '' : k; paint(); } }, o[k] ? jwJam(o[k]) : L('Pilih jam', 'Pick a time'), el('span', { 'aria-hidden': 'true' }, st.open === k ? '▴' : '▾')),
        err && err[k] ? el('span', { class: 'err' }, err[k]) : null);
    };
    const k = st.open;
    let panel = null;
    if (k) {
      const list = JW_JAM.filter(t => k === 'mulai' ? t < jwT(JW_TUTUP) : t > (o.mulai || jwT(JW_BUKA)));
      panel = el('div', { class: 'jw-panel', role: 'group', 'aria-label': k === 'mulai' ? L('Pilih jam mulai', 'Pick a start time') : L('Pilih jam selesai', 'Pick an end time') },
        el('span', { class: 'hint' }, k === 'mulai' ? L('Pilih jam mulai', 'Pick a start time') : L('Pilih jam selesai', 'Pick an end time') + (o.mulai ? L(' (setelah ', ' (after ') + jwJam(o.mulai) + ')' : '')),
        el('div', { class: 'jw-jgrid' }, list.map(t => el('button', { type: 'button', class: 'chipbtn' + (o[k] === t ? ' on' : ''), 'aria-pressed': o[k] === t ? 'true' : 'false',
          onclick: () => {
            o[k] = t; if (err) delete err[k];
            if (k === 'mulai') { if (o.selesai && o.selesai <= t) o.selesai = ''; st.open = o.selesai ? '' : 'selesai'; } else st.open = '';
            paint(); if (onPick) onPick(k);
          } }, jwJam(t)))));
    }
    wrap.replaceChildren(el('div', { class: 'grid2' }, btn('mulai', ['Jam mulai', 'Start']), btn('selesai', ['Jam selesai', 'End'])), panel);
  };
  paint();
  return wrap;
}
function jwGagal(e, ulang) {
  return el('div', { class: 'note peach', role: 'status' }, svg('warn', 20), el('span', { class: 'grow' }, L('Jadwal belum bisa dimuat. ', 'The schedule could not be loaded. ') + (e && e.message ? e.message : '')),
    el('button', { class: 'btn sm line', style: 'flex:none', onclick: ulang }, L('Coba lagi', 'Retry')));
}
function jwNav(label, prev, next) {
  return el('div', { class: 'between' },
    el('button', { class: 'iconbtn', 'aria-label': L('Sebelumnya', 'Previous'), disabled: prev ? null : 'disabled', style: prev ? '' : 'opacity:.35;cursor:default', onclick: prev || null }, '‹'),
    el('b', { style: 'font-size:14.5px;text-align:center' }, label),
    el('button', { class: 'iconbtn', 'aria-label': L('Berikutnya', 'Next'), onclick: next }, '›'));
}
function jadwalScreen() {
  const p = S.p, today = todayISO(), tab = p.tab || 'now';
  const set = o => go('jadwal', Object.assign({}, p, o), true);
  const simpan = () => history.replaceState({ screen: 'jadwal', p }, '');
  const day = p.day && p.day > today ? p.day : today;
  const wk = p.wk && p.wk > jwSenin(today) ? p.wk : jwSenin(today);
  const mo = p.mo && p.mo > today.slice(0, 7) ? p.mo : today.slice(0, 7);
  let dari, sampai;
  if (tab === 'week') { dari = wk; sampai = jwAdd(wk, 6); }
  else if (tab === 'month') { dari = mo + '-01'; const d = dparse(dari); sampai = jwIso(new Date(d.getFullYear(), d.getMonth() + 1, 0)); }
  else { dari = sampai = tab === 'now' ? today : day; }
  const box = el('div', { class: 'stack', style: 'gap:10px' }, loadingBox());
  let LIST = [];
  const lihatHari = s => set({ tab: 'today', day: s });
  const dayList = s => {
    const list = LIST.filter(b => jwOn(b, s)).sort(jwUrut);
    return el('div', { class: 'stack', style: 'gap:6px' },
      el('div', { class: 'between' }, el('b', { style: 'font-size:14px;color:var(--muted2)' }, jwHari(s) + (s === today ? L(' · hari ini', ' · today') : '')),
        s >= today ? el('button', { class: 'btn line sm', onclick: () => lihatHari(s) }, L('Pilih jam kosong', 'Pick a free time')) : el('span', { class: 'hint' }, L('Sudah lewat', 'Past'))),
      list.length ? list.map(b => el('div', { class: 'jw-bk' }, el('span', { class: 'jw-jam' }, jwJam(b.m) + '–' + jwJam(b.s)), el('span', { class: 'grow' }, el('b', {}, b.r), el('div', { class: 'hint' }, b.sat + jwPic(b) + jwHariKe(b, s) + jwCi(b, s)))))
        : el('div', { class: 'jw-bk' }, el('span', { class: 'hint' }, L('Semua ruang kosong', 'All rooms free'))));
  };
  const viewNow = () => {
    const now = jwNow();
    const stat = r => ({ cur: LIST.filter(b => b.r === r && jwOn(b, today) && b.m <= now && now < b.s)[0], next: LIST.filter(b => b.r === r && jwOn(b, today) && b.m > now).sort(jwUrut)[0] });
    const rooms = RUANG41.filter(r => !p.kosong || !stat(r).cur);
    return [
      el('div', { class: 'between' }, el('b', { style: 'font-size:14px' }, jwHari(today) + ' · ' + jwJam(now)),
        el('label', { class: 'jw-sw' }, el('input', { type: 'checkbox', checked: p.kosong ? 'checked' : null, onchange: e => { p.kosong = e.target.checked; simpan(); isi(); } }), L('Kosong saja', 'Free only'))),
      el('div', { class: 'note blue' }, '💡', el('span', {}, L('Mau pesan untuk nanti sore, besok atau minggu depan? Buka ', 'Booking for later, tomorrow or next week? Open '), el('button', { class: 'jw-link', onclick: () => lihatHari(today) }, L('Hari ini', 'Today')), L(', lalu geser tanggalnya atau ketuk jam yang kosong.', ', then move the date or tap a free time.'))),
      rooms.length ? rooms.map(r => {
        const { cur, next } = stat(r), sl = jwSlot(LIST, r, today)[0];
        return el('div', { class: 'jw-rm' },
          el('div', { class: 'grow stack', style: 'gap:3px' }, el('b', {}, r), el('span', { class: 'hint' }, KAP41[r] + L(' orang', ' people') + (cur ? jwPic(cur) + jwCi(cur, today) : next ? L(' · dipakai lagi ', ' · in use again ') + jwJam(next.m) : L(' · kosong sampai sore', ' · free until evening')))),
          cur ? [el('span', { class: 'jw-st busy' }, L('Dipakai ', 'In use by ') + cur.sat + L(' s.d. ', ' until ') + jwJam(cur.s)), el('button', { class: 'btn line sm', onclick: () => lihatHari(today) }, L('Jam lain', 'Other time'))]
            : [el('span', { class: 'jw-st free' }, L('Kosong', 'Free')), sl ? el('button', { class: 'btn sm', onclick: () => jwSlotPesan(r, today, sl[0], sl[1]) }, L('Pesan', 'Book')) : el('button', { class: 'btn line sm', onclick: () => lihatHari(jwAdd(today, 1)) }, L('Besok', 'Tomorrow'))]);
      }) : el('div', { class: 'empty' }, L('Semua ruang sedang dipakai.', 'All rooms are in use.'))
    ];
  };
  const pct = t => Math.max(0, Math.min(100, (jwM(t) - JW_BUKA) / (JW_TUTUP - JW_BUKA) * 100));
  const viewHari = () => {
    const s = day, list = LIST.filter(b => jwOn(b, s));
    const pilih = el('input', { type: 'date', class: 'jw-dpick', 'aria-label': L('Pilih tanggal', 'Pick a date'), value: s, min: today });
    pilih.addEventListener('change', e => { const v = e.target.value; if (v && v !== s && v >= today) lihatHari(v); });
    return [
      jwNav(jwHari(s) + (s === today ? L(' · hari ini', ' · today') : ''), s > today ? () => lihatHari(jwAdd(s, -1)) : null, () => lihatHari(jwAdd(s, 1))),
      el('div', { class: 'between' }, el('label', { class: 'hint', style: 'display:flex;align-items:center;gap:8px' }, L('Pilih tanggal lain', 'Another date'), pilih),
        s !== today ? el('button', { class: 'jw-link', onclick: () => lihatHari(today) }, L('Ke hari ini', 'Back to today')) : null),
      el('div', { class: 'note green' }, '👆', el('span', {}, L('Ketuk jam yang kosong, formulir langsung terisi ruang, tanggal dan jamnya.', 'Tap a free time and the form fills in the room, date and time.'))),
      el('span', { class: 'hint' }, list.length + L(' pemesanan · ', ' bookings · ') + RUANG41.filter(r => !list.some(b => b.r === r)).length + L(' ruang kosong seharian', ' rooms free all day')),
      RUANG41.map(r => {
        const sl = jwSlot(LIST, r, s), bk = list.filter(b => b.r === r).sort(jwUrut);
        return el('div', { class: 'jw-rm', style: 'flex-direction:column;align-items:stretch;gap:8px' },
          el('div', { class: 'between' }, el('b', {}, r), el('span', { class: 'hint' }, KAP41[r] + L(' orang', ' people'))),
          el('div', { class: 'jw-tl', role: 'img', 'aria-label': r + ': ' + (bk.map(b => L('dipakai ', 'in use ') + jwJam(b.m) + '–' + jwJam(b.s)).join(', ') || L('kosong seharian', 'free all day')) },
            bk.map(b => el('i', { style: 'left:' + pct(b.m) + '%;width:' + (pct(b.s) - pct(b.m)) + '%' })),
            s === today ? el('span', { class: 'now', style: 'left:' + pct(jwNow()) + '%' }) : null),
          bk.length ? el('span', { class: 'hint' }, bk.map(b => L('Dipakai ', 'In use ') + jwJam(b.m) + '–' + jwJam(b.s) + ' (' + b.sat + jwPic(b) + jwHariKe(b, s) + jwCi(b, s) + ')').join(' · ')) : null,
          sl.length ? el('div', { class: 'jw-slots' }, sl.map(([a, z]) => el('button', { class: 'jw-slot', 'aria-label': L('Pesan ', 'Book ') + r + ' ' + jwHari(s) + L(', kosong ', ', free ') + jwJam(jwT(a)) + L(' sampai ', ' to ') + jwJam(jwT(z)), onclick: () => jwSlotPesan(r, s, a, z) }, '＋ ' + jwJam(jwT(a)) + '–' + jwJam(jwT(z)))))
            : el('span', { class: 'hint' }, L('Tidak ada jam kosong lagi', 'No free time left')));
      })
    ];
  };
  const viewMinggu = () => {
    const a = dparse(wk), z = dparse(jwAdd(wk, 4));
    const label = a.getDate() + (a.getMonth() !== z.getMonth() ? ' ' + BULAN[LANG][a.getMonth()] : '') + '–' + z.getDate() + ' ' + BULAN[LANG][z.getMonth()] + ' ' + z.getFullYear();
    const days = [0, 1, 2, 3, 4, 5, 6].map(i => jwAdd(wk, i)).filter((s, i) => i < 5 || LIST.some(b => jwOn(b, s)));
    return [jwNav(label + (wk === jwSenin(today) ? L(' · minggu ini', ' · this week') : ''), wk > jwSenin(today) ? () => set({ wk: jwAdd(wk, -7) }) : null, () => set({ wk: jwAdd(wk, 7) })),
      days.map(dayList), el('span', { class: 'hint' }, L('Sabtu dan Minggu tampil kalau ada pemesanan.', 'Saturday and Sunday show only when booked.'))];
  };
  const viewBulan = () => {
    const first = mo + '-01', d0 = dparse(first), y = d0.getFullYear(), m = d0.getMonth();
    const nd = new Date(y, m + 1, 0).getDate(), awal = (d0.getDay() + 6) % 7;
    if (!p.sel || p.sel.slice(0, 7) !== mo) p.sel = mo === today.slice(0, 7) ? today : first;
    const cells = [];
    for (let i = 0; i < awal; i++) cells.push(el('span'));
    for (let i = 1; i <= nd; i++) {
      const s = mo + '-' + pad(i), n = LIST.filter(b => jwOn(b, s)).length, w = [0, 6].includes(dparse(s).getDay());
      cells.push(el('button', { class: (w ? 'we ' : '') + (s < today ? 'past ' : '') + (s === today ? 'today ' : '') + (s === p.sel ? 'sel' : ''), 'aria-pressed': s === p.sel ? 'true' : 'false', 'aria-label': jwHari(s) + ', ' + (n ? n + L(' pemesanan', ' bookings') : L('kosong', 'free')), onclick: () => { p.sel = s; simpan(); isi(); } },
        String(i), el('small', { style: n ? '' : 'color:transparent' }, n ? n + L(' rapat', ' mtg') : '·')));
    }
    const geser = k => { const d = new Date(y, m + k, 1); set({ mo: d.getFullYear() + '-' + pad(d.getMonth() + 1), sel: '' }); };
    return [jwNav(BULAN[LANG][m] + ' ' + y, mo > today.slice(0, 7) ? () => geser(-1) : null, () => geser(1)),
      el('div', { class: 'jw-cal' }, (LANG === 'id' ? ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']).map(x => el('span', { class: 'h' }, x)), cells),
      dayList(p.sel)];
  };
  const isi = () => box.replaceChildren(...nn(tab === 'today' ? viewHari() : tab === 'week' ? viewMinggu() : tab === 'month' ? viewBulan() : viewNow()));
  const muat = () => {
    box.replaceChildren(loadingBox());
    jwMuat(dari, sampai).then(list => { if (S.screen === 'jadwal' && S.p === p) { LIST = list; isi(); } })
      .catch(e => { if (S.screen === 'jadwal' && S.p === p) box.replaceChildren(jwGagal(e, () => { delete JWC[dari + '|' + sampai]; muat(); })); });
  };
  muat();
  const T = [['now', L('Sekarang', 'Now')], ['today', L('Hari ini', 'Today')], ['week', L('Minggu ini', 'This week')], ['month', L('Bulan ini', 'This month')]];
  return shell([
    el('div', { class: 'top' }, backBtn(), el('h1', { class: 'h1 grow', style: 'font-size:22px' }, L('Jadwal ruang rapat', 'Meeting rooms') + ' 🏢')),
    el('span', { class: 'hint', style: 'margin-top:-8px' }, L('Wisma Mulia 1, Lantai 41 · yang tampil satker dan PIC, nama rapat tidak', 'Wisma Mulia 1, Floor 41 · shows the unit and PIC, not the meeting name')),
    el('button', { class: 'btn line', onclick: jwDenah }, '📍 ' + L('Lihat denah ruang rapat', 'See the room map')),
    el('button', { class: 'card jw-big', style: 'background:var(--lav);border-color:#DCD5FB', onclick: () => go('cariruang') },
      el('span', { class: 'emo', style: 'font-size:26px' }, '✨'),
      el('div', { class: 'grow stack', style: 'gap:1px' }, el('b', { style: 'font-size:15px' }, L('Mau kami pilihkan?', 'Want us to pick?')), el('span', { class: 'hint', style: 'font-size:12.5px' }, L('Isi tanggal, jam dan jumlah peserta, kami carikan ruang yang kosong', 'Enter the dates, time and people, we find free rooms'))), lic('chev')),
    el('div', { class: 'jw-tabs', role: 'tablist' }, T.map(t => el('button', { role: 'tab', class: tab === t[0] ? 'on' : '', 'aria-selected': tab === t[0] ? 'true' : 'false', onclick: () => set({ tab: t[0], day: '', wk: '', mo: '', sel: '' }) }, t[1]))),
    box
  ], 'buat');
}
function cariRuangScreen() {
  const p = S.p, today = todayISO();
  const q = p.q || (p.q = { d: '', d2: '', mulai: '', selesai: '', n: '' });
  const err = p.err || (p.err = {}), st = p.st || (p.st = { open: '' });
  const hasil = el('div', { class: 'stack', role: 'status', 'aria-live': 'polite', style: 'gap:8px' });
  const simpan = () => history.replaceState({ screen: 'cariruang', p }, '');
  /* Kotak tanggal tidak digambar ulang saat diisi, supaya pemilih tanggal iPhone tidak tertutup. */
  const fld = (k, lb, type, opt) => {
    const id = 'q_' + k, upd = e => {
      q[k] = e.target.value; simpan(); hasil.replaceChildren();
      if (err[k]) { delete err[k]; const x = e.target.parentNode.querySelector('.err'); if (x) x.remove(); }
    };
    const inp = el('input', { id, class: 'in', type, value: q[k] || '', min: type === 'number' ? '1' : today, inputmode: type === 'number' ? 'numeric' : null, oninput: upd });
    inp.addEventListener('change', upd);
    return el('div', { class: 'field' }, el('label', { class: 'lbl', for: id }, L(lb[0], lb[1]), opt ? null : el('span', { class: 'req' }, ' *')), inp,
      opt ? el('span', { class: 'hint' }, L('Kosongkan kalau 1 hari', 'Leave empty for 1 day')) : null, err[k] ? el('span', { class: 'err' }, err[k]) : null);
  };
  const form = el('div', { class: 'card', style: 'gap:14px' });
  const gambar = () => form.replaceChildren(
    el('div', { class: 'grid2' }, fld('d', ['Tanggal mulai', 'Start date'], 'date'), fld('d2', ['Tanggal selesai', 'End date'], 'date', true)),
    jamPicker(q, err, st, () => { simpan(); hasil.replaceChildren(); }),
    fld('n', ['Jumlah peserta', 'Participants'], 'number'),
    cariBtn);
  const cariBtn = el('button', { class: 'btn', onclick: () => cari() }, '🔍 ' + L('Cari ruang kosong', 'Find free rooms'));
  const cari = () => {
    const e = {};
    ['d', 'mulai', 'selesai', 'n'].forEach(k => { if (!String(q[k] || '').trim()) e[k] = L('Wajib diisi', 'Required'); });
    if (q.d && q.d < today) e.d = L('Tanggal sudah lewat', 'Date has passed');
    if (q.d2 && q.d && q.d2 < q.d) e.d2 = L('Tidak boleh sebelum tanggal mulai', 'Must not be before the start date');
    else if (q.d2 && q.d && (dparse(q.d2) - dparse(q.d)) / 864e5 > 30) e.d2 = L('Paling lama 31 hari', 'At most 31 days');
    if (q.mulai && q.selesai && q.selesai <= q.mulai) e.selesai = L('Harus setelah jam mulai', 'Must be after the start');
    if (q.n && !(+q.n > 0)) e.n = L('Isi angka yang benar', 'Enter a valid number');
    Object.keys(err).forEach(k => delete err[k]); Object.assign(err, e);
    if (Object.keys(e).length) { st.open = ''; gambar(); hasil.replaceChildren(); return; }
    st.open = ''; gambar();
    const akhir = q.d2 && q.d2 > q.d ? q.d2 : q.d, multi = akhir !== q.d, n = +q.n;
    busy(cariBtn, async () => {
      const list = await jwMuat(q.d, akhir);
      const bentrok = r => list.filter(b => b.r === r && b.d <= akhir && b.d2 >= q.d && b.m < q.selesai && q.mulai < b.s);
      const pas = RUANG41.filter(r => KAP41[r] >= n && !bentrok(r).length).sort((a, b) => KAP41[a] - KAP41[b] || RUANG41.indexOf(a) - RUANG41.indexOf(b));
      const kecil = RUANG41.filter(r => KAP41[r] < n && !bentrok(r).length), dipakai = RUANG41.filter(r => KAP41[r] >= n && bentrok(r).length);
      const kapan = (multi ? jwHari(q.d) + L(' sampai ', ' to ') + jwHari(akhir) : jwHari(q.d)) + ', ' + jwJam(q.mulai) + '–' + jwJam(q.selesai);
      hasil.replaceChildren(...nn(
        pas.length ? [
          el('b', { style: 'font-size:15px' }, L('Ada ' + pas.length + ' ruang kosong untuk ' + n + ' orang', pas.length + ' free rooms for ' + n + ' people')),
          el('span', { class: 'hint' }, kapan + (multi ? L(' · kosong di semua hari', ' · free on every day') : '')),
          pas.map((r, i) => el('div', { class: 'jw-rm' },
            el('div', { class: 'grow stack', style: 'gap:3px' }, el('div', { class: 'row', style: 'gap:6px' }, el('b', {}, r), i === 0 ? el('span', { class: 'jw-tag' }, L('Paling pas', 'Best fit')) : null),
              el('span', { class: 'hint' }, L('Muat ', 'Seats ') + KAP41[r] + L(' orang', ' people'))),
            el('span', { class: 'jw-st free' }, L('Kosong', 'Free')),
            el('button', { class: 'btn sm', onclick: () => jwPesan({ ruang: r, lama: multi ? 'Lebih dari 1 hari' : '1 hari', tanggal: q.d, tanggal_selesai: multi ? akhir : '', mulai: q.mulai, selesai: q.selesai, peserta: String(n) }) }, L('Pesan', 'Book'))))
        ] : el('div', { class: 'note peach' }, '🙏', el('span', {}, L('Belum ada ruang yang kosong dan muat ' + n + ' orang di waktu itu. Coba geser jamnya, atau pecah rapatnya per hari.', 'No free room fits ' + n + ' people at that time. Try another time, or split the meeting by day.'))),
        dipakai.length ? el('span', { class: 'hint' }, L('Sudah dipakai di waktu itu: ', 'Already in use then: ') + dipakai.join(', ') + '.') : null,
        kecil.length ? el('span', { class: 'hint' }, L('Kosong tapi kurang muat: ', 'Free but too small: ') + kecil.map(r => r + ' (' + KAP41[r] + ')').join(', ') + '.') : null));
    });
  };
  gambar();
  return shell([
    el('div', { class: 'top' }, backBtn(), el('div', { class: 'grow stack', style: 'gap:2px' }, el('h1', { class: 'h1', style: 'font-size:21px' }, L('Mau kami pilihkan?', 'Want us to pick?') + ' ✨'),
      el('span', { class: 'hint' }, L('Isi kapan dan berapa orang, kami carikan ruang yang kosong dan muat', 'Tell us when and how many, we find rooms that are free and fit')))),
    el('button', { class: 'btn line', onclick: jwDenah }, '📍 ' + L('Lihat denah ruang rapat', 'See the room map')),
    form, hasil
  ], 'buat');
}

/* ============ CHECK-IN RUANG RAPAT (v3.9.7) ============
   Pemesanan WM1 Lt. 41 sejak v3.9.7 menyimpan _batas. Check-in mulai 30 menit sebelum rapat sampai _batas. */
const CI_AWAL = 30;
function ciNow() { const d = new Date(); return todayISO() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); }
function ciGeser(tgl, jam, n) { const d = dparse(tgl), a = String(jam || '0:0').split(':'); d.setHours(+a[0] || 0, (+a[1] || 0) + n, 0, 0); return jwIso(d) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); }
const ciJam = s => jwJam(String(s || '').slice(11, 16));
function ciInfo(t) {
  const d = (t && t.data) || {};
  if (!t || t.kode !== 'ruang' || !d._batas || ['Dibatalkan', 'Tidak bisa diproses'].includes(t.status)) return null;
  if (d._checkin) return { st: 'sudah', jam: d._checkin };
  const kini = ciNow(), buka = ciGeser(d.tanggal, d.mulai, -CI_AWAL);
  return { st: kini < buka ? 'belum' : kini <= d._batas ? 'buka' : 'lewat', buka, batas: d._batas };
}
function ciKirim(t, btn) {
  return busy(btn, async () => { await api({ action: 'checkin_ruang', no: t.no }); qrRuangHapus(); await loadMine(); toast(L('Check-in berhasil. Selamat rapat!', 'Checked in. Have a good meeting!')); render(); });
}
function ciCard(t) {
  const c = ciInfo(t);
  if (!c) return null;
  if (c.st === 'sudah') return el('div', { class: 'note green' }, '✅', el('span', {}, L('Sudah check-in ', 'Checked in ') + fmtDT(c.jam)));
  if (c.st === 'lewat') return el('div', { class: 'note red' }, '⏰', el('span', {}, L('Batas check-in pukul ', 'The check-in deadline ') + ciJam(c.batas) + L(' sudah lewat, jadi pemesanan ini dibatalkan otomatis dan ruangnya dibuka lagi.', ' has passed, so this booking is cancelled automatically and the room is freed.')));
  const b = el('button', { class: 'btn', onclick: () => ciKirim(t, b) }, '📍 ' + L('Check-in sekarang', 'Check in now'));
  return el('div', { class: 'card', style: 'background:#DCE7FA;border-color:#C9D7F5' }, el('span', { class: 'sec' }, '📍 ' + L('Check-in ruang rapat', 'Room check-in')),
    el('span', { class: 'hint' }, c.st === 'buka'
      ? L('Check-in paling lambat pukul ', 'Check in by ') + ciJam(c.batas) + L('. Kalau tidak check-in, pemesanan batal otomatis.', '. Without a check-in, the booking is cancelled automatically.')
      : L('Check-in bisa mulai ', 'Check-in opens ') + fmtDT(c.buka) + L(' sampai pukul ', ' until ') + ciJam(c.batas) + L('. Kalau tidak check-in, pemesanan batal otomatis.', '. Without a check-in, the booking is cancelled automatically.')),
    c.st === 'buka' ? b : null);
}

/* ============ SARAN & MASUKAN (pegawai) ============ */
const SARAN_JENIS = [['Saran', 'Suggestion', '💡'], ['Masukan', 'Feedback', '📝'], ['Apresiasi', 'Appreciation', '💐'], ['Keluhan', 'Complaint', '😕']];
const saranEmo = j => (SARAN_JENIS.filter(x => x[0] === j)[0] || SARAN_JENIS[0])[2];
const saranStatus = st => st === 'Ditindaklanjuti' ? pill('✅ ' + L('Ditindaklanjuti', 'Followed up'), '#DCE7FA', '#304B9B') : st === 'Dibaca' ? pill('👀 ' + L('Sudah dibaca', 'Read'), 'var(--pri-l)', 'var(--pri-d)') : pill('🆕 ' + L('Terkirim', 'Sent'), '#F0F4FF', '#304B9B');
function saranScreen() {
  const F = S.p.F || (S.p.F = { jenis: 'Saran', isi: '' });
  const hist = el('div', { class: 'stack', style: 'gap:10px' }, loadingBox());
  const showHist = list => hist.replaceChildren(...nn(list.length ? el('span', { class: 'sec' }, '🕒 ' + L('Saran yang pernah kamu kirim', 'What you have sent')) : null,
    list.map(x => el('div', { class: 'card', style: 'gap:6px;padding:14px' },
      el('div', { class: 'between' }, el('b', { style: 'font-size:14px' }, saranEmo(x.jenis) + ' ' + L(x.jenis, (SARAN_JENIS.filter(j => j[0] === x.jenis)[0] || [])[1] || x.jenis)), saranStatus(x.status)),
      el('span', { style: 'font-size:13.5px;line-height:1.45;white-space:pre-line' }, x.isi),
      el('span', { class: 'small' }, fmtD(x.waktu)),
      x.tanggapan ? el('div', { class: 'note blue', style: 'flex-direction:column;align-items:flex-start;gap:2px' }, el('b', { style: 'font-size:12.5px' }, '💬 ' + L('Tanggapan LMSt ARK', 'LMSt ARK reply') + (x.oleh ? ' · ' + short(x.oleh) : '')), el('span', { style: 'white-space:pre-line' }, x.tanggapan)) : null))));
  api({ action: 'saran_saya' }).then(r => showHist(r.saran || [])).catch(() => hist.replaceChildren());
  const ta = el('textarea', { class: 'in', id: 'saran_isi', rows: 5, placeholder: L('Ceritakan saran, masukan, atau apresiasimu untuk tim LMSt ARK…', 'Share your suggestion, feedback or appreciation for LMSt ARK…'), oninput: e => { F.isi = e.target.value; } }, F.isi);
  ta.value = F.isi;
  const jenisRow = el('div', { class: 'chips', style: 'grid-template-columns:1fr 1fr', role: 'group', 'aria-label': L('Jenis', 'Type') });
  const fillJ = () => jenisRow.replaceChildren(...SARAN_JENIS.map(j => el('button', { type: 'button', class: 'chipbtn' + (F.jenis === j[0] ? ' on' : ''), 'aria-pressed': F.jenis === j[0] ? 'true' : 'false', onclick: () => { F.jenis = j[0]; fillJ(); } }, j[2] + ' ' + L(j[0], j[1]))));
  fillJ();
  const send = el('button', { class: 'btn', onclick: async () => {
    if ((F.isi || '').trim().length < 5) { toast(L('Tulis dulu saran atau masukanmu ya', 'Please write your feedback first'), true); ta.focus(); return; }
    send.disabled = true;
    try { const r = await api({ action: 'saran_kirim', jenis: F.jenis, isi: F.isi }); F.isi = ''; ta.value = ''; showHist(r.saran || []); toast(L('Terima kasih! Saranmu sudah terkirim 💌', 'Thank you! Sent 💌')); }
    catch (e) { toast(e.message, true); } finally { send.disabled = false; }
  } }, '💌 ' + L('Kirim', 'Send'));
  return shell([
    el('div', { class: 'top' }, backBtn()),
    el('h1', { class: 'h1', style: 'font-size:24px' }, L('Saran dan masukan', 'Feedback') + ' 💌'),
    el('p', { class: 'hint', style: 'margin:-6px 0 0;font-size:13.5px' }, L('Untuk tim LMSt ARK. Semua masukan kami baca.', 'For the LMSt ARK team. We read every message.')),
    el('div', { class: 'card', style: 'gap:12px' },
      el('div', { class: 'field' }, el('span', { class: 'lbl' }, L('Jenis', 'Type')), jenisRow),
      el('div', { class: 'field' }, el('label', { class: 'lbl', for: 'saran_isi' }, L('Isi', 'Message')), ta),
      el('span', { class: 'hint' }, '👤 ' + L('Namamu (', 'Your name (') + S.me.nama + L(') ikut tercatat dan bisa dibaca seluruh tim LMSt ARK.', ') is recorded and visible to the whole LMSt ARK team.')),
      send),
    hist
  ], 'buat');
}
const LAY_ORD = ['ruang', 'hotel', 'tiket', 'jemput', 'konsumsi', 'update', 'mutasipeg', 'kebutuhan', 'aset', 'pinjam', 'arsip', 'locker', 'aksesdata', 'akses', 'aplikasi', 'event', 'lainnya'];
const layOrd = k => { const i = LAY_ORD.indexOf(k); return i < 0 ? 99 : i; };
const layIcon = k => { const l = layByKode(k); return (l && l.ikon) || k; };
function pesanLagi(t) {
  const d = Object.assign({}, t.data || {});
  flatFields(t.kode).forEach(f => { if (f.t === 'date') delete d[f.k]; });
  S.untuk = t.untuk; go('form', { kode: t.kode, prefill: d });
}

/* ============ PILIH LAYANAN ============ */
function satkerChip() { const st = SATKER[S.untuk] || ['lainnya', '#EEF1F8']; return pill(S.untuk, st[1], 'var(--pri-d)'); }
function layananScreen() {
  if (!S.untuk) return berandaScreen();
  return shell([
    el('div', { class: 'top' }, backBtn(), satkerChip()),
    el('div', { class: 'stack', style: 'gap:2px' }, el('span', { style: 'font-size:14px;font-weight:800;color:var(--muted)' }, 'Hi.. ARK Squad 👋'), el('h1', { class: 'h1', style: 'font-size:24px' }, L('perlu bantuan LMSt?', 'need help from LMSt?') + ' 🚀')),
    el('div', { class: 'grid3' }, (S.boot.layanan || []).filter(l => FORMS[l.kode] && l.kode !== 'konsultasi').slice().sort((a, b) => layOrd(a.kode) - layOrd(b.kode)).map(l => el('button', { class: 'tile', onclick: () => go('form', { kode: l.kode }) },
      ic(l.ikon, LAY_BG[l.kode], 'lg'), L(l.nama, l.namaEn))))
  ], 'buat');
}

/* ============ FORMULIR ============ */
let FORM = null;
/* ============ CHECKLIST FASILITAS (Mutasi Pegawai) ============ */
function clCard(t, canTick) {
  const cl = (t.data && Array.isArray(t.data._cl)) ? t.data._cl : [];
  if (!cl.length) return null;
  const siap = cl.filter(x => x.ok).length;
  const keluar = !!t.data.jenis && t.data.jenis !== 'Mutasi Masuk';
  const judul = keluar ? L('Pengembalian Barang', 'Items to return') : L('Fasilitas yang disiapkan', 'Facilities to prepare');
  const items = cl.map((x, i) => {
    const mark = el('span', { 'aria-hidden': 'true', style: 'font-size:18px;width:22px;text-align:center' }, x.ok ? '✅' : '⬜');
    const txt = el('span', { class: 'grow', style: x.ok ? 'color:var(--muted)' : '' }, x.t);
    if (!canTick) return el('div', { class: 'row', style: 'gap:10px;padding:6px 0' }, mark, txt);
    const b = el('button', { class: 'item', role: 'checkbox', 'aria-checked': x.ok ? 'true' : 'false', style: 'gap:10px;min-height:48px', onclick: () => doAct(b, t, 'centang', { i, value: !x.ok }) }, mark, txt);
    return b;
  });
  return el('div', { class: 'card', style: 'gap:6px' },
    el('div', { class: 'row', style: 'gap:8px' }, el('span', { class: 'sec grow' }, '🧾 ' + judul), pill(siap + '/' + cl.length + ' ' + (keluar ? L('beres', 'done') : L('siap', 'ready')), siap === cl.length ? '#DCE7FA' : '#EEF1F8', siap === cl.length ? '#304B9B' : '#56617E')),
    items);
}
function formScreen() {
  const kode = S.p.kode, lay = layByKode(kode);
  if (!lay || !FORMS[kode] || !S.untuk) return berandaScreen();
  if (!FORM || FORM.kode !== kode || FORM.untuk !== S.untuk || FORM.stamp !== S.p.stamp) {
    const vals = Object.assign({}, S.p.prefill || {});
    flatFields(kode).forEach(f => { if (f.me && !vals[f.k]) vals[f.k] = S.me.nama; });
    if (kode === 'ruang') { delete vals.cadangan; if (vals.ruang) vals.ruang = baruRuang(vals.ruang); }
    if (kode === 'ruang' && !vals.lama) vals.lama = vals.tanggal_selesai && vals.tanggal && vals.tanggal_selesai > vals.tanggal ? 'Lebih dari 1 hari' : '1 hari';
    if (kode === 'ruang' && !vals.lokasi && vals.gedung) {
      const ok41 = /^(wisma\s*mulia\s*(1|i)|wm\s*1)$/i.test(String(vals.gedung).trim()) && String(vals.lantai || '').trim() === LANTAI41 && RUANG41.includes(vals.ruang);
      vals.lokasi = ok41 ? LOK41 : 'Lainnya';
    }
    S.p.stamp = S.p.stamp || Date.now();
    FORM = { kode, untuk: S.untuk, stamp: S.p.stamp, vals, errors: {} };
  }
  const F = FORM;
  const box = el('div', { class: 'card', style: 'gap:14px' });
  const bolehTugas = kode === 'mutasipeg' && S.me && S.me.kabag;
  if (bolehTugas && !S.tim) loadTim().then(() => { if (S.screen === 'form') draw(); }).catch(() => {});
  const tugasF = () => bolehTugas && S.tim && S.tim.tim.length ? { k: '_tugas', l: ['Tugaskan langsung ke PIC (opsional)', 'Assign PICs now (optional)'], t: 'multi', cols: 2, opt: O(...S.tim.tim.map(m => m.nama)),
    hint: ['Khusus Kepala Bagian, perlu PIN. Orang pertama yang kamu pilih menjadi project leader. Kosongkan bila cukup masuk ke tim satker.', 'Head only, needs the PIN. The first person you pick leads. Leave empty to send it to the unit team.'] } : null;
  if (kode === 'ruang' && F.lok === undefined) F.lok = F.vals.lokasi || '';
  const draw = () => {
    FID = 0;
    if (kode === 'ruang') {
      const v = F.vals;
      if ((v.lokasi || '') !== F.lok) { ['ruang', 'gedung', 'lantai'].forEach(k => { delete v[k]; if (F.errors) delete F.errors[k]; }); F.lok = v.lokasi || ''; }
    }
    const tf = tugasF();
    box.replaceChildren(...FORMS[kode].filter(f => visible(f, F.vals)).map(f => fieldEl(f, F, draw)), ...(tf ? [fieldEl(tf, F, draw)] : []));
    if (kode === 'ruang') { checkClash(); cekKap(); }
  };
  const cekKap = () => {
    if (!F.kapBox) return;
    const v = F.vals, kap = is41(v) ? KAP41[v.ruang] : 0, n = +v.peserta || 0;
    F.kapBox.replaceChildren(kap && n > kap ? el('div', { class: 'note peach', role: 'status' }, svg('warn', 20), el('span', {}, L('Peserta ' + n + ' orang, kapasitas ' + v.ruang + ' ' + kap + ' orang. Coba pilih ruangan yang lebih besar.', n + ' people, but ' + v.ruang + ' seats ' + kap + '. Try a bigger room.'))) : '');
  };
  let ct;
  const checkClash = () => {
    if (!F.clashBox) return;
    const v0 = F.vals;
    const v = is41(v0) ? Object.assign({}, v0, { gedung: GEDUNG41, lantai: LANTAI41 }) : v0;
    const t2 = multiHari(v0) ? v0.tanggal_selesai : '';
    if (!(v.lokasi && v.gedung && v.ruang && v.tanggal && v.mulai && v.selesai) || (multiHari(v0) && !(t2 > v.tanggal))) { F.clashBox.replaceChildren(); return; }
    const kapan = t2 ? fmtD(v.tanggal) + L(' sampai ', ' to ') + fmtD(t2) : fmtD(v.tanggal);
    clearTimeout(ct);
    ct = setTimeout(async () => {
      try {
        const tanya = ru => api({ action: 'cek_ruang', gedung: v.gedung, lantai: v.lantai, ruang: ru, tanggal: v.tanggal, tanggal_selesai: t2, mulai: v.mulai, selesai: v.selesai });
        const lama = is41(v0) ? lamaRuang(v.ruang) : '';
        const hasil = await Promise.all([tanya(v.ruang)].concat(lama ? [tanya(lama)] : []));
        const r = { bentrok: [].concat(...hasil.map(h => h.bentrok || [])).filter((b, i, a) => a.findIndex(c => c.no === b.no) === i) };
        const tglB = b => t2 || (b.tanggal_selesai && b.tanggal_selesai !== b.tanggal) ? (b.tanggal_selesai && b.tanggal_selesai !== b.tanggal ? fmtD(b.tanggal) + '–' + fmtD(b.tanggal_selesai) : fmtD(b.tanggal || v.tanggal)) + ' ' : '';
        F.clashBox.replaceChildren(r.bentrok.length
          ? el('div', { class: 'note red', role: 'status' }, svg('warn', 20), el('span', {}, el('b', {}, L('Bentrok: ', 'Clash: ')), r.bentrok.map(b => L('sudah dipesan ', 'already booked by ') + b.untuk + ' ' + tglB(b) + b.mulai + '–' + b.selesai).join('; ') + '. ' + L('Pilih jam atau ruangan lain.', 'Choose another time or room.')))
          : el('div', { class: 'note green', role: 'status' }, svg('check', 20), el('span', {}, v.ruang + L(' kosong pada ', ' is free on ') + kapan + ', ' + v.mulai + '–' + v.selesai + '.')));
      } catch (e) { F.clashBox.replaceChildren(); }
    }, 500);
  };
  F.onInput = (k) => { if (kode === 'ruang' && ['gedung', 'lantai', 'ruang', 'tanggal', 'tanggal_selesai', 'mulai', 'selesai'].includes(k)) checkClash(); if (kode === 'ruang' && k === 'peserta') cekKap(); };
  draw();
  const panduanLines = lineList(L(lay.panduan, lay.panduanEn || lay.panduan));
  if (kode === 'update' && S.boot.kontakUpdate) panduanLines.push(L('Contact person: ', 'Contact person: ') + S.boot.kontakUpdate + '.');
  const khusus = lay.timKhusus || [];
  const team = khusus.length ? khusus : (lay.manual || ['LMSt ARK', 'Depkom ARK'].includes(S.untuk)) ? [] : ((S.boot.routing || {})[S.untuk] || []);
  const sub = khusus.length ? L('Ditangani ', 'Handled by ') + khusus.map(short).join(L(' dan ', ' and ')) : team.length ? L('Diteruskan ke tim ', 'Goes to team ') + S.untuk + ': ' + team.map(short).join(', ') : L('Ditugaskan oleh Kepala Bagian LMSt ARK', 'Assigned by the LMSt ARK head');
  const btn = el('button', { class: 'btn', onclick: () => send() }, L('Kirim permintaan', 'Send request'));
  const send = () => {
    F.errors = validateForm(kode, F.vals);
    if (Object.keys(F.errors).length) { draw(); const e = box.querySelector('.err'); if (e) e.scrollIntoView({ behavior: 'smooth', block: 'center' }); toast(L('Ada isian yang belum lengkap', 'Some fields need attention'), true); return; }
    const viaLink = kode === 'update' && F.vals.cara === 'Unggah lewat formulir Microsoft';
    let w = null;
    if (viaLink) {
      let link = String(S.boot.linkUpdate || '').trim();
      if (!link) { toast(L('Link formulir Microsoft belum diatur LMSt ARK. Pilih cara serahkan langsung.', 'The Microsoft form link is not set yet.'), true); return; }
      if (!/^https?:\/\//.test(link)) link = 'https://' + link;
      w = window.open(link, '_blank', 'noopener');
    }
    const s = summarize(kode, F.vals);
    const pics = bolehTugas && Array.isArray(F.vals._tugas) ? F.vals._tugas.slice(0, 6) : [];
    const kirim = () => busy(btn, async () => {
      const body = { action: 'submit', layanan: kode, untuk: S.untuk, data: s.data, ringkas: s.lines, via: viaLink ? 'link' : '' };
      if (pics.length) { body.pics = pics; body.pinKabag = S.pinKabag; }
      const r = await api(body);
      FORM = null; S.mine = null; if (pics.length) S.tim = null;
      go('sukses', { no: r.no, target: r.target, tim: r.tim, pic: r.pic || [], kode, viaLink, untuk: S.untuk, lines: s.lines, checkin: r.checkin || '' }, true);
    }).then(() => { if (w && S.screen !== 'sukses') toast(L('Tiket belum terbuat, coba kirim lagi.', 'Ticket not created, try again.'), true); });
    if (pics.length) withKabag(kirim); else kirim();
  };
  return shell([
    el('div', { class: 'top' }, backBtn(), satkerChip()),
    el('div', { class: 'row', style: 'gap:12px' }, ic(lay.ikon, LAY_BG[kode], 'lg'),
      el('div', { class: 'stack', style: 'gap:2px' }, el('h1', { class: 'h1', style: 'font-size:23px' }, L(lay.nama, lay.namaEn)), el('span', { class: 'hint', style: 'font-size:13px' }, sub))),
    panduanLines.length ? el('div', { class: 'panduan' + (kode === 'update' ? ' blue' : '') }, el('b', {}, '💡 ' + L('Sebelum mengisi', 'Before you start')),
      el('ul', {}, panduanLines.map((p, i) => el('li', {}, svg(['clock', 'pin', 'info', 'phone'][i % 4], 17), p)))) : null,
    box, btn
  ], 'buat');
}

function suksesScreen() {
  const p = S.p;
  return shell([
    el('div', { class: 'stack', style: 'align-items:center;text-align:center;gap:10px;padding:18px 0 4px' },
      ic('check', 'var(--mint)', 'lg'), el('h1', { class: 'h1' }, L('Permintaan terkirim', 'Request sent') + ' 🎉'),
      el('p', { class: 'muted', style: 'margin:0' }, L('Simpan nomor tiket ini untuk memantau prosesnya.', 'Keep this ticket number to track it.')),
      el('div', { class: 'fr', style: 'background:#fff;border:1px solid var(--line);border-radius:16px;padding:10px 20px;font-size:22px;color:var(--pri-d)' }, p.no)),
    el('div', { class: 'card', style: 'gap:0' },
      kv(L('Layanan', 'Service'), layName(p.kode)), kv(L('Untuk satker', 'For unit'), p.untuk),
      kv(L('Ditangani', 'Handled by'), p.pic && p.pic.length ? 'PIC ' + p.pic.map(short).join(', ') : p.tim && p.tim.length ? L('Tim ', 'Team ') + p.tim.map(short).join(', ') : L('Kepala Bagian menentukan PIC', 'The head assigns a PIC')),
      kv(L('Target selesai', 'Target'), fmtD(p.target, true))),
    p.checkin ? el('div', { class: 'note blue', role: 'note' }, '📍', el('span', {}, el('b', {}, L('Jangan lupa check-in. ', 'Remember to check in. ')),
      L('Buka Halloo atau pindai QR di pintu ruang, mulai 30 menit sebelum rapat sampai ', 'Open Halloo or scan the QR on the room door, from 30 minutes before the meeting until ') + fmtDT(p.checkin) + L('. Kalau tidak check-in, pemesanan batal otomatis.', '. Without a check-in, the booking is cancelled automatically.'))) : null,
    p.viaLink ? el('button', { class: 'btn ghost', onclick: () => { let l = String(S.boot.linkUpdate || ''); if (!/^https?:\/\//.test(l)) l = 'https://' + l; window.open(l, '_blank', 'noopener'); } }, L('Buka formulir Microsoft', 'Open Microsoft form')) : null,
    el('button', { class: 'btn wa', onclick: () => waOpen(waTicketNew(p)) }, lic('wa'), L('Bagikan ke WhatsApp', 'Share to WhatsApp')),
    el('button', { class: 'btn', onclick: () => openMine() }, L('Lihat Permintaanku', 'See my requests')),
    el('button', { class: 'btn line', onclick: () => go('beranda', {}, true) }, L('Buat permintaan lain', 'New request'))
  ], 'buat');
}
function kv(k, v) { return el('div', { class: 'kv' }, el('span', { class: 'k' }, k), el('span', { class: 'v' }, v)); }
function waDetail(lines) {
  return lines.map(l => { const i = l.indexOf(': '); if (i < 0) return '• ' + l; const v = l.slice(i + 2); return '• ' + l.slice(0, i) + ': ' + (/^\d{4}-\d{2}-\d{2}$/.test(v) ? fmtD(v, true) : v); });
}
function waHead(no, kode, kat, untuk) { return ['🎫 *Halloo LMSt · ' + no + '*', (LAY_EMO[kode] || '📌') + ' *' + (kat || layName(kode)) + '* · untuk ' + untuk]; }
function waTicketNew(p) {
  return [...waHead(p.no, p.kode, layName(p.kode), p.untuk), '👤 Pemohon: ' + S.me.nama, '🔖 Status: 🆕 Baru', '', '📝 *Rincian*', ...waDetail(p.lines || []), '', '⏰ Target: ' + fmtD(p.target, true), '📲 Pantau di aplikasi Halloo LMSt'].join('\n');
}
function waTicket(t, team) {
  const st = STATUS[t.status] || STATUS['Baru'];
  const out = [...waHead(t.no, t.kode, t.kategori, t.untuk), '👤 Pemohon: ' + t.nama, '🔖 Status: ' + st[3] + ' ' + t.status + (t.pic ? ' · PIC ' + t.pic.split(',').map(x => x.trim()).map(x => x === t.leader && t.pic.indexOf(',') > 0 ? x + ' (leader)' : x).join(', ') : '')];
  if (team && t.target) out.push('⏰ Target: ' + fmtD(t.target, true) + (isLate(t) ? ' (lewat target)' : ''));
  out.push('', '📝 *Rincian*', ...waDetail(lineList(t.detail)));
  if (t.alasan) out.push('', '🚫 Alasan: ' + t.alasan);
  if (t.catatan) out.push('💬 Catatan tim: ' + t.catatan);
  out.push('', '📲 Pantau di aplikasi Halloo LMSt');
  return out.join('\n');
}
function waList(list, title) {
  const out = ['🗂️ *' + title + '*', '📅 ' + fmtD(todayISO(), true) + ' · ' + list.length + ' tiket', ''];
  list.slice(0, 60).forEach((t, i) => { const st = STATUS[t.status] || STATUS['Baru']; out.push((i + 1) + '. ' + (LAY_EMO[t.kode] || '📌') + ' ' + t.no + ' · ' + (t.kategori || layName(t.kode)) + ' · ' + t.untuk + ' · ' + st[3] + ' ' + t.status + (t.pic ? ' · 🙋 ' + t.pic.split(',').map(short).join(', ') : '')); });
  if (list.length > 60) out.push('… +' + (list.length - 60));
  return out.join('\n');
}

function fotoPicker(m) {
  let ada = false; try { ada = !!localStorage.getItem('lmst_foto'); } catch (e) {}
  const inp = el('input', { type: 'file', accept: 'image/*', style: 'display:none', onchange: e => {
    const f = e.target.files && e.target.files[0]; if (!f) return;
    const img = new Image(); const url = URL.createObjectURL(f);
    img.onload = () => {
      const n = 240, c = document.createElement('canvas'); c.width = c.height = n;
      const k = Math.min(img.width, img.height), sx = (img.width - k) / 2, sy = (img.height - k) / 2;
      c.getContext('2d').drawImage(img, sx, sy, k, k, 0, 0, n, n); URL.revokeObjectURL(url);
      try { localStorage.setItem('lmst_foto', c.toDataURL('image/jpeg', 0.85)); render(); toast(L('Foto tersimpan 📸', 'Photo saved 📸')); } catch (err) { toast(L('Foto terlalu besar', 'Photo too large')); }
    };
    img.onerror = () => toast(L('Foto tidak bisa dibaca', 'Cannot read photo'));
    img.src = url;
  } });
  return el('div', { class: 'stack', style: 'align-items:center;gap:4px' },
    el('button', { type: 'button', 'aria-label': L('Ganti foto', 'Change photo'), style: 'border:0;background:none;padding:0;position:relative;cursor:pointer', onclick: () => inp.click() },
      avatar(m.nama, 3, 60), el('span', { style: 'position:absolute;right:-4px;bottom:-2px;width:26px;height:26px;border-radius:99px;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.15);display:flex;align-items:center;justify-content:center;font-size:14px' }, '📷'), inp),
    ada ? el('button', { type: 'button', class: 'small', style: 'border:0;background:none;color:var(--muted);text-decoration:underline;padding:0;cursor:pointer', onclick: () => { try { localStorage.removeItem('lmst_foto'); } catch (e) {} render(); } }, L('Hapus foto', 'Remove')) : null);
}

/* ============ PERMINTAANKU ============ */
async function loadMine() { const r = await api({ action: 'mine' }); S.mine = r.tiket; if (r.info && S.boot) S.boot.info = r.info; return r; }
function openMine() { go('mine'); }
function mineScreen() {
  if (S.screenPrev !== 'mine' && S.screenPrev !== 'mdetail') S.baruNos = null;
  const box = el('div', { class: 'list' });
  const f = S.p.f || 'aktif';
  const fill = () => {
    const all = S.mine || [];
    const own = all.filter(t => !isShared(t)), shared = all.filter(isShared);
    const list = f === 'bagi' ? shared : own.filter(t => f === 'semua' ? true : f === 'aktif' ? FINAL.indexOf(t.status) < 0 : FINAL.indexOf(t.status) >= 0);
    tabBox.replaceChildren(...tabs.map(([k, tx]) => el('button', { class: 'tab' + (f === k ? ' on' : ''), 'aria-pressed': f === k ? 'true' : 'false', onclick: () => go('mine', { f: k }, true) }, tx + (k === 'bagi' && shared.length ? ' (' + shared.length + ')' : ''))));
    if (!S.baruNos) { S.baruNos = mineChanged().map(t => t.no); markSeen(); const b = document.querySelector('body > nav.nav .badge-mine, body > nav.nav button:nth-child(3) .badge'); if (b) b.remove(); }
    const baru = all.filter(t => S.baruNos.includes(t.no));
    const tag = t => S.baruNos.includes(t.no) ? pill('🔔 ' + L('Ada kabar baru', 'New update'), '#E8EEFC', '#304B9B') : komTag(t);
    const sharedTag = t => isShared(t) ? pill('👥 ' + L('dari ', 'from ') + short(t.nama), '#E4E9FB', '#304B9B') : null;
    const tag2 = t => tag(t) || sharedTag(t);
    box.replaceChildren(...nn(
      baru.length ? el('div', { class: 'note', style: 'background:#E8EEFC;color:#304B9B;font-weight:700' }, '🔔 ' + baru.length + L(' permintaan ada kabar baru', ' requests have updates')) : null,
      baru.length && f !== 'semua' ? baru.filter(t => !list.includes(t)).map(t => ticketItem(t, () => go('mdetail', { no: t.no }), tag2(t))) : null,
      list.length ? list.map(t => ticketItem(t, () => go('mdetail', { no: t.no }), tag2(t))) : (baru.length ? null : [el('div', { class: 'empty' }, ic('mine', 'var(--pri-l)', 'lg'), L('Belum ada permintaan di sini.', 'Nothing here yet.'))])));
    shareBtn.onclick = () => waOpen(waList(list, L('Permintaanku · Halloo LMSt', 'My requests · Halloo LMSt')));
  };
  const shareBtn = el('button', { class: 'btn wa sm' }, lic('wa', 18), L('Bagikan', 'Share'));
  const tabs = [['aktif', L('Aktif', 'Active')], ['selesai', L('Selesai', 'Closed')], ['semua', L('Semua', 'All')], ['bagi', '👥 ' + L('Dibagikan ke saya', 'Shared with me')]];
  const tabBox = el('div', { class: 'tabs', role: 'group' }, tabs.map(([k, t]) => el('button', { class: 'tab' + (f === k ? ' on' : ''), 'aria-pressed': f === k ? 'true' : 'false', onclick: () => go('mine', { f: k }, true) }, t)));
  if (S.mine) fill(); else box.append(el('div', { class: 'empty' }, el('span', { class: 'spin', style: 'border-color:#B9CFF0;border-top-color:#5678D5' })));
  loadMine().then(() => { if (S.screen === 'mine') fill(); }).catch(e => toast(e.message, true));
  return shell([
    el('div', { class: 'between' }, el('h1', { class: 'h1' }, L('Permintaanku', 'My requests') + ' 📋'), shareBtn),
    tabBox,
    box
  ], 'mine');
}
function ticketItem(t, onclick, extra) {
  const first = lineList(t.detail).slice(0, 1).join('');
  return el('button', { class: 'item', onclick },
    ic(layIcon(t.kode) || 'lainnya', LAY_BG[t.kode] || '#EEF1F8'),
    el('div', { class: 'grow stack', style: 'gap:4px' },
      el('div', { class: 'between' }, el('span', { class: 'small' }, t.no), statusPill(t.status)),
      el('b', { style: 'font-size:14.5px' }, (t.kategori ? layName(t.kode, t.kategori) : '') + ' · ' + t.untuk),
      first ? el('span', { class: 'hint', style: 'white-space:nowrap;overflow:hidden;text-overflow:ellipsis' }, first) : null,
      el('span', { class: 'small' }, (t.pic ? '🙋 ' + t.pic.split(',').map(short).join(', ') + ' · ' : '') + fmtD(t.waktu)),
      extra ? (extra.tagName === 'SPAN' && !extra.getAttribute('role') ? (extra.style.alignSelf = 'flex-start', extra) : extra) : null));
}

function mdetailScreen() {
  const t = (S.mine || []).filter(x => x.no === S.p.no)[0];
  if (!t) { setTimeout(() => go('mine', {}, true), 0); return shell([], 'mine'); }
  const open = t.status === 'Baru';
  const rows = lineList(t.detail).map(l => { const i = l.indexOf(': '); return i > 0 ? kv(l.slice(0, i), kvVal(l.slice(i + 2))) : kv('', l); });
  let rateBox = null;
  if (t.status === 'Selesai') {
    if (t.rating) rateBox = el('div', { class: 'card' }, el('span', { class: 'sec' }, L('Rating darimu', 'Your rating')),
      el('div', { class: 'row', style: 'gap:2px' }, Array.from({ length: t.rating }, () => svg('star', 22))), t.komentar ? el('span', { class: 'hint' }, '“' + t.komentar + '”') : null);
    else {
      let val = 5; const kom = el('textarea', { class: 'in', rows: 2, id: 'kom', placeholder: L('Apa yang bisa lebih baik? (opsional)', 'Anything we can improve? (optional)') });
      const stars = el('div', { class: 'stars', role: 'group', 'aria-label': 'Rating' });
      const drawS = () => stars.replaceChildren(...[[3, L('Cukup', 'Okay')], [4, L('Baik', 'Good')], [5, L('Sangat baik', 'Great')]].map(([n, lb]) => el('button', { class: val === n ? 'on' : '', 'aria-pressed': val === n ? 'true' : 'false', 'aria-label': n + ' ' + L('bintang', 'stars'), onclick: () => { val = n; drawS(); } }, el('span', { class: 'row', style: 'gap:0' }, Array.from({ length: n }, () => svg('star'))), lb)));
      drawS();
      const b = el('button', { class: 'btn', onclick: () => busy(b, async () => { await api({ action: 'rate', no: t.no, rating: val, komentar: kom.value }); await loadMine(); toast(L('Terima kasih atas ratingnya!', 'Thanks for rating!')); render(); }) }, L('Kirim rating', 'Send rating'));
      rateBox = el('div', { class: 'card' }, el('span', { class: 'sec' }, '⭐ ' + L('Bagaimana layanan LMSt ARK?', 'How was LMSt ARK service?')), stars, el('div', { class: 'field' }, el('label', { class: 'lbl', for: 'kom' }, L('Komentar', 'Comment')), kom), b);
    }
  }
  return shell([
    el('div', { class: 'top' }, backBtn(), el('span', { class: 'small grow' }, t.no),
      el('button', { class: 'iconbtn', 'aria-label': L('Bagikan ke WhatsApp', 'Share to WhatsApp'), style: 'background:#25A35A;border-color:#25A35A', onclick: () => waOpen(waTicket(t)) }, lic('wa', 24))),
    el('div', { class: 'card' },
      el('div', { class: 'row', style: 'gap:12px' }, ic(layIcon(t.kode), LAY_BG[t.kode], 'lg'),
        el('div', { class: 'grow stack', style: 'gap:2px' }, el('span', { class: 'fr', style: 'font-size:18px' }, layName(t.kode, t.kategori)), el('span', { class: 'hint' }, L('Untuk ', 'For ') + t.untuk + ' · ' + fmtDT(t.waktu)))),
      el('div', { class: 'row', style: 'flex-wrap:wrap;gap:6px' }, statusPill(t.status), t.pic ? pill('🙋 PIC: ' + t.pic.split(',').map(short).join(', '), 'var(--pri-l)', 'var(--pri-d)') : pill(t.tim ? '👥 ' + L('Menunggu tim ', 'Waiting for team ') + t.untuk : L('Menunggu PIC', 'Waiting for PIC'), '#EEF1F8', '#56617E')),
      t.alasan ? el('div', { class: 'note red' }, svg('ban', 20), el('span', {}, t.alasan)) : null,
      t.catatan ? el('div', { class: 'note blue' }, svg('mail', 20), el('span', {}, t.catatan)) : null),
    isShared(t) ? el('div', { class: 'note blue' }, '👥', el('span', {}, L('Dibagikan oleh ', 'Shared by ') + t.nama + L('. Kamu bisa memantau dan ikut chat.', '. You can follow and chat.'))) : null,
    ciCard(t),
    komCard(t, false),
    rekanCard(t),
    clCard(t, false),
    isShared(t) ? null : rateBox,
    el('div', { class: 'card', style: 'gap:0' }, el('span', { class: 'sec', style: 'margin-bottom:6px' }, '📝 ' + L('Isian', 'Details')), rows),
    el('div', { class: 'card' }, el('span', { class: 'sec' }, '🕒 ' + L('Riwayat', 'History')), el('div', { class: 'tl' }, t.riwayat.slice().reverse().map(h => el('div', { class: 'ev' }, el('span', { class: 'dot' }), el('div', { class: 'stack', style: 'gap:1px' }, el('b', {}, h.aksi), el('span', { class: 'small' }, h.oleh + ' · ' + fmtDT(h.t))))))),
    t.kode && FORMS[t.kode] && !isShared(t) ? el('button', { class: 'btn ghost', onclick: () => pesanLagi(t) }, svg('refresh', 20), L('Pesan lagi dengan isian yang sama', 'Order again with the same details')) : null,
    el('button', { class: 'btn wa', onclick: () => waOpen(waTicket(t)) }, lic('wa'), L('Bagikan ke WhatsApp', 'Share to WhatsApp')),
    open && !isShared(t) ? el('button', { class: 'btn rose', onclick: () => cancelSheet(t) }, L('Batalkan permintaan', 'Cancel request')) : null
  ], 'mine');
}
function cancelSheet(t) {
  openSheet(close => {
    const a = el('textarea', { class: 'in', rows: 3, id: 'alasan', placeholder: L('Opsional', 'Optional') });
    const b = el('button', { class: 'btn rose', onclick: () => busy(b, async () => { await api({ action: 'cancel', no: t.no, alasan: a.value }); close(); await loadMine(); toast(L('Permintaan dibatalkan', 'Request cancelled')); render(); }) }, L('Ya, batalkan', 'Yes, cancel'));
    return [el('h2', { class: 'h2' }, L('Batalkan permintaan ini?', 'Cancel this request?')), el('div', { class: 'field' }, el('label', { class: 'lbl', for: 'alasan' }, L('Alasan', 'Reason')), a), b, el('button', { class: 'btn line', onclick: close }, L('Tidak jadi', 'Keep it'))];
  });
}

/* ============ TENTANG ARK ============ */
const LV_COL = { L6: '#24457F', L5: '#5678D5', L4: '#6A93D6', L3: '#8FB0E3', L2: '#B9CFF0', L1: '#DCE7F8' };
// v3.9.13: gradasi halus dalam satu warna untuk tiap potongan bar komposisi
function lvTerang(h) { const n = parseInt(h.slice(1), 16), m = c => Math.round(c + (255 - c) * 0.22); return 'rgb(' + m(n >> 16) + ',' + m((n >> 8) & 255) + ',' + m(n & 255) + ')'; }
const ORG_NAME = { DPAI: ['Departemen Pengawasan Audit Internal', 'Internal Audit Department'], DRPK: ['Departemen Manajemen Risiko dan Pengendalian Kualitas', 'Risk Management & Quality Assurance Dept.'], DPIK: ['Departemen Penegakan Integritas dan Audit Khusus', 'Integrity Enforcement & Special Audit Dept.'], 'LMSt ARK': ['Layanan Manajemen Strategis ARK', 'Strategic Management Services ARK'] };
function strukturScreen() {
  const org = (S.boot && S.boot.org) || [];
  const three = org.filter(o => ['DPAI', 'DRPK', 'DPIK'].includes(o.satker));
  const total = three.reduce((a, o) => a + o.jumlah, 0);
  const comp = ['L6', 'L5', 'L4', 'L3', 'L2', 'L1'].map(l => [l, three.reduce((a, o) => a + (o.level[l] || 0), 0)]);
  const sel = S.p.s || 'DPAI';
  const o = org.filter(x => x.satker === sel)[0];
  const mx = o ? Math.max(1, ...Object.values(o.level)) : 1;
  const line = 'position:absolute;background:#C9D8EE';
  return shell([
    el('div', { class: 'top' }, backBtn()),
    el('h1', { class: 'h1' }, L('Struktur ARK', 'ARK structure') + ' 🏛️'),
    el('div', { class: 'card', style: 'gap:14px' },
      el('div', { class: 'between' }, el('span', { class: 'fr row', style: 'font-size:17px;gap:8px' }, ikonImg('arkc', 26), L('Struktur Deputi Komisioner ARK', 'ARK Deputy Commissioner structure')), el('span', { class: 'small' }, L('data pegawai terkini', 'current data'))),
      el('div', { style: 'display:flex;justify-content:center' }, el('div', { style: 'background:linear-gradient(135deg,#91ACF0 0%,#5678D5 50%,#304B9B 100%);color:#fff;border-radius:16px;padding:10px 22px;text-align:center;display:flex;flex-direction:column' }, el('span', { class: 'fr', style: 'font-size:18px' }, 'Depkom ARK'), el('span', { style: 'font-size:12.5px;color:#DCE7FA' }, total + L(' pegawai', ' employees')))),
      el('div', { 'aria-hidden': 'true', style: 'position:relative;height:18px;margin:-12px 0' }, el('span', { style: line + ';left:50%;top:0;width:2px;height:9px' }), el('span', { style: line + ';left:16.6%;right:16.6%;top:9px;height:2px' }), ['16.6%', '50%', 'auto'].map((x, i) => el('span', { style: line + ';top:9px;width:2px;height:9px;' + (i === 2 ? 'right:16.6%' : 'left:' + x) }))),
      el('div', { class: 'grid3', style: 'gap:8px' }, three.map(x => el('button', { onclick: () => go('struktur', { s: x.satker }, true), style: `border:0;cursor:pointer;background:${SATKER[x.satker][1]};border-radius:18px;padding:12px 6px;display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;color:var(--ink)` },
        svg(SATKER[x.satker][0], 28), el('span', { class: 'fr', style: 'font-size:18px' }, x.satker), el('b', { style: 'font-size:12.5px' }, x.jumlah + L(' pegawai', ' staff')), el('span', { class: 'hint', style: 'font-size:11.5px;line-height:1.3' }, x.kepala)))),
      el('div', { class: 'stack', style: 'border-top:1px solid var(--line);padding-top:12px' }, el('b', { style: 'font-size:14px' }, L('Komposisi per level', 'Composition by level')),
        el('div', { class: 'bar komp', role: 'img', 'aria-label': comp.map(c => c[0] + ' ' + c[1]).join(', ') }, comp.map(([l, n]) => el('i', { style: `width:${total ? n / total * 100 : 0}%;--c1:${lvTerang(LV_COL[l])};--c2:${LV_COL[l]}` }))),
        el('div', { style: 'display:flex;flex-wrap:wrap;gap:6px 14px' }, comp.map(([l, n]) => el('span', { class: 'row hint', style: 'gap:5px;font-size:12.5px' }, el('span', { style: `width:12px;height:12px;border-radius:9px;background:${LV_COL[l]};border:1px solid var(--line)` }), l + ' · ' + n))))),
    el('span', { class: 'lbl' }, L('Lihat per satker', 'View by unit')),
    el('div', { class: 'tabs', role: 'group' }, ['DPAI', 'DRPK', 'DPIK', 'LMSt ARK'].map(s => el('button', { class: 'tab' + (sel === s ? ' on' : ''), 'aria-pressed': sel === s ? 'true' : 'false', onclick: () => go('struktur', { s }, true) }, s))),
    o ? el('div', { class: 'card', style: 'gap:10px' },
      el('div', { class: 'row', style: 'gap:12px' }, ic(SATKER[sel][0], SATKER[sel][1]), el('div', { class: 'stack', style: 'gap:1px' }, el('span', { class: 'fr', style: 'font-size:18px' }, sel + ' · ' + o.jumlah + L(' pegawai', ' staff')), el('span', { class: 'hint' }, L(ORG_NAME[sel][0], ORG_NAME[sel][1])))),
      el('div', { class: 'row', style: 'background:var(--bg);border-radius:14px;padding:10px 12px' }, svg('person', 20), el('div', { class: 'stack', style: 'gap:0' }, el('span', { class: 'small' }, sel === 'LMSt ARK' ? L('Kepala Bagian', 'Head of Subdivision') : L('Kepala Departemen', 'Head of Department')), el('b', {}, o.kepala || '-'))),
      (o.pimpinan || []).filter(p => p.level === 'L5').length ? el('div', { class: 'stack', style: 'gap:2px' }, el('span', { class: 'small' }, L('Pejabat L5', 'L5 officials')), o.pimpinan.filter(p => p.level === 'L5').map(p => el('span', { style: 'font-size:13.5px;font-weight:700' }, p.nama))) : null,
      el('b', { style: 'font-size:14px' }, L('Jumlah per level', 'Headcount by level')),
      ['L6', 'L5', 'L4', 'L3', 'L2', 'L1'].filter(l => sel !== 'LMSt ARK' || o.level[l]).map(l => el('div', { style: 'display:grid;grid-template-columns:30px 1fr 26px;align-items:center;gap:8px' }, el('b', { class: 'small' }, l),
        el('span', { class: 'bar' }, el('i', { style: `width:${(o.level[l] || 0) / mx * 100}%;background:${l === 'L1' ? '#8FB0E3' : LV_COL[l]};border-radius:9px` })), el('b', { style: 'font-size:13px;text-align:right' }, o.level[l] || 0))),
      sel === 'LMSt ARK' && o.timOtomatis ? el('div', { class: 'stack', style: 'gap:6px;border-top:1px solid var(--line);padding-top:10px' }, el('b', { style: 'font-size:14px' }, L('Tim layanan per satker', 'Service team per unit')),
        Object.keys(o.timOtomatis).filter(k => o.timOtomatis[k].length).map(k => el('div', { class: 'kv' }, el('span', { class: 'k' }, k), el('span', { class: 'v' }, o.timOtomatis[k].map(short).join(', '))))) : null) : null
  ], 'ark');
}

/* ============ SAYA ============ */
function sayaScreen() {
  const m = S.me;
  const gantiKode = () => openSheet(close => {
    const a = codeBox(6, null, L('Kode lama', 'Current code')), b = codeBox(6, () => c.focus(), L('Kode baru', 'New code')), c = codeBox(6, null, L('Ulangi kode baru', 'Repeat new code'));
    const btn = el('button', { class: 'btn', onclick: () => busy(btn, async () => {
      if (b.get().length !== 6) throw new Error(L('Kode baru harus 6 angka', 'New code must be 6 digits'));
      if (b.get() !== c.get()) throw new Error(L('Kode baru tidak sama', 'New codes do not match'));
      const r = await api({ action: 'ganti_kode', nama: S.nama, kode: a.get(), baru: b.get() }, false);
      S.token = r.token; if (r.me) S.me = r.me; saveSess(); close(); toast(L('Kode akses diganti', 'Access code changed'));
    }) }, L('Simpan', 'Save'));
    return [el('h2', { class: 'h2' }, L('Ganti kode akses', 'Change access code')),
      el('div', { class: 'field' }, el('span', { class: 'lbl' }, L('Kode lama', 'Current code')), a),
      el('div', { class: 'field' }, el('span', { class: 'lbl' }, L('Kode baru', 'New code')), b),
      el('div', { class: 'field' }, el('span', { class: 'lbl' }, L('Ulangi kode baru', 'Repeat new code')), c), btn];
  });
  const row = (icon, bg, t, s, fn) => el('button', { class: 'item', onclick: fn }, ic(icon, bg, 'sm'), el('div', { class: 'grow stack', style: 'gap:1px' }, el('b', { style: 'font-size:14.5px' }, t), s ? el('span', { class: 'hint' }, s) : null), lic('chev', 18));
  return shell([
    el('h1', { class: 'h1' }, L('Saya', 'Me') + ' ✨'),
    el('div', { class: 'card', style: 'flex-direction:row;align-items:center' }, fotoPicker(m),
      el('div', { class: 'grow stack', style: 'gap:2px' }, el('span', { class: 'fr', style: 'font-size:19px' }, m.nama), el('span', { class: 'hint' }, m.satker + (m.level ? ' · ' + m.level : '') + (m.tim ? L(' · Tim LMSt ARK', ' · LMSt ARK team') : '')))),
    el('div', { class: 'card', style: 'flex-direction:row;align-items:center' }, ic('globe', 'var(--pri-l)', 'sm'), el('b', { class: 'grow' }, L('Bahasa', 'Language')), langToggle()),
    el('div', { class: 'list' },
      row('ultah', '#E8EEFC', L('Ulang tahun', 'Birthday'), L('Tampilkan ucapan ulang tahunmu di Info ARK', 'Show your birthday in ARK Info'), () => go('izin')),
      row('key', '#F0F4FF', L('Ganti kode akses', 'Change access code'), null, gantiKode),
      m.tim ? row('info', '#F0F4FF', L('Kelola Info LMSt ARK', 'Manage LMSt ARK info'), L('WFH, libur, pengumuman', 'WFH, holidays, announcements'), () => go('kelolainfo')) : null,
      m.tim ? row('tent', '#E4E9FB', L('Kelola Kabar & Event', 'Manage News & Events'), L('Kalender event, penghargaan, promosi', 'Event calendar, awards, promotions'), () => go('kelolaark')) : null,
      m.kabag ? row('lock', '#E8EEFC', L('Reset kode akses pegawai', 'Reset employee codes'), L('Khusus Kepala Bagian', 'Head of Subdivision only'), () => withKabag(() => go('resetkode'))) : null,
      row('akses', '#E8EEFC', L('QR Akses Gedung', 'Building access QR'), L('Untuk masuk gate Wisma Mulia 1, tersimpan di HP ini saja', 'For the Wisma Mulia 1 gates, stored on this phone only'), () => go('qrgedung')),
      row('shield', '#DCE7FA', L('Privasi & keamanan', 'Privacy & security'), L('Data apa yang disimpan dan siapa yang melihat', 'What is stored and who can see it'), () => go('privasi')),
      row('bulb', '#F0F4FF', L('Pertanyaan umum (FAQ)', 'FAQ'), L('Lupa kode, ganti HP, kode undangan, dan lainnya', 'Forgotten code, new phone, invitation code and more'), () => go('faq')),
      row('ban', '#E8EEFC', L('Keluar', 'Sign out'), L('Perangkat ini lupa namamu', 'This device forgets you'), () => logout())),
    el('div', { class: 'stack', style: 'gap:2px;align-items:center;margin-top:4px' }, el('span', { class: 'small' }, 'Layanan Pegawai LMSt ARK · v' + VERSI), el('span', { class: 'small', style: 'font-weight:800;color:var(--pri-d)' }, L('Dari LMSt ARK, untuk ARK Squad 💙', 'From LMSt ARK, for the ARK Squad 💙')))
  ], 'saya');
}

/* ============ QR AKSES GEDUNG  ============
   QR dari pengelola gedung disimpan hanya di HP ini (localStorage). Tidak pernah dikirim ke server atau Sheet. */
const QRG_KEY = 'lmst_qrgedung';
const qrAmbil = () => { try { return localStorage.getItem(QRG_KEY) || ''; } catch (e) { return ''; } };
const qrSimpan = d => { try { localStorage.setItem(QRG_KEY, d); return true; } catch (e) { toast(L('Foto terlalu besar untuk disimpan', 'Photo too large to save'), true); return false; } };
const qrHapus = () => { try { localStorage.removeItem(QRG_KEY); } catch (e) {} };
const qrJaminan = () => el('div', { class: 'note blue', role: 'note', style: 'align-items:flex-start' }, '🔒', el('span', { class: 'grow', style: 'line-height:1.45' },
  el('b', {}, L('QR ini hanya tersimpan di HP-mu. ', 'This QR stays on your phone only. ')),
  L('Halloo tidak mengirimnya ke server atau ke Google Sheet, dan tim LMSt ARK tidak bisa melihat atau menyimpannya.', 'Halloo never sends it to a server or Google Sheet, and the LMSt ARK team cannot see or keep it.')));
function qrPilihFoto(sesudah) {
  const inp = el('input', { type: 'file', accept: 'image/*', style: 'display:none', onchange: e => {
    const f = e.target.files && e.target.files[0]; if (!f) return;
    const img = new Image(), url = URL.createObjectURL(f);
    img.onload = () => {
      const k = Math.min(1, 1000 / Math.max(img.width, img.height)), c = document.createElement('canvas');
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      if (qrSimpan(c.toDataURL('image/png'))) { toast(L('QR tersimpan di HP ini', 'QR saved on this phone')); sesudah && sesudah(); }
    };
    img.onerror = () => toast(L('Foto tidak bisa dibaca', 'Cannot read photo'), true);
    img.src = url;
  } });
  document.body.append(inp); inp.click(); setTimeout(() => inp.remove(), 60000);
}
function qrLayarPenuh() {
  const d = qrAmbil(); if (!d) return go('qrgedung');
  let kunci = null; try { navigator.wakeLock && navigator.wakeLock.request('screen').then(k => { kunci = k; }).catch(() => {}); } catch (e) {}
  const tutup = () => { try { kunci && kunci.release(); } catch (e) {} ov.remove(); };
  const ov = el('div', { role: 'dialog', 'aria-label': L('QR Akses Gedung', 'Building access QR'), onclick: tutup, style: 'position:fixed;inset:0;z-index:60;background:#FFFFFF;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:24px' },
    el('b', { style: 'font-size:18px;color:#1B2250' }, L('QR Akses Gedung', 'Building access QR')),
    el('img', { src: d, alt: L('QR akses gedung', 'Building access QR'), style: 'width:min(86vw,420px);height:auto;image-rendering:pixelated;border-radius:12px' }),
    el('span', { style: 'font-size:13.5px;color:#3A4766;text-align:center;line-height:1.45' }, L('Arahkan ke pemindai di gate. Naikkan kecerahan layar kalau QR susah terbaca.', 'Hold it to the gate scanner. Turn up the screen brightness if it does not scan.')),
    el('button', { class: 'btn line', style: 'min-width:160px' }, L('Tutup', 'Close')));
  document.body.append(ov);
}
function qrGedungScreen() {
  const d = qrAmbil();
  const kosong = [
    el('div', { class: 'card', style: 'align-items:center;text-align:center;gap:10px;padding:22px 16px' }, ic('akses', 'none', 'lg'),
      el('b', { style: 'font-size:16px' }, L('Belum ada QR tersimpan', 'No QR saved yet')),
      el('span', { class: 'hint', style: 'font-size:13px' }, L('Pilih foto QR dari pengelola gedung yang ada di galerimu.', 'Pick the building manager’s QR photo from your gallery.')),
      el('button', { class: 'btn', style: 'width:100%', onclick: () => qrPilihFoto(render) }, L('Pilih foto QR dari galeri', 'Choose QR photo from gallery')),),
    qrJaminan()];
  const ada = [
    el('button', { class: 'card', style: 'align-items:center;gap:10px;padding:18px;cursor:pointer;font-family:inherit', onclick: qrLayarPenuh },
      el('img', { src: d, alt: L('QR akses gedung', 'Building access QR'), style: 'width:min(70vw,260px);height:auto;image-rendering:pixelated;border-radius:10px;background:#fff;padding:8px' }),
      el('span', { class: 'hint', style: 'font-size:12.5px' }, L('Ketuk QR untuk menampilkannya satu layar penuh', 'Tap the QR to show it full screen'))),
    el('button', { class: 'btn', onclick: qrLayarPenuh }, L('Tampilkan untuk dipindai', 'Show for scanning')),
    qrJaminan(),
    el('div', { class: 'note', style: 'align-items:flex-start;background:rgba(86,120,213,.06);color:var(--ink)' }, '💡', el('span', { class: 'grow', style: 'line-height:1.45' },
      L('Simpan juga fotonya di galeri sebagai cadangan, sesuai permintaan pengelola gedung. Kalau Halloo dihapus dari layar utama atau data browser dibersihkan, QR di Halloo ikut terhapus.', 'Keep the photo in your gallery too, as the building manager asks. If Halloo is removed from the home screen or browser data is cleared, the QR in Halloo is deleted too.'))),
    el('div', { class: 'row', style: 'gap:8px' },
      el('button', { class: 'btn line', style: 'flex:1', onclick: () => qrPilihFoto(render) }, L('Ganti foto QR', 'Replace QR photo')),
      el('button', { class: 'btn line', style: 'flex:1', onclick: () => openSheet(close => [el('h2', { class: 'h2' }, L('Hapus QR dari HP ini?', 'Delete the QR from this phone?')),
        el('p', { class: 'hint', style: 'margin:0' }, L('Foto di galerimu tidak ikut terhapus.', 'The photo in your gallery is not deleted.')),
        el('button', { class: 'btn', onclick: () => { qrHapus(); close(); render(); toast(L('QR dihapus dari HP ini', 'QR deleted from this phone')); } }, L('Hapus QR', 'Delete QR')),
        el('button', { class: 'btn ghost', onclick: close }, L('Batal', 'Cancel'))]) }, L('Hapus dari HP ini', 'Delete from this phone')))];
  return shell([
    el('div', { class: 'top' }, backBtn()),
    el('h1', { class: 'h1', style: 'font-size:24px' }, L('QR Akses Gedung', 'Building access QR') + ' 🔑'),
    el('p', { class: 'hint', style: 'margin:-6px 0 0;font-size:13.5px' }, L('QR pribadi dari pengelola Wisma Mulia 1 untuk masuk gate.', 'Your personal QR from the Wisma Mulia 1 manager for the gates.')),
    ...(d ? ada : kosong)
  ], 'saya');
}

/* ============ PRIVASI & KEAMANAN ============ */
function faqScreen() {
  const qa = (q, a) => el('details', { class: 'card', style: 'gap:6px' }, el('summary', { class: 'fr', style: 'font-size:15.5px;cursor:pointer;line-height:1.35' }, q),
    el('p', { style: 'margin:6px 0 0;font-size:14px;line-height:1.5;color:var(--ink)' }, a));
  return shell([
    el('div', { class: 'top' }, backBtn()),
    el('h1', { class: 'h1', style: 'font-size:24px' }, L('Pertanyaan umum', 'FAQ') + ' 💡'),
    el('p', { class: 'hint', style: 'margin:-6px 0 0;font-size:13.5px' }, L('Ketuk pertanyaan untuk melihat jawabannya.', 'Tap a question to see the answer.')),
    qa(L('Saya lupa kode akses. Bagaimana?', 'I forgot my access code. What now?'), L('Hubungi tim LMSt ARK untuk reset. Kamu akan menerima kode aktivasi 6 angka lewat chat pribadi, lalu buat kode akses baru saat masuk.', 'Contact the LMSt ARK team for a reset. You will privately receive a 6-digit activation code, then create a new access code when you sign in.')),
    qa(L('Saya ganti HP atau menghapus aplikasi.', 'I changed phones or removed the app.'), L('Pasang lagi aplikasinya ke layar utama, buka dari ikon, masukkan kode undangan, lalu masuk dengan nama dan kode aksesmu yang lama. Tidak perlu reset.', 'Install the app to the home screen again, open it from the icon, enter the invitation code, then sign in with your name and existing access code. No reset needed.')),
    qa(L('Kode undangan saya ditolak.', 'My invitation code is rejected.'), L('Kode undangan diganti berkala oleh LMSt ARK. Minta kode terbaru lewat kanal resmi, lalu masukkan sekali saja.', 'LMSt ARK changes the invitation code periodically. Ask for the latest code through the official channel and enter it once.')),
    qa(L('Kenapa saya diminta masuk lagi?', 'Why am I asked to sign in again?'), L('Sesi berakhir kalau aplikasi tidak dibuka selama 30 hari, atau setelah kode aksesmu direset atau diganti. Cukup masuk lagi dengan nama dan kode akses.', 'Your session ends after 30 days without use, or after your access code is reset or changed. Just sign in again with your name and access code.')),
    qa(L('Di iPhone, kode undangan ditanya lagi setelah dipasang.', 'On iPhone the invitation code is asked again after installing.'), L('Aplikasi di layar utama dan Safari menyimpan data terpisah. Masukkan kode undangan dari ikon di layar utama, sekali saja.', 'The home-screen app and Safari keep separate data. Enter the invitation code from the home-screen icon, just once.')),
    qa(L('Siapa yang bisa melihat permintaan saya?', 'Who can see my requests?'), L('Hanya kamu, tim LMSt ARK, dan rekan yang kamu bagikan. Detail lengkapnya ada di menu Privasi & keamanan.', 'Only you, the LMSt ARK team and colleagues you share with. See Privacy & security for details.')),
    qa(L('Permintaan saya belum diproses.', 'My request has not been processed.'), L('Buka tiketnya di Permintaanku, lalu tulis pesan di kolom Percakapan. Tim LMSt ARK akan melihatnya di tiket yang sama.', 'Open the ticket in My requests and write in the Chat section. The LMSt ARK team sees it on the same ticket.')),
    qa(L('Bisakah saya membatalkan permintaan?', 'Can I cancel a request?'), L('Bisa, selama statusnya masih Baru. Setelah diproses tim, hubungi LMSt ARK lewat chat di tiket.', 'Yes, while its status is still New. After the team starts, contact LMSt ARK through the ticket chat.'))
  ], 'saya');
}

function privasiScreen() {
  const sec = (e, t, lines) => el('div', { class: 'card', style: 'gap:8px' }, el('span', { class: 'fr', style: 'font-size:17px' }, e + ' ' + t),
    el('ul', { style: 'margin:0;padding-left:18px;display:flex;flex-direction:column;gap:5px;font-size:14px;line-height:1.45;color:var(--ink)' }, lines.map(x => el('li', {}, x))));
  return shell([
    el('div', { class: 'top' }, backBtn()),
    el('h1', { class: 'h1', style: 'font-size:24px' }, L('Privasi & keamanan', 'Privacy & security') + ' 🔒'),
    el('p', { class: 'hint', style: 'margin:-6px 0 0;font-size:13.5px' }, L('Ringkasan jujur tentang data apa yang disimpan aplikasi ini.', 'A plain summary of what this app stores.')),
    sec('📱', L('Di HP-mu', 'On your phone'), [
      L('Aplikasi ini berjalan di browser seperti situs web biasa. Ia tidak bisa membuka kontak, galeri, SMS, lokasi, kamera, atau aplikasi lain.', 'This app runs in the browser like a normal website. It cannot open your contacts, gallery, messages, location, camera or other apps.'),
      L('Yang disimpan di HP hanya sesi masuk, pilihan bahasa, dan foto profil (kalau kamu memasangnya). Foto tidak dikirim ke mana pun.', 'Only your sign-in session, language and profile photo (if set) are kept on the phone. The photo is never uploaded.'),
      L('Huruf dan ikon sudah ada di dalam aplikasi. Aplikasi hanya menghubungi server Google tempat data LMSt ARK disimpan, tanpa iklan atau pelacak.', 'Fonts and icons are built in. The app only contacts the Google server where LMSt ARK data is kept, with no ads or trackers.')]),
    sec('🗂️', L('Yang dikirim ke LMSt ARK', 'What is sent to LMSt ARK'), [
      L('Nama, satker, isi permintaan yang kamu ketik, serta rating dan komentar.', 'Your name, unit, what you type in requests, and your ratings and comments.'),
      L('Disimpan di Google Sheet yang dikelola LMSt ARK, dicadangkan otomatis setiap minggu. Cadangan lama terhapus otomatis setelah 90 hari.', 'Stored in a Google Sheet managed by LMSt ARK and backed up weekly. Old backups are deleted automatically after 90 days.'),
      L('Rincian Tiket Perjalanan dan Hotel (nama penumpang atau tamu, rute, kota, catatan, dan chat) dihapus otomatis 30 hari setelah tiket ditutup. Yang tersisa hanya nama kegiatan, tanggal, dan nominal reimburse untuk rekap dan pertanggungjawaban anggaran.', 'Travel ticket and hotel details (passenger or guest names, routes, city, notes and chat) are deleted automatically 30 days after the ticket closes. Only the activity name, dates and reimbursement amount remain for reporting and budget accountability.')]),
    sec('🔏', L('Siapa yang bisa melihat', 'Who can see it'), [
      L('Permintaanmu hanya terlihat olehmu dan tim LMSt ARK. Pegawai lain tidak bisa melihatnya.', 'Your requests are visible only to you and the LMSt ARK team. Other employees cannot see them.'),
      L('WhatsApp hanya terbuka kalau kamu sendiri menekan tombol Bagikan.', 'WhatsApp opens only when you tap Share.'),
      L('Percakapan di tiket hanya terlihat olehmu dan tim LMSt ARK.', 'Ticket chats are visible only to you and the LMSt ARK team.'),
      L('Ucapan ulang tahun hanya tampil kalau kamu sendiri menyalakannya di menu Saya, dan disimpan tanggal serta bulan saja. Kabar karier dan penghargaan diumumkan oleh tim LMSt ARK.', 'Birthday wishes show only if you turn them on in Me, stored as day and month only. Career news and awards are announced by the LMSt ARK team.'),
      L('Polling anonim: aplikasi hanya menampilkan jumlah suara, bukan siapa memilih apa. Nama pemilih tetap tercatat di Sheet supaya satu orang hanya bisa memilih sekali.', 'Anonymous polls: the app shows only vote counts, not who voted for what. Voters are still recorded in the Sheet so each person can vote only once.'),
      L('Permintaan yang kamu bagikan ke rekan bisa mereka pantau dan ikut chat. Hanya kamu yang bisa membatalkan atau memberi rating.', 'Colleagues you share a request with can follow it and chat. Only you can cancel or rate it.'),
      L('Kepala Bagian LMSt ARK bisa melihat kapan terakhir kamu masuk, untuk keperluan reset kode.', 'The LMSt ARK Head can see when you last signed in, for code resets.')]),
    sec('🔑', L('Kode akses', 'Access code'), [
      L('Kode disimpan dalam bentuk teracak. Tim LMSt ARK pun tidak bisa melihat kodemu.', 'Your code is stored scrambled (hashed). Even the LMSt ARK team cannot see it.'),
      L('Aplikasi hanya bisa dibuka dengan kode undangan, dan di layar masuk namamu ditampilkan disingkat. Nama lengkap baru terlihat setelah masuk.', 'The app opens only with the invitation code, and your name is shortened on the sign-in screen. Full names appear only after signing in.'),
      L('HP-mu tidak menyimpan kode akses, hanya kunci sesi. Kunci ini tetap berlaku selama aplikasi dipakai, dan berakhir kalau aplikasi tidak dibuka 30 hari.', 'Your phone does not keep your access code, only a session key. It stays valid while you use the app and ends after 30 days without use.'),
      L('Salah memasukkan kode 8 kali akan dikunci 15 menit. Upaya masuk yang gagal tercatat untuk memantau penyalahgunaan.', '8 wrong attempts lock sign-in for 15 minutes. Failed attempts are logged to spot misuse.'),
      L('Ganti kode akses di menu Saya akan memutus sesi di semua perangkat lain.', 'Changing your code in Me signs out every other device.'),
      L('Lupa kode? Minta reset ke LMSt ARK. Kamu akan menerima kode aktivasi 6 angka secara pribadi untuk membuat kode baru.', 'Forgot it? Ask LMSt ARK for a reset. You will privately receive a 6-digit activation code to create a new one.')]),
    sec('🛟', L('Kalau terjadi sesuatu', 'If something goes wrong'), [
      L('HP hilang atau curiga kodemu diketahui orang lain? Segera hubungi LMSt ARK. Setelah kode direset, semua sesi di HP itu langsung terputus.', 'Lost your phone or think someone knows your code? Contact LMSt ARK right away. After a reset, every session on that phone ends immediately.'),
      L('Kamu boleh meminta salinan data permintaanmu, atau meminta datamu dihapus, ke tim LMSt ARK.', 'You may ask the LMSt ARK team for a copy of your request data, or for your data to be deleted.')]),
    el('div', { class: 'note', style: 'background:#F0F4FF;color:#304B9B' }, svg('eye', 20), el('span', {}, el('b', {}, L('Waspada tautan palsu. ', 'Beware of fake links. ')), L('LMSt ARK tidak pernah meminta kode aksesmu lewat chat atau telepon. Buka aplikasi hanya dari ikon di layar utama atau link resmi dari LMSt ARK.', 'LMSt ARK never asks for your access code by chat or phone. Open the app only from the home-screen icon or the official LMSt ARK link.'))),
    el('div', { class: 'note red' }, svg('ban', 20), el('span', {}, el('b', {}, L('Jangan tulis ', 'Never write ')), L('NIK, nomor rekening, nomor KK, kata sandi, atau data kesehatan di aplikasi ini.', 'ID numbers, bank account or family card numbers, passwords or health data in this app.'))),
    el('p', { class: 'small', style: 'text-align:center' }, L('Ada pertanyaan? Hubungi tim LMSt ARK.', 'Questions? Contact the LMSt ARK team.'))
  ], 'saya');
}

/* ============ INFO ARK (pengumuman + info tetap + struktur) ============ */
const TETAP_KAT = [
  ['Kesehatan & keselamatan', 'Health & safety', '🏥', '#E8EEFC'],
  ['Cuti & kehadiran', 'Leave & attendance', '📆', '#DCE7FA'],
  ['Lainnya', 'Other', '🗂️', '#EEF1F8']
];
const katOf = k => TETAP_KAT.filter(x => x[0] === k)[0] || TETAP_KAT[2];
const tetapAll = () => (S.boot && S.boot.tetap) || [];
const topikList = kat => {
  const out = [];
  tetapAll().filter(r => r.kat === kat).forEach(r => {
    let t = out.filter(x => x.topik === r.topik)[0];
    if (!t) { t = { topik: r.topik, ikon: r.ikon, rows: [] }; out.push(t); }
    if (!t.ikon && r.ikon) t.ikon = r.ikon;
    t.rows.push(r);
  });
  return out;
};
const isLinkOnly = r => r.link && !r.telp && !r.alamat && !r.nilai && !r.wa && !r.ringkas;
const telHref = t => 'tel:' + String(t).replace(/[^\d+]/g, '');
const mapsHref = a => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(a);

function judulTanpaTanggal(i) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(i.acaraMulai || ''); if (!m) return i.judul;
  const nama = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'][+m[2] - 1];
  const t = i.judul.replace(new RegExp('\\s*,?\\s*' + (+m[3]) + '\\s+(' + nama + '|' + BULAN.id[+m[2] - 1] + ')\\.?(\\s+' + m[1] + ')?\\s*$', 'i'), '').trim();
  return t || i.judul;
}
function infoCarousel(info) {
  const lebar = info.length > 1 ? 'calc(100% - 26px)' : '100%';
  return el('div', { class: 'carousel' }, info.map((i, n) => { const st = infoSt(i.jenis), dark = n === 0, w = infoWaktu(i);
    const pill = dark ? 'background:rgba(255,255,255,.2);color:#fff' : 'background:var(--pri-l);color:var(--pri-d)';
    const tgl = w ? w.tgl + (w.jam ? ' · ' + w.jam : '') : fmtD(i.acaraMulai || i.mulai, true);
    const ekstra = el('div', { class: 'row', style: 'gap:6px;flex-wrap:wrap' },
      i.dress ? el('span', { style: pill + ';font-size:12px;font-weight:800;border-radius:99px;padding:4px 10px' }, '👔 ' + i.dress) : null,
      i.link ? el('a', { href: i.link, target: '_blank', rel: 'noopener', style: pill + ';font-size:12px;font-weight:800;border-radius:99px;padding:6px 12px;text-decoration:none' }, '🔗 ' + L('Buka link', 'Open link')) : null);
    return el('div', { style: `width:${lebar};box-sizing:border-box;border-radius:20px;padding:14px;display:flex;flex-direction:column;gap:8px;flex:none;` + (dark ? 'background:linear-gradient(135deg,#91ACF0 0%,#5678D5 50%,#304B9B 100%);color:#fff' : 'background:#fff;border:1px solid var(--line);color:var(--ink)') },
      el('div', { class: 'row', style: 'gap:12px;align-items:flex-start' },
        el('span', { style: `width:48px;height:48px;border-radius:15px;background:${dark ? 'rgba(255,255,255,.95)' : st[1]};display:flex;align-items:center;justify-content:center;font-size:24px;flex:none`, 'aria-hidden': 'true' }, IKON[st[0]] ? ikonImg(st[0], 34) : EMO[st[0]]),
        el('div', { class: 'grow stack', style: 'gap:4px;min-width:0' },
          el('div', { class: 'row', style: 'gap:8px;align-items:center;flex-wrap:wrap' },
            el('span', { style: pill + ';font-size:11.5px;font-weight:800;border-radius:99px;padding:3px 10px' }, L(i.jenis, INFO_EN[i.jenis] || i.jenis)),
            el('span', { style: 'font-size:12.5px;font-weight:700;opacity:.92' }, '🗓️ ' + tgl)),
          el('span', { class: 'fr', style: 'font-size:16px;line-height:1.25' }, judulTanpaTanggal(i)))),
      i.isi ? el('span', { style: 'font-size:12.5px;line-height:1.4;opacity:.92;white-space:pre-line' }, i.isi) : null,
      (i.dress || i.link) ? ekstra : null,
      lampiranLinks(i.lampiran, dark),
      el('div', { class: 'row', style: 'gap:10px;margin-top:auto;padding-top:6px;align-items:center' },
        w ? el('button', { type: 'button', onclick: () => infoIcs(i), style: 'flex:1;min-height:40px;border-radius:99px;border:' + (dark ? '0' : '1px solid #C9D7F5') + ';background:' + (dark ? '#fff' : 'var(--pri-l)') + ';color:' + (dark ? 'var(--ink)' : 'var(--pri-d)') + ';cursor:pointer;font:inherit;font-size:13px;font-weight:800' }, '📲 ' + L('Simpan ke kalender', 'Add to calendar')) : el('span', { class: 'grow' }),
        w ? el('span', { 'aria-hidden': 'true', style: 'width:1px;height:26px;background:' + (dark ? 'rgba(255,255,255,.35)' : 'var(--line)') }) : null,
        waMini(() => waOpen(infoWA(i)), null, 40))); }));
}

function telList(t) {
  const a = String(t || '').split(/\s*(?:\/|,|;|\batau\b|\bor\b)\s*/i).map(x => x.trim()).filter(x => x.replace(/\D/g, '').length >= 5);
  const kode = (/^(0\d{1,3})[-\s)]/.exec(a[0] || '') || [])[1];
  return a.map((x, i) => i && kode && !/^[0+]/.test(x) && x.replace(/\D/g, '').length <= 8 ? kode + '-' + x : x).slice(0, 3);
}
function waNum(n) { let d = String(n || '').replace(/[^\d]/g, ''); if (d.startsWith('0')) d = '62' + d.slice(1); else if (d.startsWith('8')) d = '62' + d; return d; }
function tetapItem(r) {
  const lines = String(r.ket || '').split(/\n+/).map(x => x.trim()).filter(Boolean);
  const panjang = r.ringkas || String(r.ket || '').length > 180;
  const ketEl = !r.ket ? null : panjang
    ? el('details', {}, el('summary', { style: 'cursor:pointer;font-weight:800;font-size:13px;color:var(--pri-d);min-height:40px;display:flex;align-items:center' }, L('Ketentuan lengkap ▾', 'Full details ▾')),
        lines.length > 1 ? el('ul', { style: 'margin:2px 0 0;padding-left:20px;font-size:13px;line-height:1.55;color:var(--ink)' }, lines.map(x => el('li', { style: 'margin-bottom:4px' }, x))) : el('p', { style: 'margin:2px 0 0;font-size:13px;line-height:1.55' }, r.ket))
    : el('span', { style: 'font-size:13px;line-height:1.45;color:var(--ink);white-space:pre-line' }, r.ket);
  const wa = waNum(r.wa);
  return el('div', { class: 'card', style: 'gap:8px;padding:14px' },
    el('div', { class: 'row', style: 'gap:12px;align-items:flex-start' },
      r.ikon ? el('span', { class: 'ic', style: 'background:var(--pri-l);width:42px;height:42px;border-radius:14px;flex:none' }, el('span', { class: 'emo', style: 'font-size:22px' }, r.ikon)) : null,
      el('div', { class: 'grow stack', style: 'gap:3px' },
        el('div', { class: 'between', style: 'align-items:flex-start;gap:8px' }, el('b', { style: 'font-size:15px;line-height:1.3' }, r.judul || r.topik),
          r.wil ? el('span', { class: 'pill', style: 'flex:none;background:var(--pri-l);color:var(--pri-d)' }, r.wil) : null),
        r.ringkas ? el('span', { class: 'hint', style: 'font-size:12.5px' }, r.ringkas) : null)),
    r.nilai ? el('span', { class: 'fr', style: 'align-self:flex-start;font-size:17px;line-height:1.2;color:var(--pri-d);background:var(--pri-l);border-radius:12px;padding:7px 12px' }, r.nilai) : null,
    ketEl,
    r.alamat ? el('span', { class: 'hint', style: 'font-size:12.5px' }, '📍 ' + r.alamat) : null,
    r.jam ? el('span', { class: 'hint', style: 'font-size:12.5px' }, '🕒 ' + r.jam) : null,
    (r.telp || wa || r.alamat || r.link) ? el('div', { class: 'row', style: 'gap:8px;flex-wrap:wrap' },
      ...telList(r.telp).map((t, i, all) => el('a', { class: 'btn soft sm', href: telHref(t), style: 'flex:1;text-decoration:none;min-width:120px' }, '📞 ' + (all.length > 1 ? t : L('Telepon', 'Call')))),
      wa ? el('a', { class: 'btn wa sm', href: 'https://wa.me/' + wa + (r.waMsg ? '?text=' + encodeURIComponent(r.waMsg) : ''), target: '_blank', rel: 'noopener', style: 'flex:1;text-decoration:none;min-width:120px' }, lic('wa', 18), 'WhatsApp') : null,
      r.alamat ? el('a', { class: 'btn sm', href: mapsHref(r.judul + ', ' + r.alamat), target: '_blank', rel: 'noopener', style: 'flex:1;text-decoration:none;background:#DCE7FA;color:#304B9B;min-width:120px' }, '🗺️ Maps') : null,
      r.link ? el('a', { class: 'btn line sm', href: r.link, target: '_blank', rel: 'noopener', style: 'flex:1;text-decoration:none;min-width:120px' }, '📄 ' + L('Buka', 'Open')) : null) : null);
}
function linkRow(r) {
  return el('a', { href: r.link, target: '_blank', rel: 'noopener', style: 'display:flex;align-items:center;gap:8px;font-size:13.5px;font-weight:800;color:var(--pri-d);background:var(--pri-l);border-radius:14px;padding:12px 14px;text-decoration:none' }, '📄', el('span', { class: 'grow' }, r.judul || r.topik), '›');
}

function infoArkScreen() {
  const info = (S.boot && S.boot.info) || [];
  const res = el('div', { class: 'stack', style: 'gap:10px' });
  const main = el('div', { class: 'stack', style: 'gap:14px' });
  const feedBox = el('div', { class: 'stack', style: 'gap:14px' });
  feedSections(feedBox);
  const mdBox = el('div', {}); mdKartu(mdBox); // v3.10.0: Mading ARK
  const search = el('input', { class: 'in', type: 'search', value: S.p.q || '', placeholder: L('Cari informasi', 'Search information'), style: 'padding-left:44px', 'aria-label': L('Cari info', 'Search info'),
    oninput: () => { S.p.q = search.value; fill(); } });
  const fill = () => {
    const q = (S.p.q || '').toLowerCase().trim();
    main.style.display = q ? 'none' : '';
    if (!q) { res.replaceChildren(); return; }
    const hitT = tetapAll().filter(r => [r.topik, r.judul, r.ket, r.wil, r.alamat, r.nilai, r.ringkas].join(' ').toLowerCase().includes(q));
    const hitI = info.filter(i => [i.judul, i.isi].join(' ').toLowerCase().includes(q));
    res.replaceChildren(...nn(
      el('span', { class: 'small' }, (hitT.length + hitI.length) + L(' hasil', ' results')),
      hitI.length ? infoCarousel(hitI) : null,
      hitT.map(r => el('div', { class: 'stack', style: 'gap:4px' }, el('span', { class: 'small', style: 'font-weight:800' }, (r.ikon || katOf(r.kat)[2]) + ' ' + r.topik), isLinkOnly(r) ? linkRow(r) : tetapItem(r))),
      !hitT.length && !hitI.length ? el('div', { class: 'empty' }, '🔍', L('Belum ketemu. Coba kata lain.', 'Nothing found. Try another word.')) : null));
  };
  const counts = k => topikList(k).length;
  main.replaceChildren(...nn(
    mdBox,
    el('span', { class: 'sec' }, '📣 ' + L('Pengumuman', 'Announcements')),
    info.length ? infoCarousel(info) : el('div', { class: 'card', style: 'padding:14px' }, el('span', { class: 'hint' }, L('Belum ada pengumuman.', 'No announcements yet.'))),
    feedBox,
    el('span', { class: 'sec' }, '📚 ' + L('Info tetap', 'Reference info')),
    TETAP_KAT.map(k => el('button', { class: 'card', style: 'flex-direction:row;align-items:center;gap:12px;padding:12px;text-align:left;cursor:pointer;font-family:inherit;color:var(--ink)', onclick: () => go('itkat', { k: k[0] }) },
      el('span', { class: 'ic', style: 'background:' + k[3] + ';width:50px;height:50px;border-radius:16px' }, el('span', { class: 'emo', style: 'font-size:27px' }, k[2])),
      el('div', { class: 'grow stack', style: 'gap:2px' }, el('b', { style: 'font-size:15px' }, L(k[0], k[1])), el('span', { class: 'hint', style: 'font-size:12.5px' }, topikList(k[0]).map(t => t.topik).slice(0, 4).join(', ') || L('Belum ada isi', 'Nothing yet'))),
      el('span', { style: 'flex:none;font-size:11.5px;font-weight:800;color:var(--pri-d);background:var(--pri-l);border-radius:999px;padding:3px 9px' }, counts(k[0]) + ' info'))),
    el('span', { class: 'sec' }, '🏛️ ' + L('Struktur Deputi Komisioner ARK', 'ARK Deputy Commissioner structure')),
    el('button', { class: 'card', style: 'flex-direction:row;align-items:center;gap:12px;padding:12px;background:#E4E9FB;border-color:#E2DCFB;text-align:left;cursor:pointer;font-family:inherit;color:var(--ink)', onclick: () => go('struktur') },
      el('span', { class: 'emo', style: 'font-size:27px' }, '🏛️'),
      el('div', { class: 'grow stack', style: 'gap:1px' }, el('b', { style: 'font-size:15px' }, L('Struktur Deputi Komisioner ARK', 'ARK Deputy Commissioner structure')), el('span', { class: 'hint', style: 'font-size:12.5px' }, 'Depkom ARK · DPAI · DRPK · DPIK · LMSt ARK')), lic('chev'))));
  fill();
  return shell([
    el('div', { class: 'between', style: 'align-items:flex-start;gap:10px' }, el('div', { class: 'stack', style: 'gap:2px' }, el('h1', { class: 'h1' }, 'Info ARK 📚'), el('span', { class: 'hint', style: 'font-size:13.5px' }, L('Informasi penting untuk ARK Squad', 'Key info for the ARK Squad'))), langToggle()),
    el('div', { style: 'position:relative' }, el('span', { 'aria-hidden': 'true', style: 'position:absolute;left:14px;top:50%;transform:translateY(-50%);display:flex;pointer-events:none;color:var(--muted2)' }, lic('cari', 20)), search), res, main
  ], 'ark');
}

function itKatScreen() {
  const k = katOf(S.p.k);
  const tops = topikList(k[0]);
  return shell([
    el('div', { class: 'top' }, backBtn()),
    el('h1', { class: 'h1', style: 'font-size:24px' }, L(k[0], k[1]) + ' ' + k[2]),
    tops.length ? el('div', { class: 'card', style: 'padding:4px 14px;gap:0' }, tops.map((t, i) => el('button', { style: 'display:flex;align-items:center;gap:12px;padding:11px 0;border:0;background:none;font-family:inherit;color:var(--ink);text-align:left;cursor:pointer;' + (i < tops.length - 1 ? 'border-bottom:1px solid var(--line)' : ''), onclick: () => go('ittopik', { k: k[0], t: t.topik }) },
      el('span', { class: 'ic', style: 'background:' + k[3] + ';width:44px;height:44px;border-radius:14px' }, el('span', { class: 'emo', style: 'font-size:23px' }, t.ikon || k[2])),
      el('div', { class: 'grow stack', style: 'gap:1px' }, el('b', { style: 'font-size:14.5px' }, t.topik), el('span', { class: 'hint', style: 'font-size:12.5px' }, t.rows.filter(r => !isLinkOnly(r)).length + L(' info', ' items') + (t.rows.some(isLinkOnly) ? ' · 📄 PDF' : ''))), lic('chev')))) :
      el('div', { class: 'empty' }, '📭', L('Belum ada info di kategori ini.', 'Nothing in this category yet.'))
  ], 'ark');
}

function itTopikScreen() {
  const k = katOf(S.p.k);
  const t = topikList(k[0]).filter(x => x.topik === S.p.t)[0] || { topik: S.p.t || '', rows: [] };
  const items = t.rows.filter(r => !isLinkOnly(r)), links = t.rows.filter(isLinkOnly);
  const wils = [...new Set(items.map(r => r.wil).filter(Boolean))];
  const box = el('div', { class: 'stack', style: 'gap:10px' });
  const chips = el('div', { class: 'row', style: 'gap:7px;flex-wrap:wrap' });
  const search = items.length > 5 ? el('input', { class: 'in', type: 'search', value: S.p.q || '', placeholder: L('Cari di ', 'Search in ') + t.topik.toLowerCase(), 'aria-label': L('Cari', 'Search'), oninput: () => { S.p.q = search.value; fill(); } }) : null;
  const fill = () => {
    chips.replaceChildren(...(wils.length > 1 ? [''].concat(wils).map(w => el('button', { class: 'tab' + ((S.p.w || '') === w ? ' on' : ''), 'aria-pressed': (S.p.w || '') === w ? 'true' : 'false', onclick: () => { S.p.w = w; fill(); } }, w || L('Semua', 'All'))) : []));
    const q = (S.p.q || '').toLowerCase().trim();
    const list = items.filter(r => (!S.p.w || r.wil === S.p.w) && (!q || [r.judul, r.ket, r.alamat, r.wil].join(' ').toLowerCase().includes(q)));
    box.replaceChildren(...(list.length ? list.map(tetapItem) : [el('div', { class: 'empty' }, '🔍', L('Tidak ada yang cocok.', 'No match.'))]));
  };
  fill();
  return shell(nn(
    el('div', { class: 'top' }, backBtn()),
    el('h1', { class: 'h1', style: 'font-size:24px' }, t.topik + ' ' + (t.ikon || k[2])),
    search, chips, items.length ? box : null, links.map(linkRow),
    el('p', { class: 'small', style: 'text-align:center' }, L('Info dikelola tim LMSt ARK. Ada yang kurang tepat? Kabari kami ya.', 'Managed by the LMSt ARK team. Spot an error? Let us know.'))
  ), 'ark');
}

/* ============ DATA TIM ============ */
let timPoll = null;
async function loadTim() { const r = await api({ action: 'tim_data' }); S.tim = r; if (S.boot) S.boot.routing = r.routing; return r; }
function ensureTim(fill) {
  if (S.tim) fill();
  loadTim().then(() => { if (['papan', 'jadwalruang', 'daftar', 'tdetail', 'dispo', 'rekap', 'kelolainfo', 'resetkode'].includes(S.screen)) fill(); }).catch(e => toast(e.message, true));
  clearInterval(timPoll);
  timPoll = setInterval(() => { if (document.visibilityState === 'visible' && ['papan', 'daftar'].includes(S.screen)) loadTim().then(() => fill()).catch(() => {}); }, 60000);
}
const picsOf = t => String(t.pic || '').split(',').map(x => x.trim()).filter(Boolean);
const poolOf = t => String(t.tim || '').split(',').map(x => x.trim()).filter(Boolean);
const isOpen = t => FINAL.indexOf(t.status) < 0;
function poolForMe(list) { return list.filter(t => isOpen(t) && !picsOf(t).length && poolOf(t).includes(S.me.nama)); }
function needDispo(list) { return list.filter(t => isOpen(t) && !picsOf(t).length && !poolOf(t).length); }
function timBadge() { if (!S.tim) return 0; const tk = S.tim.tiket; return poolForMe(tk).length + (S.me.kabag ? needDispo(tk).length : 0) + komMineTim().length; }
function komMineTim() { return S.tim ? S.tim.tiket.filter(t => komUnread(t) && (picsOf(t).includes(S.me.nama) || (!picsOf(t).length && poolOf(t).includes(S.me.nama)))) : []; }
const timIdx = n => Math.max(0, (S.tim ? S.tim.tim : []).findIndex(x => x.nama === n));
function withKabag(fn) {
  if (S.pinKabag) return fn();
  openSheet(close => {
    const c = codeBox(6, v => ok(v), L('PIN Kepala Bagian', 'Head PIN'));
    const ok = (v) => busy(b, async () => { await api({ action: 'kabag_cek', pinKabag: v || c.get() }); S.pinKabag = v || c.get(); close(); fn(); });
    const b = el('button', { class: 'btn', onclick: () => ok() }, L('Lanjut', 'Continue'));
    setTimeout(() => c.focus(), 80);
    return [el('h2', { class: 'h2' }, L('PIN Kepala Bagian', 'Head of Subdivision PIN')), el('p', { class: 'hint', style: 'margin:0' }, L('Akses khusus untuk disposisi, reset kode, dan buka kembali tiket.', 'Special access for assignment, code resets and reopening tickets.')), c, b];
  });
}
const loadingBox = () => el('div', { class: 'empty' }, el('span', { class: 'spin', style: 'border-color:#B9CFF0;border-top-color:#5678D5' }));

/* ============ PAPAN TIM ============ */
function papanScreen() {
  const box = el('div', { class: 'stack', style: 'gap:14px' }, loadingBox());
  const fill = () => {
    const tk = S.tim.tiket, team = S.tim.tim;
    const month = todayISO().slice(0, 7);
    const act = n => tk.filter(t => isOpen(t) && picsOf(t).includes(n));
    const load = team.map(m => { const a = act(m.nama); return { m, proses: a.filter(t => t.status !== 'Menunggu review').length, review: a.filter(t => t.status === 'Menunggu review').length }; });
    const mx = Math.max(1, ...load.map(x => x.proses + x.review));
    const sel = S.p.m || S.me.nama;
    const mine = poolForMe(tk), dispo = S.me.kabag ? needDispo(tk) : [];
    const late = tk.filter(t => isLate(t)).slice(0, 5);
    const lateNos = late.map(t => t.no);
    const soon = tk.filter(t => isOpen(t) && !lateNos.includes(t.no) && dueWhen(t)).sort((a, b) => dueWhen(a) - dueWhen(b)).slice(0, 8);
    // ringkasan anggota terpilih
    const mt = tk.filter(t => picsOf(t).includes(sel));
    const doneM = mt.filter(t => t.status === 'Selesai' && (t.selesai || '').slice(0, 7) === month);
    const segs = [[mt.filter(t => isOpen(t) && t.status !== 'Menunggu review').length, '#6A93D6', L('Diproses', 'In progress')], [mt.filter(t => t.status === 'Menunggu review').length, '#F5C451', L('Menunggu review', 'Awaiting review')], [doneM.length, '#A6BCEF', L('Selesai bulan ini', 'Done this month')]];
    const tot = segs.reduce((a, s) => a + s[0], 0);
    const C = 2 * Math.PI * 40; let off = 0;
    const arcs = tot ? segs.map(([v, c]) => { const ln = v / tot * C; const s = `<circle cx="60" cy="60" r="40" fill="none" stroke="${c}" stroke-width="16" stroke-dasharray="${ln.toFixed(1)} ${(C - ln).toFixed(1)}" stroke-dashoffset="${(-off).toFixed(1)}" transform="rotate(-90 60 60)"/>`; off += ln; return s; }).join('') : `<circle cx="60" cy="60" r="40" fill="none" stroke="#EEF3FA" stroke-width="16"/>`;
    const donut = el('span', { html: `<svg width="120" height="120" viewBox="0 0 120 120" role="img" aria-label="${segs.map(s => s[0] + ' ' + s[2]).join(', ')}">${arcs}<text x="60" y="58" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-size="24" font-weight="600" fill="#22324A">${tot}</text><text x="60" y="76" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11" font-weight="700" fill="#56617E">${L('tiket', 'tickets')}</text></svg>` });
    const byLay = {}; doneM.concat(mt.filter(isOpen)).forEach(t => { byLay[t.kode || 'lainnya'] = (byLay[t.kode || 'lainnya'] || 0) + 1; });
    const lays = Object.entries(byLay).sort((a, b) => b[1] - a[1]).slice(0, 4);
    const durs = doneM.map(t => daysBetween(dparse(t.waktu), dparse(t.selesai))).filter(x => x >= 0);
    const onTime = doneM.filter(t => (t.selesai || '').slice(0, 10) <= t.target).length;
    const rated = mt.filter(t => t.rating);
    const avgR = rated.length ? (rated.reduce((a, t) => a + t.rating, 0) / rated.length) : 0;
    const selM = team.filter(x => x.nama === sel)[0] || { nama: sel, level: '' };
    const routeOf = n => Object.keys(S.tim.routing || {}).filter(k => (S.tim.routing[k] || []).includes(n)).join(', ');
    const umurUnd = S.me.kabag && S.tim.undanganHari != null ? S.tim.undanganHari : -1;
    box.replaceChildren(...nn(
      (() => {
        const meN = S.me.nama, lv = (S.tim.me || S.me).levelTim;
        const mP = tk.filter(t => isOpen(t) && picsOf(t).includes(meN));
        const tiles = [['ambil', '🆕', mine.length, L('Baru', 'New'), '#DCE7FA'], ['sproses', '⏳', mP.filter(t => t.status !== 'Menunggu review').length, L('Diproses', 'In progress'), '#DCE7FA'], ['sreview', '👀', mP.filter(t => t.status === 'Menunggu review').length, L('Menunggu review', 'In review'), '#F0F4FF']];
        const nRev = (lv === 'L2' || lv === 'L3') ? tk.filter(t => t.status === 'Menunggu review' && (lv === 'L3' || !picsOf(t).includes(meN))).length : 0;
        if (nRev) tiles.push(['rev', '✍️', nRev, L('Perlu kamu review', 'For you to review'), '#E4E9FB']);
        return el('div', { class: 'card', style: 'gap:10px' },
          el('span', { class: 'sec' }, '📌 ' + L('Tiketmu', 'Your tickets')),
          el('div', { style: `display:grid;grid-template-columns:repeat(${tiles.length},1fr);gap:8px` }, tiles.map(([f, e, n, lb, bg]) => el('button', { onclick: () => go('daftar', { f }), 'aria-label': n + ' ' + lb,
            style: `border:0;border-radius:16px;background:${bg};padding:10px 4px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;font-family:inherit;color:var(--ink);opacity:${n ? 1 : .6}` },
            el('span', { style: 'font-size:18px' }, e), el('b', { class: 'fr', style: 'font-size:22px;line-height:1.1' }, String(n)), el('span', { style: 'font-size:11.5px;font-weight:700;text-align:center;line-height:1.25' }, lb)))));
      })(),
      dispo.length ? el('button', { class: 'item', style: 'background:#F0F4FF;border-color:#F5DFA0', onclick: () => go('daftar', { f: 'dispo' }) }, ic('target', '#fff'),
        el('div', { class: 'grow stack', style: 'gap:2px' }, el('b', {}, '🎯 ' + dispo.length + L(' tiket menunggu disposisimu', ' tickets need your assignment')), el('span', { class: 'hint' }, L('LMSt ARK, Depkom ARK, dan layanan manual', 'LMSt ARK, Depkom ARK and manual services'))), lic('chev', 18)) : null,
      umurUnd >= 80 ? el('div', { class: 'note', style: 'background:#F0F4FF;color:#304B9B' }, '🔑', el('span', {}, el('b', {}, umurUnd < 90
          ? L('Kode undangan perlu diganti ' + (90 - umurUnd) + ' hari lagi. ', 'Invitation code due for change in ' + (90 - umurUnd) + ' days. ')
          : L('Saatnya ganti kode undangan. ', 'Time to change the invitation code. ')),
        L('Ganti di sheet Config (Kode Undangan), lalu bagikan kode baru lewat kanal resmi. Pengingat ini hilang sendiri setelah kode diganti.', 'Change it in the Config sheet (Kode Undangan), then share it through the official channel. This reminder disappears once the code is changed.'))) : null,
      el('div', { class: 'grid2' },
        el('button', { class: 'btn', onclick: () => go('daftar', { f: 'semua' }) }, '🗂️ ' + L('Daftar tiket', 'All tickets')),
        el('button', { class: 'btn line', onclick: () => go('rekap') }, svg('chart', 20), L('Rekap', 'Recap')),
        el('button', { class: 'btn wa', onclick: () => waOpen(waList(tk.filter(isOpen), L('Tiket aktif · Halloo LMSt', 'Open tickets · Halloo LMSt'))) }, lic('wa'), 'WhatsApp'),
        el('button', { class: 'btn line', onclick: () => go('kelolainfo') }, svg('info', 20), L('Info', 'Info')),
        el('button', { class: 'btn line', style: 'grid-column:1/-1;background:#DCE7FA;border-color:#CFE0F7', onclick: () => go('jadwalruang') }, '🗓️ ' + L('Jadwal ruang rapat', 'Meeting room schedule')),
        el('button', { class: 'btn line', style: 'grid-column:1/-1;background:#E8EEFC;border-color:#C9D7F5', onclick: () => go('sarantim') }, '💌 ' + L('Saran dan masukan', 'Feedback') + (S.tim.saranBaru ? ' · ' + S.tim.saranBaru + L(' baru', ' new') : '')),
        el('button', { class: 'btn line', style: 'grid-column:1/-1;background:#E4E9FB;border-color:#E2DCFB', onclick: () => go('kelolaark') }, '🎉 ' + L('Kabar baik & Kalender Event', 'Good news & Event calendar'))),
      komMineTim().length ? el('div', { class: 'stack', style: 'gap:8px' }, el('span', { class: 'sec' }, '💬 ' + L('Ada balasan baru', 'New replies') + ' (' + komMineTim().length + ')'),
        el('div', { class: 'list' }, komMineTim().slice(0, 4).map(t => ticketItem(t, () => go('tdetail', { no: t.no }), komTag(t))))) : null,
      mine.length ? el('div', { class: 'stack', style: 'gap:8px' }, el('span', { class: 'sec' }, '💪 ' + L('Bisa kamu kerjakan', 'Ready for you') + ' (' + mine.length + ')'),
        el('div', { class: 'list' }, mine.slice(0, 4).map(t => ticketItem(t, () => go('tdetail', { no: t.no }), ambilBtn(t))))) : null,
      el('div', { class: 'card' }, el('div', { class: 'between' }, el('span', { class: 'sec' }, '📊 ' + L('Beban kerja tim', 'Team workload')), el('span', { class: 'small' }, L('tiket aktif', 'open tickets'))),
        el('div', { class: 'stack', style: 'gap:8px' }, load.map(x => el('button', { onclick: () => go('papan', { m: x.m.nama }, true), style: 'all:unset;cursor:pointer;display:grid;grid-template-columns:84px 1fr 22px;align-items:center;gap:8px' },
          el('span', { style: 'font-size:12.5px;font-weight:800' + (x.m.nama === sel ? ';color:var(--pri-d)' : '') }, short(x.m.nama)),
          el('span', { class: 'bar' }, el('i', { style: `width:${x.proses / mx * 100}%;background:#6A93D6` }), el('i', { style: `width:${x.review / mx * 100}%;background:#F5C451` })),
          el('b', { style: 'font-size:12.5px;text-align:right' }, x.proses + x.review)))),
        el('div', { class: 'row hint', style: 'gap:14px' }, el('span', { class: 'row', style: 'gap:5px' }, el('i', { style: 'width:11px;height:11px;border-radius:9px;background:#6A93D6' }), L('Diproses', 'In progress')), el('span', { class: 'row', style: 'gap:5px' }, el('i', { style: 'width:11px;height:11px;border-radius:9px;background:#F5C451' }), L('Menunggu review', 'Awaiting review')))),
      el('span', { class: 'sec', style: 'margin-bottom:-4px' }, '🙋 ' + L('Pilih anggota tim', 'Pick a team member')),
      el('div', { class: 'carousel', role: 'group', style: 'gap:12px' }, team.map((m, i) => el('button', { 'aria-pressed': m.nama === sel ? 'true' : 'false', onclick: () => go('papan', { m: m.nama }, true), style: 'border:0;background:none;padding:0;display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;color:var(--ink);width:56px' },
        el('span', { class: 'av', style: `width:48px;height:48px;background:${AV_BG[i % AV_BG.length]};border-color:${m.nama === sel ? 'var(--pri)' : '#fff'}` }, m.nama[0]),
        el('span', { style: 'font-size:11.5px;font-weight:' + (m.nama === sel ? 800 : 700) }, short(m.nama))))),
      el('div', { class: 'card' },
        el('div', { class: 'between' }, el('div', { class: 'stack', style: 'gap:0' }, el('span', { class: 'fr', style: 'font-size:19px' }, selM.nama), el('span', { class: 'hint' }, (selM.level || '') + (routeOf(sel) ? L(' · Tim ', ' · Team ') + routeOf(sel) : ''))),
          avgR ? el('span', { class: 'row', style: 'gap:4px;font-weight:800' }, svg('star', 18), avgR.toFixed(1).replace('.', L(',', '.'))) : null),
        el('div', { class: 'row', style: 'gap:14px' }, donut, el('div', { class: 'stack', style: 'gap:8px' }, segs.map(s => el('span', { class: 'row', style: 'gap:6px;font-size:12.5px' }, el('i', { style: `width:11px;height:11px;border-radius:9px;background:${s[1]}` }), el('b', {}, s[0]), s[2])))),
        lays.length ? el('div', { class: 'stack', style: 'border-top:1px solid var(--line);padding-top:12px' }, el('b', { style: 'font-size:13px' }, L('Layanan yang ditangani', 'Services handled')),
          el('div', { class: 'grid4' }, lays.map(([k, n]) => el('div', { class: 'stack', style: 'align-items:center;gap:4px' }, ic(layIcon(k), LAY_BG[k] || '#EEF1F8', 'sm'), el('b', { style: 'font-size:13px' }, n), el('span', { class: 'small', style: 'text-align:center' }, layName(k)))))) : null,
        el('div', { class: 'between hint' }, el('span', {}, L('Rata-rata selesai: ', 'Avg time: '), el('b', { style: 'color:var(--ink)' }, durs.length ? (durs.reduce((a, b) => a + b, 0) / durs.length).toFixed(1) + L(' hari', ' days') : '-')),
          el('span', {}, L('Tepat waktu: ', 'On time: '), el('b', { style: 'color:var(--ink)' }, doneM.length ? Math.round(onTime / doneM.length * 100) + '%' : '-')))),
      (late.length || soon.length) ? el('div', { class: 'stack', style: 'gap:8px' }, el('div', { class: 'between' }, el('span', { class: 'sec' }, '🔥 ' + L('Perlu perhatian', 'Needs attention')), el('span', { class: 'small' }, L('Lewat target · hari ini · besok', 'Late · today · tomorrow'))),
        el('div', { class: 'list' }, late.map(t => ticketItem(t, () => go('tdetail', { no: t.no }), pill('⏰ ' + L('Lewat target ', 'Past target ') + fmtD(t.target), '#E8EEFC', '#A8406A'))),
          soon.map(t => ticketItem(t, () => go('tdetail', { no: t.no }), dueTag(t))))) : null,
    ));
  };
  ensureTim(fill);
  return shell([el('div', { class: 'between' }, el('h1', { class: 'h1' }, L('Papan Tim', 'Team board') + ' 👥'), pill(L('Semua tim LMSt ARK', 'All LMSt ARK team'), '#E4E9FB', '#304B9B')), box], 'tim');
}
/* pengingat H-1: target atau tanggal kegiatan hari ini (2) / besok (1) */
function isoPlus(n) { const d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function tglKegiatan(t) { const d = t.data || {}; return d.tanggal || d.dari || d.checkin || d.mulai && /^\d{4}-/.test(d.mulai) && d.mulai || d.pg_tgl || ''; }
function dueWhen(t) {
  const today = todayISO(), besok = isoPlus(1), k = tglKegiatan(t);
  if (k === today || t.target === today) return 2;
  if (k === besok || t.target === besok) return 1;
  return 0;
}
function dueTag(t) {
  const w = dueWhen(t), keg = tglKegiatan(t) === (w === 2 ? todayISO() : isoPlus(1));
  const lbl = (w === 2 ? L('Hari ini', 'Today') : L('Besok', 'Tomorrow')) + ' · ' + (keg ? L('kegiatan', 'activity') : L('target', 'target'));
  return pill('⏰ ' + lbl, w === 2 ? '#E8EEFC' : '#F0F4FF', w === 2 ? '#304B9B' : '#304B9B');
}
function ambilBtn(t) {
  const b = el('span', { role: 'button', tabindex: '0', class: 'btn sm', style: 'margin-top:4px;align-self:flex-start', onclick: (e) => { e.stopPropagation(); doAct(b, t, 'ambil'); } }, '💪 ' + L('Saya kerjakan', 'I\'ll do it'));
  return b;
}
async function doAct(btn, t, op, extra) {
  return busy(btn, async () => {
    const body = Object.assign({ action: 'tim_act', op, no: t.no }, extra || {});
    if (['disposisi', 'buka_lagi'].includes(op)) body.pinKabag = S.pinKabag;
    const r = await api(body);
    const i = S.tim.tiket.findIndex(x => x.no === t.no); if (i >= 0) S.tim.tiket[i] = r.tiket;
    toast(L('Tersimpan', 'Saved'));
    render();
  });
}

/* ============ DAFTAR TIKET ============ */
function daftarScreen() {
  const f = S.p.f || 'semua';
  const box = el('div', { class: 'list' }, loadingBox());
  const sum = el('div');
  const shareB = el('button', { class: 'btn wa sm' }, lic('wa', 18), L('Bagikan', 'Share'));
  const search = el('input', { class: 'in', type: 'search', placeholder: L('Cari nomor, nama, layanan', 'Search number, name, service'), value: S.p.q || '', 'aria-label': L('Cari', 'Search'), oninput: () => { S.p.q = search.value; fill(); } });
  const teamSel = el('select', { class: 'in', id: 'ftim', style: 'min-height:46px;padding:8px 10px', onchange: e => { S.p.tm = e.target.value; fill(); } });
  const pegSel = el('select', { class: 'in', id: 'fpeg', style: 'min-height:46px;padding:8px 10px', onchange: e => { S.p.pg = e.target.value; fill(); } });
  const tabsEl = el('div', { class: 'tabs', role: 'group' });
  const fill = () => {
    const tk = S.tim.tiket;
    const nPool = poolForMe(tk).length;
    const tabs = [['semua', L('Semua', 'All')], ['aktif', L('Aktif', 'Open')], ['ambil', L('Bisa dikerjakan', 'To do') + (nPool ? ' · ' + nPool : '')], ['saya', L('Tiketku', 'Mine')], ['selesai', L('Selesai', 'Closed')], ['late', L('Lewat target', 'Late')]].concat(S.me.kabag ? [['dispo', L('Disposisi', 'Assign')]] : []);
    const fOn = ['sproses', 'sreview'].includes(f) ? 'saya' : f;
    tabsEl.replaceChildren(...tabs.map(([k, t]) => el('button', { class: 'tab' + (fOn === k ? ' on' : ''), 'aria-pressed': fOn === k ? 'true' : 'false', onclick: () => go('daftar', { f: k, q: S.p.q, tm: S.p.tm, pg: S.p.pg }, true) }, t)));
    const routing = S.tim.routing || {};
    const teams = Object.keys(routing).filter(k => (routing[k] || []).length);
    teamSel.replaceChildren(el('option', { value: '' }, L('Semua LMSt ARK', 'All LMSt ARK')), ...teams.map(k => el('option', { value: k, selected: S.p.tm === k }, L('Tim ', 'Team ') + k)), el('option', { value: '_dispo', selected: S.p.tm === '_dispo' }, L('Disposisi Kepala Bagian', 'Assigned by head')));
    pegSel.replaceChildren(el('option', { value: '' }, L('Semua', 'Everyone')), ...S.tim.tim.map(m => el('option', { value: m.nama, selected: S.p.pg === m.nama }, m.nama)));
    const lvR = (S.tim.me || S.me).levelTim;
    let list = f === 'sproses' ? tk.filter(t => isOpen(t) && t.status !== 'Menunggu review' && picsOf(t).includes(S.me.nama)) : f === 'sreview' ? tk.filter(t => t.status === 'Menunggu review' && picsOf(t).includes(S.me.nama)) : f === 'rev' ? tk.filter(t => t.status === 'Menunggu review' && (lvR === 'L3' || (lvR === 'L2' && !picsOf(t).includes(S.me.nama)))) : f === 'ambil' ? poolForMe(tk) : f === 'saya' ? tk.filter(t => picsOf(t).includes(S.me.nama)) : f === 'dispo' ? needDispo(tk) : f === 'aktif' ? tk.filter(isOpen) : f === 'late' ? tk.filter(isLate) : f === 'selesai' ? tk.filter(t => !isOpen(t)) : tk;
    if (S.p.tm === '_dispo') list = list.filter(t => !poolOf(t).length);
    else if (S.p.tm) list = list.filter(t => poolOf(t).length && t.untuk === S.p.tm);
    if (S.p.pg) list = list.filter(t => picsOf(t).includes(S.p.pg));
    const s = (S.p.q || '').toLowerCase().trim();
    if (s) list = list.filter(t => [t.no, t.nama, t.kategori, t.untuk, t.pic, t.detail].join(' ').toLowerCase().includes(s));
    const c = st => list.filter(t => t.status === st).length;
    sum.replaceChildren(list.length ? el('div', { class: 'note blue', style: 'font-weight:700;font-size:12.5px;padding:9px 12px' }, '📊 ' + list.length + L(' tiket', ' tickets') + ' · ✅ ' + c('Selesai') + ' · ⏳ ' + (c('Diproses') + c('Menunggu review')) + ' · 🆕 ' + c('Baru')) : '');
    box.replaceChildren(...(list.length ? list.slice(0, 300).map(t => ticketItem(t, () => go('tdetail', { no: t.no }), (isOpen(t) && !picsOf(t).length && poolOf(t).includes(S.me.nama)) ? ambilBtn(t) : komUnread(t) ? komTag(t) : isLate(t) ? pill('⏰ ' + L('Lewat target', 'Past target'), '#E8EEFC', '#A8406A') : null)) : [el('div', { class: 'empty' }, ic('check', 'var(--mint)', 'lg'), L('Tidak ada tiket di sini.', 'No tickets here.'))]));
    shareB.onclick = () => waOpen(waList(list, L('Daftar tiket · Halloo LMSt', 'Tickets · Halloo LMSt')));
  };
  ensureTim(fill);
  return shell([
    el('div', { class: 'top' }, backBtn(), el('h1', { class: 'h1 grow', style: 'font-size:22px' }, L('Daftar tiket', 'Tickets') + ' 🗂️'), shareB),
    tabsEl,
    el('div', { class: 'grid2' }, el('div', { class: 'field' }, el('label', { class: 'lbl', for: 'ftim' }, '👥 ' + L('Tim', 'Team')), teamSel), el('div', { class: 'field' }, el('label', { class: 'lbl', for: 'fpeg' }, '🙋 ' + L('Pegawai', 'Staff')), pegSel)),
    search, sum, box
  ], 'tim');
}

/* ============ JADWAL RUANG RAPAT (TIM) ============ */
// Semua pemesanan ruang per hari, Senin sampai Minggu. Hanya untuk tim LMSt ARK.
function jadwalRuangScreen() {
  const box = el('div', { class: 'stack', style: 'gap:14px' }, loadingBox());
  const isoOf = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const senin = iso => { const d = new Date(iso + 'T00:00:00'); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d; };
  const mulai = S.p.w || isoOf(senin(todayISO()));
  const lok = S.p.lok || 'wm1';
  const tglOf = t => { const d = t.data || {}; const x = String(d.tanggal || d.tgl || ''); const m = /^(\d{4}-\d{2}-\d{2})/.exec(x) || /^(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(x); return !m ? '' : m[3] ? m[3] + '-' + pad(+m[2]) + '-' + pad(+m[1]) : m[1]; };
  const tgl2Of = t => { const a = tglOf(t), b = String((t.data || {}).tanggal_selesai || ''); return /^\d{4}-\d{2}-\d{2}$/.test(b) && b > a ? b : a; };
  const diHari = (t, iso) => { const a = tglOf(t); return !!a && iso >= a && iso <= tgl2Of(t); };
  const di41 = t => { const d = t.data || {}; return /^(wisma\s*mulia\s*(1|i)|wm\s*1)$/i.test(String(d.gedung || '').trim()) && String(d.lantai || '').trim() === LANTAI41; };
  const fill = () => {
    const d0 = new Date(mulai + 'T00:00:00');
    const hari = Array.from({ length: 7 }, (_, i) => { const d = new Date(d0); d.setDate(d0.getDate() + i); return d; });
    const isoHari = hari.map(isoOf);
    const list = S.tim.tiket.filter(t => t.kode === 'ruang' && !['Dibatalkan', 'Tidak bisa diproses'].includes(t.status) && isoHari.some(h => diHari(t, h)) && (lok === 'semua' || di41(t)));
    const tot = list.length;
    const geser = n => { const d = new Date(d0); d.setDate(d.getDate() + n * 7); go('jadwalruang', { w: isoOf(d), lok }, true); };
    box.replaceChildren(
      el('div', { class: 'between' },
        el('button', { class: 'iconbtn', 'aria-label': L('Minggu sebelumnya', 'Previous week'), onclick: () => geser(-1) }, '‹'),
        el('div', { class: 'stack', style: 'gap:0;align-items:center;text-align:center' }, el('b', {}, fmtD(isoHari[0]) + ' – ' + fmtD(isoHari[6], true)), el('span', { class: 'small' }, tot + L(' pemesanan', ' bookings'))),
        el('button', { class: 'iconbtn', 'aria-label': L('Minggu berikutnya', 'Next week'), onclick: () => geser(1) }, '›')),
      el('div', { class: 'tabs' },
        [['wm1', L('WM1 Lt. 41', 'WM1 Fl. 41')], ['semua', L('Semua gedung', 'All buildings')]].map(([k, t]) => el('button', { class: 'tab' + (lok === k ? ' on' : ''), onclick: () => go('jadwalruang', { w: mulai, lok: k }, true) }, t)),
        mulai !== isoOf(senin(todayISO())) ? el('button', { class: 'tab', onclick: () => go('jadwalruang', { lok }, true) }, L('Minggu ini', 'This week')) : null),
      ...hari.map((d, i) => {
        const iso = isoHari[i], libur = d.getDay() === 0 || d.getDay() === 6;
        const isi = list.filter(t => diHari(t, iso)).sort((a, b) => String((a.data || {}).mulai || '').localeCompare(String((b.data || {}).mulai || '')));
        return el('div', { class: 'jr-day' },
          el('div', { class: 'jr-head' }, HARI[LANG][d.getDay()] + ', ' + fmtD(iso), iso === todayISO() ? pill(L('Hari ini', 'Today'), 'var(--pri-l)', 'var(--pri-d)') : null, libur ? pill(L('Akhir pekan', 'Weekend'), '#E4E9FB', '#304B9B') : null),
          isi.length ? isi.map(t => { const x = t.data || {}; const tempat = di41(t) ? baruRuang(x.ruang) : [x.ruang, x.gedung, x.lantai ? L('Lt. ', 'Fl. ') + x.lantai : ''].filter(Boolean).join(', ');
            return el('button', { class: 'jr-item', onclick: () => go('tdetail', { no: t.no }) },
              el('span', { class: 'jr-time' }, (x.mulai || '') + (x.selesai ? '\n–' + x.selesai : '')),
              el('span', { class: 'stack', style: 'gap:2px' }, el('b', {}, tempat || '-'), el('span', { class: 'hint' }, t.untuk + (x.judul ? ' · ' + x.judul : '') + (x.peserta ? ' · ' + x.peserta + L(' orang', ' people') : ''))),
              statusPill(t.status)); })
            : el('div', { class: 'jr-empty' }, L('Belum ada pemesanan.', 'No bookings yet.')));
      }));
    box.querySelectorAll('.jr-time').forEach(n => { n.style.whiteSpace = 'pre-line'; });
  };
  ensureTim(fill);
  return shell([
    el('div', { class: 'top' }, backBtn(), el('h1', { class: 'h1 grow', style: 'font-size:22px' }, L('Jadwal ruang rapat', 'Meeting rooms') + ' 🗓️')),
    el('p', { class: 'hint', style: 'margin:-4px 0 0' }, L('Semua pemesanan ruang dari Halloo, termasuk Sabtu dan Minggu. Ketuk untuk membuka tiketnya.', 'Every room booking from Halloo, weekends included. Tap to open the ticket.')),
    box
  ], 'tim');
}

/* ============ DETAIL TIKET (TIM) ============ */
function askText(title, label, required, onOk, tone) {
  openSheet(close => {
    const a = el('textarea', { class: 'in', rows: 3, id: 'askt' });
    const b = el('button', { class: 'btn' + (tone ? ' ' + tone : ''), onclick: () => { if (required && !a.value.trim()) { toast(L('Wajib diisi', 'Required'), true); return; } close(); onOk(a.value.trim()); } }, L('Simpan', 'Save'));
    return [el('h2', { class: 'h2' }, title), el('div', { class: 'field' }, el('label', { class: 'lbl', for: 'askt' }, label), a), b, el('button', { class: 'btn line', onclick: close }, L('Batal', 'Cancel'))];
  });
}
function tdetailScreen() {
  const box = el('div', { class: 'stack', style: 'gap:14px' }, loadingBox());
  const fill = () => {
    const t = S.tim.tiket.filter(x => x.no === S.p.no)[0];
    if (!t) { box.replaceChildren(el('div', { class: 'empty' }, L('Tiket tidak ditemukan', 'Ticket not found'))); return; }
    const pics = picsOf(t), pool = poolOf(t), me = S.me, lvl = (S.tim.me || me).levelTim;
    const isPic = pics.includes(me.nama), canAct = isPic || me.kabag, open = isOpen(t), waiting = t.status === 'Menunggu review';
    const A = [];
    const B = (label, cls, fn) => { const b = el('button', { class: 'btn ' + (cls || ''), onclick: () => fn(b) }, label); A.push(b); };
    if (open && !pics.length && (pool.includes(me.nama) || me.kabag)) B('💪 ' + L('Saya kerjakan', 'I\'ll do it'), '', b => doAct(b, t, 'ambil'));
    if (open && me.kabag) B(L('Disposisi PIC', 'Assign PICs'), pics.length ? 'line' : '', () => withKabag(() => go('dispo', { no: t.no })));
    if (isPic && open) {
      B('🤝 ' + L('Ajak rekan', 'Add a teammate'), 'line', () => go('oper', { no: t.no, mode: 'ajak' }));
      B('↪️ ' + L('Alihkan tiket', 'Hand over ticket'), 'line', () => go('oper', { no: t.no, mode: 'alihkan' }));
    }
    if (canAct && t.status === 'Baru') B(L('Mulai proses', 'Start'), 'soft', b => doAct(b, t, 'start'));
    if (canAct && open && !waiting && t.review === 'Ya') B(L('Ajukan review', 'Request review'), '', b => doAct(b, t, 'ajukan_review'));
    if (canAct && open && !waiting && t.review !== 'Ya') B(L('Tandai selesai', 'Mark done'), '', b => askText(L('Tandai selesai', 'Mark done'), L('Catatan untuk pemohon (opsional)', 'Note to requester (optional)'), false, c => doAct(b, t, 'selesai', { catatan: c })));
    if (waiting && (lvl === 'L2' || lvl === 'L3') && (!isPic || lvl === 'L3')) {
      B(L('Setujui review', 'Approve review'), '', b => doAct(b, t, 'review', { hasil: 'setuju' }));
      B(L('Kembalikan ke PIC', 'Send back to PIC'), 'line', b => askText(L('Kembalikan ke PIC', 'Send back'), L('Catatan review', 'Review note'), true, c => doAct(b, t, 'review', { hasil: 'kembali', catatan: c })));
    }
    if (canAct && open && !waiting) B(t.review === 'Ya' ? L('Tanpa review', 'No review needed') : L('Wajibkan review', 'Require review'), 'line', b => doAct(b, t, 'review_flag', { value: t.review !== 'Ya' }));
    if (canAct && open) {
      B(L('Tidak bisa diproses', 'Cannot process'), 'rose', b => askText(L('Tidak bisa diproses', 'Cannot process'), L('Alasan (dilihat pemohon)', 'Reason (requester sees it)'), true, c => doAct(b, t, 'tolak', { catatan: c }), 'rose'));
    }
    if (!open && me.kabag) B(L('Buka kembali', 'Reopen'), 'line', b => withKabag(() => doAct(b, t, 'buka_lagi')));
    if (t.kode === 'event') B('📅 ' + L('Masukkan ke Kalender Event', 'Add to Event Calendar'), 'soft', () => eventDariTiket(t));
    B(L('Tambah catatan', 'Add note'), 'line', b => askText(L('Catatan tim', 'Team note'), L('Catatan (terlihat pemohon)', 'Note (visible to requester)'), true, c => doAct(b, t, 'catatan', { catatan: c })));
    const rows = lineList(t.detail).map(l => { const i = l.indexOf(': '); return i > 0 ? kv(l.slice(0, i), kvVal(l.slice(i + 2))) : kv('', l); });
    box.replaceChildren(...nn(
      el('div', { class: 'card' },
        el('div', { class: 'row', style: 'gap:12px' }, ic(layIcon(t.kode), LAY_BG[t.kode], 'lg'), el('div', { class: 'grow stack', style: 'gap:2px' }, el('span', { class: 'fr', style: 'font-size:18px' }, layName(t.kode, t.kategori) + ' · ' + t.untuk), el('span', { class: 'hint' }, t.nama + ' · ' + fmtDT(t.waktu)))),
        el('div', { class: 'row', style: 'flex-wrap:wrap;gap:6px' }, statusPill(t.status), t.review === 'Ya' ? pill(L('Perlu review', 'Review required'), '#F0F4FF', '#304B9B') : null, isLate(t) ? pill(L('Lewat target', 'Past target'), '#E8EEFC', '#A8406A') : null),
        el('div', { style: 'display:flex;flex-direction:column' },
          kv('PIC', pics.length ? pics.map(p => short(p) + (p === t.leader && pics.length > 1 ? ' ★' : '')).join(', ') : L('Belum ada', 'None yet')),
          pool.length ? kv(L('Tim', 'Team'), pool.map(short).join(', ')) : null,
          kv(L('Target', 'Target'), fmtD(t.target, true)), t.reviewer ? kv(L('Reviewer', 'Reviewer'), t.reviewer) : null),
        t.alasan ? el('div', { class: 'note red' }, svg('ban', 20), el('span', {}, t.alasan)) : null,
        t.catatan ? el('div', { class: 'note blue' }, svg('mail', 20), el('span', {}, t.catatan)) : null),
      el('div', { class: 'stack' }, A),
      (t.dibagikan || []).length ? el('div', { class: 'note blue' }, '👥', el('span', {}, L('Dipantau juga oleh rekan pemohon: ', 'Also followed by: ') + t.dibagikan.join(', '))) : null,
      komCard(t, true),
      clCard(t, open && (canAct || pool.includes(me.nama))),
      el('div', { class: 'card', style: 'gap:0' }, el('span', { class: 'sec', style: 'margin-bottom:6px' }, L('Isian', 'Details')), rows),
      t.rating ? el('div', { class: 'card' }, el('span', { class: 'sec' }, L('Rating pemohon', 'Requester rating')), el('div', { class: 'row', style: 'gap:2px' }, Array.from({ length: t.rating }, () => svg('star', 20))), t.komentar ? el('span', { class: 'hint' }, '“' + t.komentar + '”') : null) : null,
      el('div', { class: 'card' }, el('span', { class: 'sec' }, L('Riwayat', 'History')), el('div', { class: 'tl' }, t.riwayat.slice().reverse().map(h => el('div', { class: 'ev' }, el('span', { class: 'dot' }), el('div', { class: 'stack', style: 'gap:1px' }, el('b', {}, h.aksi, h.pub ? null : el('span', { class: 'small' }, L(' · internal', ' · internal'))), el('span', { class: 'small' }, h.oleh + ' · ' + fmtDT(h.t))))))),
      el('button', { class: 'btn wa', onclick: () => waOpen(waTicket(t, true)) }, lic('wa'), L('Bagikan ke WhatsApp', 'Share to WhatsApp'))
    ));
  };
  ensureTim(fill);
  return shell([el('div', { class: 'top' }, backBtn(), el('span', { class: 'small grow' }, S.p.no)), box], 'tim');
}

/* ============ AJAK REKAN / ALIHKAN TIKET (PIC) ============ */
function operScreen() {
  const alih = S.p.mode === 'alihkan';
  const box = el('div', { class: 'stack', style: 'gap:12px' }, loadingBox());
  const st = S.p.st || (S.p.st = { ke: '', cat: '' });
  const fill = () => {
    const t = S.tim.tiket.filter(x => x.no === S.p.no)[0];
    if (!t) { box.replaceChildren(el('div', { class: 'empty' }, L('Tiket tidak ditemukan', 'Ticket not found'))); return; }
    const pics = picsOf(t), tk = S.tim.tiket;
    const act = n => tk.filter(x => isOpen(x) && picsOf(x).includes(n)).length;
    const team = S.tim.tim.filter(m => m.nama !== S.me.nama && (alih || !pics.includes(m.nama)));
    const mx = Math.max(1, ...team.map(m => act(m.nama)));
    const cat = el('textarea', { class: 'in', rows: 2, id: 'ocat', value: st.cat, placeholder: alih ? L('Misalnya: cuti 3–5 Des', 'E.g. on leave 3–5 Dec') : L('Misalnya: bantu urus konsumsi', 'E.g. please handle catering'), oninput: () => { st.cat = cat.value; } });
    const go2 = el('button', { class: 'btn', onclick: () => {
      if (!st.ke) { toast(L('Pilih anggota tim dulu', 'Pick a teammate first'), true); return; }
      doAct(go2, t, alih ? 'alihkan' : 'ajak', { ke: st.ke, catatan: st.cat }).then(() => { if (S.screen === 'oper') history.back(); });
    } }, st.ke ? (alih ? L('Alihkan ke ', 'Hand over to ') : L('Ajak ', 'Add ')) + short(st.ke) : (alih ? L('Alihkan', 'Hand over') : L('Ajak', 'Add')));
    box.replaceChildren(...nn(
      el('div', { class: 'card', style: 'flex-direction:row;align-items:center' }, ic(layIcon(t.kode), LAY_BG[t.kode]), el('div', { class: 'stack', style: 'gap:2px' }, el('b', {}, layName(t.kode, t.kategori) + ' · ' + t.untuk), el('span', { class: 'hint' }, 'PIC: ' + pics.map(short).join(', ')))),
      el('div', { class: 'note', style: 'background:#F0F4FF;color:#22324A' }, alih ? '↪️' : '🤝', el('span', {}, alih
        ? L('Tiket langsung pindah ke rekan yang dipilih dan kamu tidak lagi menjadi PIC. Pengalihan tercatat di riwayat tiket dan terlihat pemohon.', 'The ticket moves to the chosen teammate right away and you are no longer its PIC. This is recorded in the ticket history and visible to the requester.')
        : L('Rekan ikut menjadi PIC pendamping. Project leader tetap ' + short(t.leader || S.me.nama) + '. Tercatat di riwayat tiket.', 'The teammate joins as co-PIC. The project leader stays the same. Recorded in the ticket history.'))),
      el('span', { class: 'sec' }, alih ? L('Alihkan ke siapa?', 'Hand over to whom?') : L('Ajak siapa?', 'Add whom?')),
      team.length ? el('div', { class: 'stack', role: 'radiogroup', style: 'gap:8px' }, team.map((m, i) => {
        const on = st.ke === m.nama;
        return el('button', { class: 'pickc' + (on ? ' on' : ''), role: 'radio', 'aria-checked': on ? 'true' : 'false', onclick: () => { st.ke = m.nama; fill(); } },
          el('span', { style: `width:20px;height:20px;border-radius:99px;flex-shrink:0;border:2px solid ${on ? 'var(--pri)' : '#CFDDF3'};background:${on ? 'var(--pri)' : '#fff'};box-shadow:inset 0 0 0 3px #fff` }),
          avatar(m.nama, i, 38),
          el('span', { class: 'grow stack', style: 'gap:0' }, el('b', { style: 'font-size:14px' }, m.nama), el('span', { class: 'hint' }, m.level + ' · ' + act(m.nama) + L(' tiket aktif', ' open') + (pics.includes(m.nama) ? L(' · sudah PIC', ' · already PIC') : ''))),
          el('span', { class: 'bar', style: 'width:56px;height:8px' }, el('i', { style: `width:${act(m.nama) / mx * 100}%;background:#6A93D6` })));
      })) : el('div', { class: 'empty' }, L('Semua anggota tim sudah menjadi PIC.', 'Everyone is already a PIC.')),
      el('div', { class: 'field' }, el('label', { class: 'lbl', for: 'ocat' }, el('span', {}, alih ? L('Alasan', 'Reason') : L('Catatan untuk rekan', 'Note for teammate'), el('span', { style: 'font-weight:600;color:var(--muted)' }, ' (' + L('opsional, hanya terlihat tim', 'optional, team only') + ')'))), cat),
      go2));
  };
  ensureTim(fill);
  return shell([el('div', { class: 'top' }, backBtn()), el('h1', { class: 'h1', style: 'font-size:24px' }, alih ? L('Alihkan tiket', 'Hand over ticket') + ' ↪️' : L('Ajak rekan', 'Add a teammate') + ' 🤝'), box], 'tim');
}

/* ============ DISPOSISI (KEPALA BAGIAN) ============ */
function dispoScreen() {
  const box = el('div', { class: 'stack', style: 'gap:12px' }, loadingBox());
  const st = S.p.st || (S.p.st = { pics: null, leader: '', review: null, cat: '' });
  const fill = () => {
    const t = S.tim.tiket.filter(x => x.no === S.p.no)[0];
    if (!t) { box.replaceChildren(el('div', { class: 'empty' }, L('Tiket tidak ditemukan', 'Ticket not found'))); return; }
    if (st.pics === null) { st.pics = picsOf(t); st.leader = t.leader || st.pics[0] || ''; st.review = t.review === 'Ya'; st.cat = t.catatan || ''; }
    const tk = S.tim.tiket, team = S.tim.tim;
    const act = n => tk.filter(x => isOpen(x) && picsOf(x).includes(n)).length;
    const mx = Math.max(1, ...team.map(m => act(m.nama)));
    const routeOf = n => Object.keys(S.tim.routing || {}).filter(k => (S.tim.routing[k] || []).includes(n)).join(', ');
    const cat = el('textarea', { class: 'in', rows: 2, id: 'dcat', value: st.cat, placeholder: L('Misalnya pembagian tugas', 'E.g. who does what'), oninput: () => { st.cat = cat.value; } });
    const submitB = el('button', { class: 'btn', onclick: () => {
      if (!st.pics.length) { toast(L('Pilih minimal 1 PIC', 'Pick at least 1 PIC'), true); return; }
      if (!st.pics.includes(st.leader)) st.leader = st.pics[0];
      doAct(submitB, t, 'disposisi', { pics: st.pics, leader: st.leader, review: st.review, catatan: st.cat }).then(() => { if (S.screen === 'dispo') history.back(); });
    } }, st.pics.length ? L('Tugaskan ke ', 'Assign to ') + st.pics.length + L(' orang', ' people') : L('Tugaskan', 'Assign'));
    box.replaceChildren(...nn(
      el('div', { class: 'card', style: 'flex-direction:row;align-items:center' }, ic(layIcon(t.kode), LAY_BG[t.kode]), el('div', { class: 'stack', style: 'gap:2px' }, el('b', {}, layName(t.kode, t.kategori) + ' · ' + t.untuk), el('span', { class: 'hint' }, t.nama + ' · ' + lineList(t.detail).slice(0, 1).join('')))),
      el('div', { class: 'between' }, el('span', { class: 'sec' }, L('1. Pilih PIC (boleh lebih dari satu)', '1. Pick PICs (one or more)')), el('span', { class: 'small', style: 'color:var(--pri-d)' }, st.pics.length + L(' dipilih', ' picked'))),
      el('span', { class: 'hint', style: 'margin-top:-6px' }, L('Boleh lintas tim satker, misalnya Dina + Santi.', 'You can mix unit teams, e.g. Dina + Santi.')),
      el('div', { class: 'stack', style: 'gap:8px' }, team.map((m, i) => {
        const on = st.pics.includes(m.nama);
        return el('button', { class: 'pickc' + (on ? ' on' : ''), role: 'checkbox', 'aria-checked': on ? 'true' : 'false', onclick: () => { const k = st.pics.indexOf(m.nama); if (k >= 0) st.pics.splice(k, 1); else st.pics.push(m.nama); if (!st.pics.includes(st.leader)) st.leader = st.pics[0] || ''; fill(); } },
          el('span', { style: `width:22px;height:22px;border-radius:7px;flex-shrink:0;display:flex;align-items:center;justify-content:center;border:2px solid ${on ? 'var(--pri)' : '#CFDDF3'};background:${on ? 'var(--pri)' : '#fff'};color:#fff;font-weight:800;font-size:14px` }, on ? '✓' : ''),
          avatar(m.nama, i, 38),
          el('span', { class: 'grow stack', style: 'gap:0' }, el('b', { style: 'font-size:14px' }, m.nama), el('span', { class: 'hint' }, m.level + (routeOf(m.nama) ? ' · ' + routeOf(m.nama) : '') + ' · ' + act(m.nama) + L(' aktif', ' open'))),
          el('span', { class: 'bar', style: 'width:56px;height:8px' }, el('i', { style: `width:${act(m.nama) / mx * 100}%;background:#6A93D6` })));
      })),
      st.pics.length > 1 ? el('span', { class: 'sec' }, L('2. Siapa project leader-nya?', '2. Who leads?')) : null,
      st.pics.length > 1 ? el('div', { class: 'stack', role: 'radiogroup', style: 'gap:6px' }, st.pics.map(n => el('button', { class: 'pickc' + (st.leader === n ? ' on' : ''), role: 'radio', 'aria-checked': st.leader === n ? 'true' : 'false', style: st.leader === n ? 'background:#F0F4FF;border-color:#E0A100' : '', onclick: () => { st.leader = n; fill(); } },
        el('span', { style: `width:20px;height:20px;border-radius:99px;border:2px solid ${st.leader === n ? '#E0A100' : '#CFDDF3'};background:${st.leader === n ? '#E0A100' : '#fff'};box-shadow:inset 0 0 0 3px #fff` }), el('b', { class: 'grow' }, n), st.leader === n ? el('span', { class: 'small', style: 'color:#304B9B' }, 'Project leader') : null))) : null,
      el('div', { class: 'field' }, el('span', { class: 'lbl', id: 'rvl' }, L('Perlu review?', 'Review needed?')), el('div', { class: 'chips', role: 'group', 'aria-labelledby': 'rvl', style: 'grid-template-columns:1fr 1fr' },
        [[false, L('Tidak', 'No')], [true, L('Ya', 'Yes')]].map(([v, lb]) => el('button', { class: 'chipbtn' + (st.review === v ? ' on' : ''), 'aria-pressed': st.review === v ? 'true' : 'false', onclick: () => { st.review = v; fill(); } }, lb)))),
      el('div', { class: 'field' }, el('label', { class: 'lbl', for: 'dcat' }, L('Catatan untuk tim', 'Note for the team')), cat),
      submitB));
  };
  ensureTim(fill);
  return shell([el('div', { class: 'top' }, backBtn(), pill(L('Akses Kepala Bagian', 'Head access'), '#F0F4FF', '#304B9B')), el('h1', { class: 'h1', style: 'font-size:24px' }, L('Disposisi PIC', 'Assign PICs') + ' 🎯'), box], 'tim');
}

/* ============ KELOLA INFO ============ */
/* ============ SARAN & MASUKAN (tim) ============ */
function saranTimScreen() {
  const f = S.p.f || 'semua';
  const box = el('div', { class: 'stack', style: 'gap:10px' }, loadingBox());
  const tabsEl = el('div', { class: 'tabs', role: 'group' });
  let all = [];
  const fill = () => {
    const n = st => all.filter(x => x.status === st).length;
    tabsEl.replaceChildren(...[['semua', L('Semua', 'All')], ['Baru', L('Baru', 'New') + (n('Baru') ? ' · ' + n('Baru') : '')], ['Dibaca', L('Dibaca', 'Read')], ['Ditindaklanjuti', L('Ditindaklanjuti', 'Done')]].map(([k, t]) =>
      el('button', { class: 'tab' + (f === k ? ' on' : ''), 'aria-pressed': f === k ? 'true' : 'false', onclick: () => go('sarantim', { f: k }, true) }, t)));
    const list = all.filter(x => f === 'semua' || x.status === f);
    box.replaceChildren(...(list.length ? list.map(x => {
      const ta = el('textarea', { class: 'in', rows: 2, placeholder: L('Tulis tanggapan (opsional), akan terlihat oleh pengirim', 'Reply (optional), visible to the sender') }); ta.value = x.tanggapan;
      const act = async (selesai, btn) => { btn.disabled = true; try { const r = await api({ action: 'saran_tanggapi', id: x.id, tanggapan: ta.value, selesai }); all = r.saran || []; if (S.tim) S.tim.saranBaru = all.filter(y => y.status === 'Baru').length; fill(); toast(L('Tersimpan', 'Saved')); } catch (e) { toast(e.message, true); btn.disabled = false; } };
      return el('div', { class: 'card', style: 'gap:8px;padding:14px' },
        el('div', { class: 'between', style: 'gap:8px' }, el('b', { style: 'font-size:14px' }, saranEmo(x.jenis) + ' ' + x.jenis), saranStatus(x.status)),
        el('span', { class: 'small' }, '👤 ' + x.nama + (x.satker ? ' · ' + x.satker : '') + ' · ' + fmtD(x.waktu)),
        el('span', { style: 'font-size:14px;line-height:1.45;white-space:pre-line' }, x.isi),
        x.oleh ? el('span', { class: 'small' }, '💬 ' + L('Ditanggapi ', 'Replied by ') + short(x.oleh) + (x.wTanggap ? ' · ' + fmtD(x.wTanggap) : '')) : null,
        ta,
        el('div', { class: 'grid2' },
          el('button', { class: 'btn line sm', onclick: e => act(false, e.currentTarget) }, L('Simpan tanggapan', 'Save reply')),
          el('button', { class: 'btn sm', onclick: e => act(true, e.currentTarget) }, '✅ ' + L('Ditindaklanjuti', 'Mark done'))));
    }) : [el('div', { class: 'empty' }, '💌', L('Belum ada saran di sini.', 'Nothing here yet.'))]));
  };
  api({ action: 'saran_list' }).then(r => { all = r.saran || []; if (S.screen === 'sarantim') fill(); }).catch(e => toast(e.message, true));
  return shell([
    el('div', { class: 'top' }, backBtn(), el('h1', { class: 'h1 grow', style: 'font-size:22px' }, L('Saran dan masukan', 'Feedback') + ' 💌')),
    el('p', { class: 'hint', style: 'margin:-6px 0 0;font-size:13px' }, L('Dari pegawai ARK, terlihat oleh seluruh tim LMSt ARK.', 'From ARK employees, visible to the whole LMSt ARK team.')),
    tabsEl, box
  ], 'tim');
}

function kelolaInfoScreen() {
  const box = el('div', { class: 'stack', style: 'gap:14px' }, loadingBox());
  const F = S.p.F || (S.p.F = { id: '', jenis: 'Pengumuman', judul: '', isi: '', mulai: todayISO(), sampai: todayISO(), sematkan: false, link: '', dress: '', acara: 'tidak', acaraMulai: '', acaraSampai: '', jamMulai: '', jamSelesai: '' });
  if (!F.acara) F.acara = !F.acaraMulai ? 'tidak' : (F.acaraSampai && F.acaraSampai > F.acaraMulai ? 'n' : '1');
  // nilai acara yang benar-benar disimpan
  const acaraOf = () => F.acara === 'tidak' ? { acaraMulai: '', acaraSampai: '', jamMulai: '', jamSelesai: '' }
    : { acaraMulai: F.acaraMulai || '', acaraSampai: F.acara === 'n' ? (F.acaraSampai || '') : (F.acaraMulai || ''), jamMulai: F.jamMulai || '', jamSelesai: F.jamMulai ? (F.jamSelesai || '') : '' };
  const fill = () => {
    const today = todayISO();
    const list = (S.tim.info || []).slice().sort((a, b) => (b.sampai || '').localeCompare(a.sampai || ''));
    const stOf = i => i.sampai < today ? [L('Selesai', 'Ended'), '#EEF1F8', '#56617E'] : i.mulai > today ? [L('Terjadwal', 'Scheduled'), '#DCE7FA', '#304B9B'] : [L('Tayang', 'Live'), '#DCE7FA', '#304B9B'];
    const preview = el('div');
    const drawPrev = () => { preview.replaceChildren(el('div', { style: 'border:1px dashed #B9CFF0;border-radius:18px;padding:4px 12px' }, infoRow({ jenis: F.jenis, judul: F.judul || L('Judul info', 'Info title'), isi: F.isi, mulai: F.mulai, link: F.link, dress: F.dress, ...acaraOf(), lampiran: (F.lampiran || []).concat((F.unggah || []).map(u => ({ nama: u.nama, url: '#' }))) }, true))); };
    const inp = (k, type, lb, extra) => { const id = 'ki_' + k; const e = el(type === 'long' ? 'textarea' : 'input', Object.assign({ id, class: 'in', type: type === 'long' ? null : type, rows: type === 'long' ? 3 : null, value: F[k] || '', oninput: ev => { F[k] = ev.target.value; drawPrev(); }, onchange: ev => { F[k] = ev.target.value; drawPrev(); } }, extra || {})); return el('div', { class: 'field' }, el('label', { class: 'lbl', for: id }, lb), e); };
    // tanggal acara: ikut menggeser "tampil sampai" bila masih lebih awal dari hari terakhir acara
    const syncTampil = () => { const a = acaraOf(), end = a.acaraSampai || a.acaraMulai; if (end && (!F.sampai || F.sampai < end)) { F.sampai = end; const e = document.getElementById('ki_sampai'); if (e) e.value = end; } };
    const onAcara = k => ev => { F[k] = ev.target.value; syncTampil(); drawPrev(); };
    const save = el('button', { class: 'btn', onclick: () => busy(save, async () => {
      const a = acaraOf();
      if (F.acara !== 'tidak' && !a.acaraMulai) throw new Error(L('Isi tanggal acaranya dulu', 'Fill in the event date'));
      if (F.acara === 'n' && (!a.acaraSampai || a.acaraSampai <= a.acaraMulai)) throw new Error(L('Untuk acara beberapa hari, tanggal selesai harus setelah tanggal mulai', 'For a multi-day event, the end date must be after the start date'));
      if (a.jamMulai && a.jamSelesai && a.jamSelesai <= a.jamMulai) throw new Error(L('Jam selesai harus setelah jam mulai', 'End time must be after start time'));
      const r = await api({ action: 'info_save', id: F.id, jenis: F.jenis, judul: F.judul, isi: F.isi, mulai: F.mulai, sampai: F.sampai, sematkan: F.sematkan, link: F.link, dress: F.dress, ...a });
      S.tim.info = r.info; S.p.F = null; go('kelolainfo', {}, true); toast(L('Info ditayangkan', 'Info published'));
    }) }, F.id ? L('Simpan perubahan', 'Save changes') : L('Tayangkan info', 'Publish'));
    drawPrev();
    box.replaceChildren(...nn(
      el('div', { class: 'card', style: 'gap:4px' }, el('span', { class: 'sec' }, L('Info yang ada', 'Current info')),
        list.length ? list.slice(0, 12).map((i, n) => { const s = stOf(i); return el('div', { style: 'display:flex;gap:12px;align-items:center;padding:12px 0;' + (n ? 'border-top:1px solid var(--line)' : '') },
          ic(infoSt(i.jenis)[0], infoSt(i.jenis)[1], 'sm'),
          el('div', { class: 'grow stack', style: 'gap:2px' }, el('b', { style: 'font-size:14px' }, i.judul), el('span', { class: 'hint' }, (infoWaktu(i) ? '🗓️ ' + infoWaktu(i).tgl + (infoWaktu(i).jam ? ' · ' + infoWaktu(i).jam : '') + ' · ' : '') + L('tampil ', 'shown ') + fmtD(i.mulai) + ' – ' + fmtD(i.sampai, true) + (i.sematkan ? L(' · disematkan', ' · pinned') : ''))),
          el('div', { class: 'stack', style: 'gap:4px;align-items:flex-end' }, pill(s[0], s[1], s[2]),
            el('div', { class: 'row', style: 'gap:10px' },
              el('button', { style: 'border:0;background:none;color:var(--pri);font-weight:800;font-size:12.5px;cursor:pointer;padding:4px 0', onclick: () => { S.p.F = Object.assign({}, i, { lampiran: (i.lampiran || []).slice(), unggah: [] }); go('kelolainfo', { F: S.p.F }, true); } }, L('Ubah', 'Edit')),
              el('button', { style: 'border:0;background:none;color:var(--rose-d);font-weight:800;font-size:12.5px;cursor:pointer;padding:4px 0', onclick: e => busy(null, async () => { const r = await api({ action: 'info_hapus', id: i.id }); S.tim.info = r.info; toast(L('Info dihapus', 'Info removed')); fill(); }) }, L('Hapus', 'Delete'))))); }) : el('span', { class: 'hint', style: 'padding:8px 0' }, L('Belum ada info.', 'No info yet.'))),
      el('div', { class: 'card', style: 'gap:14px' },
        el('span', { class: 'fr', style: 'font-size:18px' }, F.id ? L('Ubah info', 'Edit info') : L('Tulis info baru', 'Write new info')),
        el('div', { class: 'field' }, el('span', { class: 'lbl', id: 'kjl' }, L('Jenis info', 'Type')), el('div', { class: 'chips', role: 'group', 'aria-labelledby': 'kjl', style: 'grid-template-columns:repeat(2,minmax(0,1fr))' },
          Object.keys(INFO_STYLE).map(j => el('button', { class: 'chipbtn' + (F.jenis === j ? ' on' : ''), 'aria-pressed': F.jenis === j ? 'true' : 'false', onclick: () => { F.jenis = j; fill(); } }, EMO[INFO_STYLE[j][0]] + ' ' + L(j, INFO_EN[j]))))),
        inp('judul', 'text', L('Judul', 'Title'), { maxlength: '80', placeholder: L('Misalnya WFH serentak Jumat, 12 Desember', 'E.g. Remote work on Friday') }),
        inp('isi', 'long', L('Isi info', 'Details'), { placeholder: L('Detail yang perlu diketahui pegawai', 'What employees should know') }),
        el('div', { class: 'secthead' }, ic('cal', 'var(--pri-l)', 'sm'), el('span', { class: 'sec' }, L('Tanggal acara', 'Event date'))),
        el('div', { class: 'field' }, el('span', { class: 'lbl', id: 'kac' }, L('Ada tanggal acaranya?', 'Is there an event date?')), el('div', { class: 'chips', role: 'group', 'aria-labelledby': 'kac', style: 'grid-template-columns:repeat(3,minmax(0,1fr))' },
          [['tidak', L('Tidak ada', 'None')], ['1', L('1 hari', '1 day')], ['n', L('Beberapa hari', 'Several days')]].map(([v, t]) => el('button', { type: 'button', class: 'chipbtn' + (F.acara === v ? ' on' : ''), 'aria-pressed': F.acara === v ? 'true' : 'false', onclick: () => { F.acara = v; if (v === 'n' && F.acaraMulai && !(F.acaraSampai > F.acaraMulai)) F.acaraSampai = ''; syncTampil(); fill(); } }, t)))),
        F.acara === '1' ? inp('acaraMulai', 'date', L('Tanggal acara', 'Event date'), { oninput: onAcara('acaraMulai'), onchange: onAcara('acaraMulai') }) : null,
        F.acara === 'n' ? el('div', { class: 'grid2' }, inp('acaraMulai', 'date', L('Dari tanggal', 'From'), { oninput: onAcara('acaraMulai'), onchange: onAcara('acaraMulai') }), inp('acaraSampai', 'date', L('Sampai tanggal', 'Until'), { oninput: onAcara('acaraSampai'), onchange: onAcara('acaraSampai') })) : null,
        F.acara !== 'tidak' ? el('div', { class: 'grid2' }, inp('jamMulai', 'time', L('Jam mulai (opsional)', 'Start time (optional)'), { oninput: onAcara('jamMulai'), onchange: onAcara('jamMulai') }), inp('jamSelesai', 'time', L('Jam selesai (opsional)', 'End time (optional)'), { oninput: onAcara('jamSelesai'), onchange: onAcara('jamSelesai') })) : null,
        F.acara !== 'tidak' ? el('span', { class: 'hint', style: 'margin-top:-6px' }, L('Jam dalam WIB. Kosongkan bila seharian (misalnya Libur atau WFH). Jam selesai kosong = "sampai selesai". Pegawai bisa menyimpan acara ke kalender HP.', 'Times in WIB. Leave empty for all-day items. No end time = "until finished". Staff can add the event to their phone calendar.')) : null,
        el('div', { class: 'secthead' }, ic('clock', 'var(--pri-l)', 'sm'), el('span', { class: 'sec' }, L('Tampil di aplikasi', 'Shown in the app'))),
        el('div', { class: 'grid2' }, inp('mulai', 'date', L('Tampil mulai', 'Show from')), inp('sampai', 'date', L('Sampai', 'Until'))),
        el('span', { class: 'hint', style: 'margin-top:-6px' }, L('Kapan info ini muncul di aplikasi. Bila ada tanggal acara, "sampai" otomatis ikut hari terakhir acara.', 'When this info appears in the app. With an event date, "until" follows the last event day.')),
        inp('link', 'url', '🔗 Link ' + L('(opsional)', '(optional)'), { placeholder: 'https://…' }),
        inp('dress', 'text', '👔 Dress code ' + L('(opsional)', '(optional)'), { maxlength: '100', placeholder: L('Misalnya PDH batik', 'E.g. batik') }),
        el('label', { class: 'between', style: 'background:var(--bg);border-radius:14px;padding:12px;cursor:pointer' }, el('span', { class: 'stack', style: 'gap:0' }, el('b', { style: 'font-size:14px' }, L('Sematkan di paling atas', 'Pin to top')), el('span', { class: 'hint' }, L('Untuk info penting', 'For important info'))),
          el('input', { type: 'checkbox', role: 'switch', checked: F.sematkan, style: 'width:22px;height:22px;accent-color:#5678D5', onchange: e => { F.sematkan = e.target.checked; } })),
        el('div', { class: 'stack', style: 'gap:6px' }, el('span', { class: 'lbl' }, L('Pratinjau', 'Preview')), preview),
        save, F.id ? el('button', { class: 'btn line', onclick: () => { S.p.F = null; go('kelolainfo', {}, true); } }, L('Batal ubah', 'Cancel edit')) : null)
    ));
  };
  ensureTim(fill);
  return shell([el('div', { class: 'top' }, backBtn(), pill(L('Khusus tim LMSt ARK', 'LMSt ARK team only'), '#E4E9FB', '#304B9B')), el('h1', { class: 'h1', style: 'font-size:24px' }, L('Kelola Info LMSt ARK', 'Manage LMSt ARK info') + ' 📣'), el('p', { class: 'hint', style: 'margin:-6px 0 0;font-size:13.5px' }, L('Info tampil di halaman depan dan beranda semua pegawai, lalu hilang otomatis setelah tanggal "sampai".', 'Info shows on the sign-in page and home screen, and disappears after the end date.')), box], 'tim');
}

function lampiranEditor(F, refill) {
  const ada = (F.lampiran || []).length + (F.unggah || []).length;
  const inp = el('input', { type: 'file', accept: 'application/pdf,.pdf', multiple: true, style: 'display:none', onchange: async e => {
    const files = Array.from(e.target.files || []);
    for (const f of files) {
      if ((F.lampiran || []).length + (F.unggah || []).length >= 3) { toast(L('Maksimal 3 PDF per info', 'Up to 3 PDFs per info'), true); break; }
      if (!/\.pdf$/i.test(f.name) && f.type !== 'application/pdf') { toast(f.name + L(' bukan PDF', ' is not a PDF'), true); continue; }
      if (f.size > 4 * 1024 * 1024) { toast(f.name + L(' lebih dari 4 MB', ' is over 4 MB'), true); continue; }
      const b64 = await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1] || ''); r.onerror = no; r.readAsDataURL(f); });
      (F.unggah = F.unggah || []).push({ nama: /\.pdf$/i.test(f.name) ? f.name : f.name + '.pdf', b64, size: f.size });
    }
    refill();
  } });
  const item = (nama, sub, onrm) => el('div', { class: 'row', style: 'gap:10px;background:var(--bg);border-radius:12px;padding:8px 10px' }, el('span', { style: 'font-size:20px' }, '📄'),
    el('div', { class: 'grow stack', style: 'gap:0;min-width:0' }, el('b', { style: 'font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis' }, nama), el('span', { class: 'small' }, sub)),
    el('button', { 'aria-label': L('Hapus lampiran ', 'Remove ') + nama, style: 'border:0;background:none;color:var(--rose-d);font-weight:800;font-size:18px;cursor:pointer;padding:4px 6px', onclick: onrm }, '✕'));
  return el('div', { class: 'field' }, el('span', { class: 'lbl' }, '📎 ' + L('Lampiran PDF (maks. 3)', 'PDF attachments (max 3)')),
    (F.lampiran || []).map((a, i) => item(a.nama, L('tersimpan', 'saved'), () => { F.lampiran.splice(i, 1); refill(); })),
    (F.unggah || []).map((u, i) => item(u.nama, (u.size < 1024 * 1024 ? Math.max(1, Math.round(u.size / 1024)) + ' KB' : (u.size / 1024 / 1024).toFixed(1) + ' MB') + ' · ' + L('akan diunggah', 'to upload'), () => { F.unggah.splice(i, 1); refill(); })),
    ada < 3 ? el('button', { type: 'button', class: 'btn line', onclick: () => inp.click() }, '➕ ' + L('Tambah PDF', 'Add PDF'), inp) : null,
    el('span', { class: 'hint' }, L('Maksimal 4 MB per file. Pegawai bisa membuka PDF dari info ini.', 'Up to 4 MB each. Employees can open the PDFs from this info.')));
}

/* ============ RESET KODE (KEPALA BAGIAN) ============ */
// Pesan untuk pegawai yang kodenya direset, atau yang baru pertama kali memakai Halloo.
function pesanAktivasi(p) {
  const hai = 'Hai ' + String(p.nama).split(' ')[0] + ', ';
  return (p.terakhir ? hai + 'kode akses Halloo LMSt kamu sudah direset ya. Kode aktivasinya: ' : hai + 'ini kode aktivasi untuk masuk pertama kali ke Halloo LMSt: ') + p.aktivasi +
    '\n\nCaranya: buka Halloo LMSt, pilih namamu, ' + (p.terakhir ? 'kosongkan kolom kode akses, ' : '') + 'lalu lanjut. Masukkan kode aktivasi di atas dan buat kode akses ' + (p.terakhir ? 'baru ' : '') + '6 angka. Kode aktivasi ini hanya untuk kamu, jangan dibagikan ke orang lain ya';
}
function salinTeks(teks, pesan) {
  const cadangan = () => { const t = el('textarea', { style: 'position:fixed;left:0;top:0;opacity:0', readonly: true }); t.value = teks; document.body.append(t); t.focus(); t.select(); t.setSelectionRange(0, teks.length); let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} t.remove(); toast(ok ? pesan : L('Belum tersalin. Coba tekan sekali lagi.', 'Not copied. Please try again.'), !ok); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(teks).then(() => toast(pesan), cadangan); else cadangan();
}
function resetKodeScreen() {
  const box = el('div', { class: 'list' }, loadingBox());
  const search = el('input', { class: 'in', type: 'search', placeholder: L('Cari nama pegawai', 'Search employee'), 'aria-label': L('Cari', 'Search'), oninput: () => fill() });
  const fill = () => {
    if (!S.tim.pegawai) { box.replaceChildren(el('div', { class: 'empty' }, L('Khusus Kepala Bagian', 'Head only'))); return; }
    const q = search.value.toLowerCase().trim();
    const list = S.tim.pegawai.filter(p => !q || p.nama.toLowerCase().includes(q)).slice(0, 40);
    box.replaceChildren(...list.map(p => el('div', { class: 'card', style: 'flex-direction:row;align-items:center;padding:12px' },
      el('div', { class: 'grow stack', style: 'gap:1px' }, el('b', { style: 'font-size:14px' }, p.nama + ' · ' + p.satker), el('span', { class: 'hint' }, p.punyaKode ? L('Kode dibuat ', 'Code set ') + fmtD(p.dibuat) + (p.terakhir ? L(' · terakhir masuk ', ' · last sign-in ') + fmtDT(p.terakhir) : '') : L('Belum membuat kode', 'No code yet'))),
      (() => {
        const tampil = p.aktivasi ? el('div', { class: 'stack', style: 'gap:4px;align-items:flex-end' },
          el('span', { class: 'small' }, L('Kode aktivasi', 'Activation code')),
          el('b', { style: 'font-size:20px;letter-spacing:3px;color:var(--pri-d)' }, p.aktivasi),
          el('button', { class: 'btn line sm', onclick: () => salinTeks(pesanAktivasi(p), L('Pesan untuk ', 'Message for ') + String(p.nama).split(' ')[0] + L(' disalin. Tinggal tempel di WhatsApp.', ' copied. Paste it in WhatsApp.')) }, L('Salin pesan WA', 'Copy WA message'))) : null;
        const b = el('button', { class: 'btn ' + (p.punyaKode ? 'rose' : 'line') + ' sm', onclick: () => busy(b, async () => {
          const r = await api({ action: p.punyaKode ? 'reset_kode' : 'aktivasi_buat', target: p.nama, pinKabag: S.pinKabag });
          p.punyaKode = false; p.aktivasi = r.aktivasi; toast(L('Kode aktivasi baru untuk ', 'New activation code for ') + p.nama); fill();
        }) }, p.punyaKode ? L('Reset kode', 'Reset') : p.aktivasi ? L('Buat ulang', 'Regenerate') : L('Buat kode aktivasi', 'Create activation code'));
        return el('div', { class: 'stack', style: 'gap:6px;align-items:flex-end' }, tampil, b);
      })())));
  };
  if (S.tim) fill();
  api({ action: 'tim_data', pinKabag: S.pinKabag }).then(r => { S.tim = r; fill(); }).catch(e => { S.pinKabag = ''; toast(e.message, true); });
  return shell([el('div', { class: 'top' }, backBtn(), pill(L('Akses Kepala Bagian', 'Head access'), '#F0F4FF', '#304B9B')), el('h1', { class: 'h1', style: 'font-size:24px' }, L('Reset kode akses', 'Reset access codes')), el('p', { class: 'hint', style: 'margin:-6px 0 0' }, L('Pegawai baru atau yang direset butuh kode aktivasi 6 angka untuk membuat kode akses. Kirim kode aktivasi secara pribadi, jangan lewat grup.', 'New or reset employees need a 6-digit activation code to create their access code. Send it privately, never in a group.')), search, box], 'saya');
}

/* ============ REKAP & DOKUMEN PENILAIAN ============ */
function monthLabel(ym, lang) { const [y, m] = ym.split('-'); return BULAN_PANJANG[lang || LANG][+m - 1] + ' ' + y; }
function computeRekap(ym) {
  const tk = S.tim.tiket.filter(t => (t.waktu || '').slice(0, 7) === ym);
  const done = tk.filter(t => t.status === 'Selesai');
  const ontime = done.filter(t => (t.selesai || '').slice(0, 10) <= t.target);
  const rated = tk.filter(t => t.rating);
  const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
  const cnt = key => { const m = {}; tk.forEach(t => { const k = key(t); m[k] = (m[k] || 0) + 1; }); return Object.entries(m).sort((a, b) => b[1] - a[1]); };
  const per = S.tim.tim.map(m => {
    const mine = tk.filter(t => picsOf(t).includes(m.nama));
    const d = mine.filter(t => t.status === 'Selesai');
    const r = mine.filter(t => t.rating);
    return {
      nama: m.nama, level: m.level, total: mine.length, leader: mine.filter(t => t.leader === m.nama && picsOf(t).length > 1).length,
      selesai: d.length, hari: avg(d.map(t => daysBetween(dparse(t.waktu), dparse(t.selesai))).filter(x => x >= 0)),
      tepat: d.length ? d.filter(t => (t.selesai || '').slice(0, 10) <= t.target).length / d.length : null,
      rating: avg(r.map(t => t.rating)), nRating: r.length,
      telat: mine.filter(t => isLate(t) || (t.status === 'Selesai' && (t.selesai || '').slice(0, 10) > t.target)).length,
      komentar: r.filter(t => t.komentar).map(t => ({ no: t.no, rating: t.rating, k: t.komentar }))
    };
  });
  return { ym, tk, total: tk.length, selesai: done.length, tepat: done.length ? ontime.length / done.length : null, rating: avg(rated.map(t => t.rating)), nRating: rated.length, layanan: cnt(t => t.kode || 'lainnya'), satker: cnt(t => t.untuk), per };
}
const num = (x, d) => (x || x === 0) ? x.toFixed(d == null ? 1 : d).replace('.', LANG === 'id' ? ',' : '.') : '-';
const pct = x => x == null ? '-' : Math.round(x * 100) + '%';

function rekapScreen() {
  const now = new Date();
  const months = Array.from({ length: 12 }, (_, i) => { const d = new Date(now.getFullYear(), now.getMonth() - i, 1); return d.getFullYear() + '-' + pad(d.getMonth() + 1); });
  const ym = S.p.ym || months[0];
  const box = el('div', { class: 'stack', style: 'gap:14px' }, loadingBox());
  const fill = () => {
    const R = computeRekap(ym);
    const mx = Math.max(1, ...R.layanan.map(x => x[1]));
    const th = (t) => el('th', {}, t);
    box.replaceChildren(...nn(
      el('div', { class: 'grid3', style: 'gap:8px' }, [[R.total, L('Tiket', 'Tickets'), '#DCE7FA'], [pct(R.tepat), L('Tepat waktu', 'On time'), '#DCE7FA'], [R.nRating ? num(R.rating) : '-', L('Rata-rata rating', 'Avg rating'), '#F0F4FF']].map(([n, t, b]) =>
        el('div', { style: `background:${b};border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:2px` }, el('span', { class: 'fr', style: 'font-size:22px' }, n), el('span', { class: 'small', style: 'color:var(--ink)' }, t)))),
      el('div', { class: 'card', style: 'gap:9px' }, el('span', { class: 'sec' }, L('Per layanan', 'By service')),
        R.layanan.length ? R.layanan.map(([k, n]) => el('div', { style: 'display:grid;grid-template-columns:120px 1fr 26px;gap:8px;align-items:center' }, el('span', { class: 'row', style: 'gap:6px;font-size:12.5px;font-weight:700' }, svg(layIcon(k), 18), layName(k)), el('span', { class: 'bar', style: 'height:12px' }, el('i', { style: `width:${n / mx * 100}%;background:#8FB0E3;border-radius:9px` })), el('b', { style: 'font-size:12.5px;text-align:right' }, n))) : el('span', { class: 'hint' }, L('Belum ada tiket bulan ini.', 'No tickets this month.'))),
      el('div', { class: 'card', style: 'gap:8px' }, el('span', { class: 'sec' }, L('Per PIC (bahan penilaian)', 'Per PIC (for assessment)')),
        el('div', { style: 'overflow-x:auto' }, el('table', { class: 'rk' }, el('thead', {}, el('tr', {}, th('PIC'), th(L('Tiket', 'Tix')), th(L('Leader', 'Lead')), th(L('Rata² hari', 'Avg days')), th(L('Tepat', 'On time')), th('Rating'), th(L('Telat', 'Late')))),
          el('tbody', {}, R.per.filter(p => p.total).map(p => el('tr', {}, el('td', { style: 'font-weight:800' }, short(p.nama)), el('td', {}, p.total), el('td', {}, p.leader), el('td', {}, num(p.hari)), el('td', {}, pct(p.tepat)), el('td', {}, p.nRating ? num(p.rating) : '-'), el('td', {}, p.telat)))))),
        el('span', { class: 'hint' }, L('Rating tiket dengan beberapa PIC dihitung untuk semua PIC. Leader = jumlah tiket bersama yang dipimpin.', 'Ratings on shared tickets count for every PIC. Lead = shared tickets led.'))),
      el('div', { class: 'card', style: 'gap:0' }, el('span', { class: 'sec', style: 'margin-bottom:6px' }, L('Per satker', 'By unit')), R.satker.map(([s, n]) => kv(s, String(n)))),
      el('button', { class: 'btn wa', onclick: () => waOpen(waRekap(R)) }, lic('wa'), L('Kirim ringkasan ke WhatsApp', 'Send summary to WhatsApp')),
      el('button', { class: 'btn', onclick: e => busy(e.currentTarget, () => openDoc(R)) }, svg('doc', 20), L('Lihat dan cetak dokumen penilaian', 'View and print assessment document')),
      el('button', { class: 'btn line', onclick: e => busy(e.currentTarget, () => downloadDoc(R)) }, L('Unduh dokumen (Word)', 'Download document (Word)')),
      el('span', { class: 'hint' }, L('Nama dan waktu pengunduh ditulis di dokumen dan dicatat.', 'The name and time of each download are written in the document and logged.'))
    ));
  };
  ensureTim(fill);
  const sel = el('select', { class: 'in', id: 'bln', style: 'width:auto;min-height:44px;padding:8px 12px', onchange: e => go('rekap', { ym: e.target.value }, true) }, months.map(m => el('option', { value: m, selected: m === ym }, monthLabel(m))));
  return shell([el('div', { class: 'top' }, backBtn(), el('label', { for: 'bln', class: 'lbl', style: 'position:absolute;left:-9999px' }, L('Bulan', 'Month')), sel), el('h1', { class: 'h1', style: 'font-size:24px' }, L('Rekap bulanan', 'Monthly recap') + ' 📊'), box], 'tim');
}
function waRekap(R) {
  const out = ['📊 *Rekap Halloo LMSt · ' + monthLabel(R.ym, 'id') + '*', '🎫 Tiket: ' + R.total + ' · ✅ Selesai: ' + R.selesai + ' · ⏰ Tepat waktu: ' + pct(R.tepat) + ' · ⭐ Rating: ' + (R.nRating ? R.rating.toFixed(1).replace('.', ',') : '-'), ''];
  out.push('🧰 _Per layanan_'); R.layanan.forEach(([k, n]) => out.push('• ' + (LAY_EMO[k] || '📌') + ' ' + layName(k) + ': ' + n));
  out.push('', '🙋 _Per PIC_'); R.per.filter(p => p.total).forEach(p => out.push('• ' + p.nama + ': ' + p.total + ' tiket, selesai ' + p.selesai + ', tepat ' + pct(p.tepat) + ', rating ' + (p.nRating ? p.rating.toFixed(1).replace('.', ',') : '-')));
  return out.join('\n');
}
// Dicatat di server dulu. Kalau gagal, dokumennya tidak dibuat, supaya footnote dan catatannya selalu cocok.
async function dokCatat(R, cara) {
  const r = await api({ action: 'dok_catat', ym: R.ym, cara });
  return (cara === 'cetak' ? 'Dicetak oleh ' : 'Diunduh oleh ') + r.nama + ', ' + (+r.waktu.slice(8, 10)) + ' ' + monthLabel(r.waktu.slice(0, 7), 'id') + ' pukul ' + r.waktu.slice(11).replace(':', '.') + ' WIB';
}
function docHTML(R, kaki, cetak) {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const td = 'border:1px solid #C9D8EE;padding:6px 8px;font-size:11pt';
  const per = R.per.filter(p => p.total);
  const rows = per.map((p, i) => `<tr><td style="${td}">${i + 1}</td><td style="${td}">${esc(p.nama)}</td><td style="${td}">${esc(p.level)}</td><td style="${td};text-align:center">${p.total}</td><td style="${td};text-align:center">${p.leader}</td><td style="${td};text-align:center">${p.selesai}</td><td style="${td};text-align:center">${p.hari ? p.hari.toFixed(1).replace('.', ',') : '-'}</td><td style="${td};text-align:center">${pct(p.tepat)}</td><td style="${td};text-align:center">${p.nRating ? p.rating.toFixed(1).replace('.', ',') + ' (' + p.nRating + ')' : '-'}</td><td style="${td};text-align:center">${p.telat}</td></tr>`).join('');
  const kom = per.filter(p => p.komentar.length).map(p => `<p style="margin:10px 0 4px;font-weight:bold">${esc(p.nama)}</p><ul style="margin:0">${p.komentar.map(k => `<li>${esc(k.no)} · ${'★'.repeat(k.rating)} · “${esc(k.k)}”</li>`).join('')}</ul>`).join('') || '<p>Belum ada komentar pada periode ini.</p>';
  const lay = R.layanan.map(([k, n]) => `${esc(layName(k))} (${n})`).join(', ') || '-';
  const garis = `<p style="margin:0;border-top:1px solid #C9D8EE;padding-top:5px;font-size:9pt;color:#56617E">${esc(kaki)}. Dokumen internal LMSt ARK.</p>`;
  const kabag = (S.boot.org || []).filter(o => o.satker === 'LMSt ARK').map(o => o.kepala)[0] || '';
  return `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><title>Dokumen Penilaian LMSt ARK ${esc(monthLabel(R.ym, 'id'))}</title></head>
<body style="font-family:Nunito,Arial,sans-serif;color:#22324A;margin:28px">
${cetak ? '<table style="width:100%;border-collapse:collapse"><tfoot><tr><td style="padding:14px 0 0">' + garis + '</td></tr></tfoot><tbody><tr><td style="padding:0">' : ''}
<p style="font-size:10pt;color:#56617E;margin:0">LMSt ARK · Layanan Pegawai</p>
<h1 style="font-size:18pt;margin:4px 0 2px">Dokumen Penilaian Kinerja Layanan Tim LMSt ARK</h1>
<p style="font-size:11pt;margin:0 0 14px">Periode: <b>${esc(monthLabel(R.ym, 'id'))}</b> · Dicetak: ${esc(fmtD(todayISO(), true))}</p>
<h2 style="font-size:13pt;margin:16px 0 6px">A. Ringkasan</h2>
<table style="border-collapse:collapse"><tr><td style="${td}">Jumlah tiket</td><td style="${td}"><b>${R.total}</b></td></tr><tr><td style="${td}">Selesai</td><td style="${td}"><b>${R.selesai}</b></td></tr><tr><td style="${td}">Tepat waktu</td><td style="${td}"><b>${pct(R.tepat)}</b></td></tr><tr><td style="${td}">Rata-rata rating pemohon</td><td style="${td}"><b>${R.nRating ? R.rating.toFixed(1).replace('.', ',') + ' dari 5 (' + R.nRating + ' rating)' : '-'}</b></td></tr><tr><td style="${td}">Layanan</td><td style="${td}">${lay}</td></tr></table>
<h2 style="font-size:13pt;margin:18px 0 6px">B. Kinerja per pegawai</h2>
<table style="border-collapse:collapse;width:100%"><thead><tr style="background:#DCE7FA">${['No', 'Nama', 'Level', 'Tiket', 'Leader', 'Selesai', 'Rata² hari', 'Tepat waktu', 'Rating', 'Lewat target'].map(h => `<th style="${td};text-align:left">${h}</th>`).join('')}</tr></thead><tbody>${rows || `<tr><td style="${td}" colspan="10">Belum ada tiket.</td></tr>`}</tbody></table>
<p style="font-size:9.5pt;color:#56617E">Catatan: rating tiket dengan beberapa PIC dihitung untuk semua PIC; kolom Leader menunjukkan tiket bersama yang dipimpin. Rata-rata hari dihitung dari waktu tiket dibuat sampai selesai.</p>
<h2 style="font-size:13pt;margin:18px 0 6px">C. Komentar pemohon</h2>${kom}
<h2 style="font-size:13pt;margin:18px 0 6px">D. Catatan penilai</h2>
<p style="border:1px solid #C9D8EE;min-height:80px;padding:8px"></p>
<table style="width:100%;margin-top:30px"><tr><td style="width:60%"></td><td style="font-size:11pt">Kepala Bagian LMSt ARK<br><br><br><br><b>${esc(kabag)}</b></td></tr></table>
${cetak ? '</td></tr></tbody></table>' : '<br>' + garis}
</body></html>`;
}
async function openDoc(R) {
  const w = window.open('', '_blank'); // dibuka dulu supaya tidak dianggap pop-up
  if (!w) return downloadDoc(R);
  let kaki; try { kaki = await dokCatat(R, 'cetak'); } catch (e) { w.close(); throw e; }
  w.document.open(); w.document.write(docHTML(R, kaki, true)); w.document.close();
  setTimeout(() => { try { w.focus(); w.print(); } catch (e) {} }, 400);
}
async function downloadDoc(R) {
  const kaki = await dokCatat(R, 'word');
  const blob = new Blob(['﻿', docHTML(R, kaki)], { type: 'application/msword' });
  const a = el('a', { href: URL.createObjectURL(blob), download: 'Penilaian-LMSt-ARK-' + R.ym + '.doc' });
  document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}

/* ============ v3.5 PERCAKAPAN TIKET ============ */
const KOM = {};
function komSeenKey() { return 'lmst_kom_' + (S.me ? S.me.nama : ''); }
function komSeen(no) { return (LS.get(komSeenKey()) || {})[no] || 0; }
function komMarkSeen(no, n) { const s = LS.get(komSeenKey()) || {}; s[no] = n; LS.set(komSeenKey(), s); }
function komOthers(t) { return (t.kom || 0) - ((t.komWho || {})[S.me.nama] || 0); }
function komUnread(t) { if (!t || !t.kom || !S.me) return 0; return Math.max(0, komOthers(t) - komSeen(t.no)); }
function komTag(t) { const n = komUnread(t); return n ? pill('💬 ' + n + L(' balasan baru', ' new'), '#E8EEFC', '#304B9B') : null; }
function dayLabel(d) { return d === todayISO() ? L('Hari ini', 'Today') : d === isoPlus(-1) ? L('Kemarin', 'Yesterday') : fmtD(d, true); }
function syncKom(no, list) {
  [S.mine, S.tim && S.tim.tiket].forEach(arr => (arr || []).forEach(x => { if (x.no === no) { x.kom = list.length; x.komBy = list.length ? list[list.length - 1].nama : ''; x.komWho = {}; list.forEach(k => { x.komWho[k.nama] = (x.komWho[k.nama] || 0) + 1; }); } }));
}
function komCard(t, isTeam) {
  const closed = FINAL.indexOf(t.status) >= 0;
  const seenBefore = (S.komFirst && S.komFirst.no === t.no) ? S.komFirst.n : (S.komFirst = { no: t.no, n: komSeen(t.no) }).n;
  const listBox = el('div', { class: 'stack', style: 'gap:8px', 'aria-live': 'polite' });
  const draw = list => {
    if (!list) { listBox.replaceChildren(loadingBox()); return; }
    if (!list.length) { listBox.replaceChildren(el('span', { class: 'hint', style: 'font-size:13px' }, closed ? L('Tidak ada percakapan di tiket ini.', 'No messages on this ticket.') : isTeam ? L('Belum ada pesan. Perlu menanyakan sesuatu ke pemohon? Tulis di bawah.', 'No messages yet. Need to ask the requester something? Write below.') : L('Belum ada pesan. Ada yang perlu ditanyakan atau diubah? Tulis ke PIC di bawah.', 'No messages yet. Anything to ask or change? Write to the PIC below.'))); return; }
    let lastDay = '', oth = 0;
    const out = [];
    list.forEach(k => {
      const day = k.t.slice(0, 10);
      if (day !== lastDay) { lastDay = day; out.push(el('div', { style: 'align-self:center;font-size:11px;font-weight:800;color:var(--muted2);background:var(--pri-l);border-radius:99px;padding:3px 10px' }, dayLabel(day))); }
      const mine = k.nama === S.me.nama, isNew = !mine && oth++ >= seenBefore;
      out.push(el('div', { style: mine ? 'align-self:flex-end;max-width:85%;background:linear-gradient(135deg,#91ACF0 0%,#5678D5 50%,#304B9B 100%);color:#fff;border-radius:18px 18px 6px 18px;padding:9px 12px' : 'align-self:flex-start;max-width:85%;background:#fff;border:' + (isNew ? '2px solid #9DBDF7' : '1px solid var(--line)') + ';border-radius:18px 18px 18px 6px;padding:9px 12px' },
        mine ? null : el('div', { class: 'row', style: 'gap:6px' }, el('span', { style: 'font-size:11.5px;font-weight:800;color:var(--pri-d)' }, short(k.nama) + (k.tim ? ' · LMSt ARK' : k.rekan ? L(' · rekan', ' · colleague') : (isTeam || isShared(t)) ? L(' · pemohon', ' · requester') : '')), isNew ? pill(L('Baru', 'New'), '#B4365A', '#fff') : null),
        el('div', { style: 'font-size:14px;line-height:1.42;white-space:pre-wrap;word-break:break-word' }, k.isi),
        el('div', { style: 'font-size:10.5px;margin-top:3px;text-align:right;opacity:.85' }, (mine && isTeam ? short(k.nama) + ' · ' : '') + k.t.slice(11, 16))));
    });
    listBox.replaceChildren(...out);
    komMarkSeen(t.no, oth);
    const nv = document.querySelector('body > nav.nav'); if (nv && ['mdetail', 'tdetail'].includes(S.screen)) nv.replaceWith(nav(S.screen === 'tdetail' ? 'tim' : 'mine'));
  };
  draw(KOM[t.no] || null);
  api({ action: 'komentar', no: t.no }).then(r => { KOM[t.no] = r.list; syncKom(t.no, r.list); if (listBox.isConnected) draw(r.list); }).catch(e => { if (listBox.isConnected) listBox.replaceChildren(el('span', { class: 'hint' }, e.message)); });
  let foot;
  if (closed) foot = el('div', { class: 'note blue', style: 'font-size:12.5px' }, '🔒', el('span', {}, L('Percakapan ditutup karena tiket sudah ', 'Chat is closed because the ticket is ') + statusTxt(t.status).toLowerCase() + '.'));
  else {
    const ta = el('textarea', { class: 'in', id: 'komin', rows: 2, maxlength: '500', placeholder: L('Tulis pesan…', 'Write a message…'), style: 'min-height:50px;flex:1' });
    const send = el('button', { class: 'btn', 'aria-label': L('Kirim pesan', 'Send message'), style: 'width:52px;min-height:50px;padding:0;flex:none;font-size:19px', onclick: () => busy(send, async () => {
      const isi = ta.value.trim(); if (!isi) throw new Error(L('Tulis pesannya dulu ya', 'Write a message first'));
      const r = await api({ action: 'komentar_kirim', no: t.no, isi }); ta.value = ''; KOM[t.no] = r.list; syncKom(t.no, r.list); draw(r.list);
    }) }, '➤');
    const quick = isTeam ? [L('🙏 Mohon konfirmasi tanggalnya', '🙏 Please confirm the date'), L('👥 Jumlah pesertanya berapa?', '👥 How many participants?'), L('✅ Siap, sedang kami proses', '✅ Noted, we are on it')]
      : [L('👍 Oke, terima kasih', '👍 OK, thank you'), L('📅 Tanggalnya berubah', '📅 The date has changed'), L('🙏 Baik, segera saya kirim', '🙏 Sure, sending it soon')];
    foot = el('div', { class: 'stack', style: 'gap:8px' },
      el('div', { class: 'tabs' }, quick.map(q => el('button', { class: 'tab', style: 'font-size:12.5px;min-height:40px', onclick: () => { ta.value = q; ta.focus(); } }, q))),
      el('label', { class: 'lbl', for: 'komin', style: 'position:absolute;left:-9999px' }, L('Pesan', 'Message')),
      el('div', { class: 'row', style: 'gap:8px;align-items:flex-end' }, ta, send),
      el('span', { class: 'hint' }, '🔒 ' + L('Jangan tulis data pribadi atau rahasia. Pesan bisa dibaca pemohon dan seluruh tim LMSt ARK.', 'Do not write personal or confidential data. Messages are visible to the requester and the whole LMSt ARK team.'),
      t.kode === 'jemput' ? el('div', { class: 'note red', style: 'font-size:12.5px' }, '🚘', el('span', {}, L('Penjemputan pimpinan: jangan tulis nama pimpinan, lokasi, atau nomor penerbangan di chat. Sampaikan lewat telepon.', 'Leadership pick-up: do not write the leader’s name, locations or flight numbers in chat. Share them by phone.'))) : null));
  }
  return el('div', { class: 'card', id: 'percakapan' }, el('div', { class: 'between' }, el('span', { class: 'sec' }, '💬 ' + L('Percakapan', 'Chat')), el('span', { class: 'small' }, isTeam ? L('👀 Dibaca pemohon', '👀 Requester sees this') : L('👀 Dibaca tim LMSt ARK', '👀 LMSt ARK team sees this'))), listBox, foot);
}

/* ============ v3.6 KABAR BAIK, POLLING & KALENDER EVENT ============ */
const GRADES = [[1, 'Asisten', 'L1'], [2, 'Staf', 'L1'], [3, 'Staf Senior', 'L1'], [4, 'Asisten Manajer', 'L1'], [5, 'Asisten Manajer Madya', 'L1'], [6, 'Asisten Manajer Senior', 'L1'],
  [7, 'Manajer', 'L2'], [8, 'Manajer Madya', 'L2'], [9, 'Manajer Senior', 'L2'], [10, 'Asisten Direktur', 'L3'], [11, 'Asisten Direktur Madya', 'L3'], [12, 'Asisten Direktur Senior', 'L3'],
  [13, 'Deputi Direktur', 'L4'], [14, 'Deputi Direktur Madya', 'L4'], [15, 'Deputi Direktur Senior', 'L4'], [16, 'Direktur', 'L5'], [17, 'Direktur', 'L5'],
  [18, 'Direktur Eksekutif', 'L6'], [19, 'Direktur Eksekutif', 'L6'], [20, 'Deputi Komisioner', 'L7'], [21, 'Deputi Komisioner', 'L7']];
const SKIM = ['PDLN Skim 1', 'PDLN Skim 2', 'PDLN Skim 3', 'PDDN Skim 4', 'PDLN Skim 5', 'Internship'];
const SATKER_KABAR = ['Depkom ARK', 'DPAI', 'DRPK', 'DPIK', 'LMSt ARK', 'Seluruh ARK'];
const SATKER_PEG = ['DPAI', 'DRPK', 'DPIK', 'LMSt ARK', 'Depkom ARK'];
const KABAR_ST = {
  'Ulang tahun': ['ultah', '#E8EEFC', '#304B9B', 'Ulang tahun hari ini', 'Birthday today'],
  'Kenaikan Pangkat': ['pangkat', '#F0F4FF', '#304B9B', 'Kenaikan Pangkat', 'Rank promotion'],
  'Promosi Jabatan': ['promosi', '#E4E9FB', '#304B9B', 'Promosi Jabatan', 'Promotion'],
  'Mutasi & Rotasi': ['mutasi', '#DCE7FA', '#304B9B', 'Mutasi & Rotasi', 'Transfer & rotation'],
  'Tugas Belajar & Internship': ['tubel', '#E0F2FE', '#0B5A86', 'Tugas Belajar & Internship', 'Study & internship'],
  'Penghargaan Pegawai': ['award', '#DCE7FA', '#304B9B', 'Penghargaan', 'Award'],
  'Penghargaan Satker': ['awardsatker', '#DCE7FA', '#304B9B', 'Penghargaan Satker', 'Unit award']
};
const kst = j => KABAR_ST[j] || KABAR_ST['Penghargaan Pegawai'];
const KAB_JENIS = Object.keys(KABAR_ST).slice(1);
const EV_JENIS = [['Event flagship', 'Flagship event', 'ev_flagship', '#F0F4FF', '#5678D5'], ['Konsinyering', 'Retreat', 'ev_konsinyering', '#DCE7FA', '#5678D5'], ['Program budaya', 'Culture program', 'ev_budaya', '#E4E9FB', '#6A5ACD'], ['Perayaan', 'Celebration', 'ev_perayaan', '#E8EEFC', '#304B9B'], ['Lainnya', 'Other', 'ev_lainnya', '#DCE7FA', '#5678D5']];
const evJ = j => EV_JENIS.filter(x => x[0] === j)[0] || EV_JENIS[4];
const fmtBln = s => { const m = /^(\d{4})-(\d{2})/.exec(s || ''); return m ? BULAN[LANG][+m[2] - 1] + ' ' + m[1] : (s || ''); };
const WA_FOOT = '\n\n_Info ARK · Halloo LMSt_';
function waMini(fn, label, size) { const z = size || 44; return el('button', { class: 'iconbtn', 'aria-label': label || L('Bagikan ke WhatsApp', 'Share to WhatsApp'), style: 'background:#25A35A;border-color:#25A35A;width:' + z + 'px;height:' + z + 'px;border-radius:50%;flex:none', onclick: fn }, lic('wa', Math.round(z * .45))); }
async function loadFeed() { const r = await api({ action: 'ark_feed' }); S.feed = r; return r; }

function kabarTeks(k) {
  const d = k.detail || {};
  const ef = d.efektif ? L('efektif ', 'effective ') + fmtD(d.efektif, true) : '';
  const nm = k.jenis === 'Penghargaan Satker' ? String(k.satker || '').split(',').map(x => x.trim()).filter(Boolean).join(' · ')
    : k.nama + ((d.satker || k.satker) ? ' – ' + (k.jenis === 'Mutasi & Rotasi' ? k.satker : (d.satker || k.satker)) : '');
  const j = (...a) => a.filter(Boolean).join(' · ');
  switch (k.jenis) {
    case 'Ulang tahun': return { nm, mn: L('Selamat ulang tahun! 🎉', 'Happy birthday! 🎉'), sub: '' };
    case 'Kenaikan Pangkat': return { nm, mn: k.ket, sub: j(d.grade ? 'Grade ' + d.grade : '', d.level, ef) };
    case 'Promosi Jabatan': return { nm, mn: k.ket, sub: j(d.level, ef) };
    case 'Mutasi & Rotasi': return { nm, mn: k.ket, sub: j(d.satkerBaru ? L('Satker baru: ', 'New unit: ') + d.satkerBaru : '', ef) };
    case 'Tugas Belajar & Internship': return { nm, mn: k.ket, sub: j(d.jurusan, d.negara, d.dari ? fmtBln(d.dari) + ' – ' + fmtBln(d.sampai) : '') };
    case 'Penghargaan Satker': return { nm, mn: k.ket, sub: j(d.penerbit, d.predikat, d.lingkup, d.berlakuSampai ? L('berlaku s.d. ', 'valid until ') + fmtD(d.berlakuSampai, true) : '') };
    default: return { nm, mn: k.ket, sub: j(d.pemberi, d.tanggal ? fmtD(d.tanggal, true) : '') };
  }
}
function kabarWA(k) {
  const st = kst(k.jenis), t = kabarTeks(k);
  return '🎉 *' + L('Kabar baik ARK', 'ARK good news') + '*\n\n' + EMO[st[0]] + ' ' + L(st[3], st[4]) + '\n*' + t.nm + '*\n' + t.mn + (t.sub ? '\n' + t.sub : '') + '\n\n' + L('Selamat! 👏', 'Congratulations! 👏') + WA_FOOT;
}
function kabarKomentar(k, refill) {
  const ta = el('textarea', { class: 'in', rows: '3', maxlength: '200', placeholder: L('Tulis komentarmu', 'Write your comment'), style: 'resize:none' });
  openSheet(close => {
    const kirim = el('button', { class: 'btn', onclick: () => busy(kirim, async () => {
      const teks = ta.value.trim();
      if (!teks) throw new Error(L('Tulis komentarmu dulu', 'Write your comment first'));
      S.feed = await api({ action: 'kabar_komentar', id: k.id, teks });
      close(); toast(L('Komentarmu terkirim', 'Comment sent')); refill();
    }) }, L('Kirim komentar', 'Send comment'));
    const daftar = (k.komentar || []).slice().reverse();
    return [el('h2', { class: 'h2' }, L('Komentar', 'Comments') + ' · ' + (k.komentar || []).length),
      daftar.length ? el('div', { class: 'stack', style: 'gap:10px;max-height:40vh;overflow:auto' }, daftar.map(c => el('div', { class: 'stack', style: 'gap:2px;padding:10px 12px;border-radius:14px;background:var(--pri-l)' }, el('b', { style: 'font-size:13px' }, c.nama), el('span', { style: 'font-size:13px;line-height:1.45' }, c.teks)))) : el('span', { class: 'hint' }, L('Belum ada komentar.', 'No comments yet.')),
      el('div', { class: 'field' }, el('span', { class: 'lbl' }, L('Komentarmu', 'Your comment')), ta), kirim];
  });
}
const KABAR_KIRIM = new Set();
function kabarCard(k, refill, preview) {
  const st = kst(k.jenis), t = kabarTeks(k);
  const self = !!k.nama && k.nama === S.me.nama;
  const baru = Array.isArray(k.komentar);
  const kom = (k.komentar || []), akhir = kom[kom.length - 1];
  const ikonKecil = (f, on) => el('img', { src: 'icons/' + f + '.png', alt: '', 'aria-hidden': 'true', style: 'width:20px;height:20px;object-fit:contain' + (on ? '' : ';filter:grayscale(1);opacity:.45') });
  const suka = k.sudah || self;
  const hati = el('button', { type: 'button', disabled: preview ? true : null, 'aria-pressed': k.sudah ? 'true' : 'false', 'aria-label': k.sudah ? L('Batal suka', 'Unlike') : L('Suka', 'Like'),
    style: 'display:flex;align-items:center;gap:6px;background:none;border:0;padding:6px 2px;cursor:pointer;font:inherit;font-size:13px;font-weight:800;color:' + (suka ? 'var(--pri-d)' : 'var(--muted2)') + ';min-height:40px',
    onclick: () => {
      if (self) { openSheet(close => [el('h2', { class: 'h2' }, L('Yang menyukai kabarmu', 'People who liked your news')), (k.dari || []).length ? el('div', { class: 'stack', style: 'gap:6px' }, k.dari.map(n => el('span', { style: 'font-size:14px;font-weight:700' }, n))) : el('span', { class: 'hint' }, L('Belum ada. Nanti muncul di sini.', 'Nobody yet. They will show here.')), el('button', { class: 'btn ghost', onclick: close }, L('Tutup', 'Close'))]); return; }
      if (k.sudah && !baru) return;
      if (KABAR_KIRIM.has(k.id)) return;
      // v3.9.14: hati dan jumlah langsung berubah, server diberi tahu di belakang layar
      const lama = { sudah: k.sudah, n: k.n || 0 };
      k.sudah = !lama.sudah; k.n = Math.max(0, lama.n + (k.sudah ? 1 : -1)); KABAR_KIRIM.add(k.id); refill();
      api({ action: lama.sudah ? 'kabar_batal' : 'kabar_ucap', id: k.id })
        .then(r => { if (r && Array.isArray(r.kabar)) S.feed = r; })
        .catch(e => { const x = ((S.feed && S.feed.kabar) || []).find(y => y.id === k.id) || k; x.sudah = lama.sudah; x.n = lama.n; toast(e.message || L('Belum tersimpan, coba lagi ya', 'Not saved yet, please try again'), true); })
        .finally(() => { KABAR_KIRIM.delete(k.id); refill(); });
    } }, ikonKecil('halloo-sapa-hati', suka), (k.n || 0) + L(' suka', ' likes'));
  const komBtn = preview || !baru ? null : el('button', { type: 'button', onclick: () => kabarKomentar(k, refill), style: 'display:flex;align-items:center;gap:6px;background:none;border:0;padding:6px 2px;cursor:pointer;font:inherit;font-size:13px;font-weight:800;color:var(--muted2);min-height:40px' }, ikonKecil('halloo-kecil-percakapan', true), kom.length + L(' komentar', kom.length === 1 ? ' comment' : ' comments'));
  return el('div', { style: `width:${preview ? '100%' : 'var(--kw,100%)'};box-sizing:border-box;border-radius:20px;padding:14px;background:#fff;border:1px solid var(--line);display:flex;flex-direction:column;gap:4px;flex:none` },
    el('div', { class: 'row', style: 'gap:8px;align-items:center' }, el('span', { style: `font-size:12px;font-weight:800;color:${st[2]};background:${st[1]};border-radius:99px;padding:3px 10px` }, EMO[st[0]] + ' ' + L(st[3], st[4]))),
    el('span', { style: 'font-size:13px;font-weight:700;color:#33425C;line-height:1.35;margin-top:4px' }, t.nm || '—'),
    el('span', { class: 'fr', style: 'font-size:17px;line-height:1.25' }, t.mn || '—'),
    t.sub ? el('span', { style: 'font-size:12px;color:var(--muted2);line-height:1.35' }, t.sub) : null,
    akhir ? el('button', { type: 'button', onclick: () => kabarKomentar(k, refill), style: 'margin-top:6px;text-align:left;border:0;cursor:pointer;font:inherit;background:var(--pri-l);border-radius:14px;padding:8px 12px;color:var(--ink);display:flex;flex-direction:column;gap:1px' },
      el('b', { style: 'font-size:12.5px' }, akhir.nama), el('span', { style: 'font-size:12.5px;line-height:1.4' }, akhir.teks),
      kom.length > 1 ? el('span', { style: 'font-size:12px;font-weight:800;color:var(--pri-d);margin-top:2px' }, L('Lihat semua komentar (', 'See all comments (') + kom.length + ')') : null) : null,
    el('div', { class: 'row', style: 'gap:14px;margin-top:auto;padding-top:6px;border-top:1px solid var(--line);align-items:center' }, hati, komBtn, el('span', { class: 'grow' }),
      preview ? null : el('span', { 'aria-hidden': 'true', style: 'width:1px;height:24px;background:var(--line)' }), preview ? null : waMini(() => waOpen(kabarWA(k)), null, 36)));
}

/* polling */
function pollBars(opsi, counts, mine) {
  const tot = counts.reduce((a, b) => a + b, 0) || 1;
  return el('div', { class: 'stack', style: 'gap:10px' }, opsi.map((o, i) => {
    const pc = Math.round(counts[i] * 100 / tot), me = (mine || []).includes(i);
    return el('div', { class: 'stack', style: 'gap:5px' },
      el('div', { class: 'between' }, el('span', { style: `font-size:14px;font-weight:${me ? 800 : 700}` }, o + (me ? ' ✓' : '')), el('b', { style: 'font-size:14px' }, pc + '% · ' + counts[i])),
      el('div', { 'aria-hidden': 'true', style: 'height:12px;border-radius:6px;background:#E6EEFA;overflow:hidden' }, el('div', { style: `width:${pc}%;height:100%;border-radius:6px;background:${me ? 'var(--pri)' : '#9DB8E8'}` })));
  }));
}
const pesertaTxt = p => p.includes('Semua') ? L('seluruh ARK', 'all of ARK') : p.join(' + ');
function pollWA(p, withRes) {
  let t = '🗳️ *' + L('Polling ARK', 'ARK poll') + '*' + (p.peserta && !p.peserta.includes('Semua') ? '\n👥 ' + L('Untuk ', 'For ') + pesertaTxt(p.peserta) : '') + '\n\n*' + p.q + '*\n';
  if (withRes && p.counts) { const tot = p.counts.reduce((a, b) => a + b, 0) || 1; t += p.opsi.map((o, i) => '• ' + o + ': ' + Math.round(p.counts[i] * 100 / tot) + '%').join('\n') + '\n👥 ' + p.total + L(' suara', ' votes'); }
  else t += p.opsi.map(o => '• ' + o).join('\n') + '\n\n' + L('Yuk ikut memilih di aplikasi Halloo LMSt, menu Info ARK. ⏳ Ditutup ', 'Vote in the Halloo LMSt app, Info ARK tab. ⏳ Closes ') + fmtD(p.selesai, true);
  return t + WA_FOOT;
}
function pollCard(p, redraw) {
  const sel = new Set();
  const canVote = p.buka && !p.pilihanku;
  let body;
  if (canVote) {
    const opts = el('div', { class: 'stack', style: 'gap:8px', role: p.multi ? 'group' : 'radiogroup', 'aria-label': p.q });
    const draw = () => opts.replaceChildren(...p.opsi.map((o, i) => el('button', { type: 'button', role: p.multi ? 'checkbox' : 'radio', 'aria-checked': sel.has(i) ? 'true' : 'false',
      style: `display:flex;align-items:center;gap:10px;min-height:48px;border-radius:14px;padding:10px 12px;text-align:left;font-family:inherit;font-size:14px;font-weight:700;cursor:pointer;color:var(--ink);background:#fff;border:${sel.has(i) ? '2px solid var(--pri)' : '1px solid var(--line)'}`,
      onclick: () => { if (!p.multi && !sel.has(i)) sel.clear(); sel.has(i) ? sel.delete(i) : sel.add(i); draw(); } },
      el('span', { 'aria-hidden': 'true', style: `width:20px;height:20px;flex:none;border-radius:${p.multi ? '6px' : '50%'};border:2px solid ${sel.has(i) ? 'var(--pri)' : '#9DB0CC'};background:${sel.has(i) ? 'var(--pri)' : '#fff'};box-shadow:inset 0 0 0 3px #fff` }), o)));
    draw();
    const b = el('button', { class: 'btn', onclick: () => busy(b, async () => { if (!sel.size) throw new Error(L('Pilih jawabanmu dulu', 'Pick an answer first')); S.feed = await api({ action: 'poll_vote', id: p.id, pilih: [...sel] }); toast(L('Pilihanmu tersimpan 🗳️', 'Vote saved 🗳️')); redraw(); }) }, L('Kirim pilihan', 'Submit vote'));
    body = [opts, p.multi ? el('span', { class: 'hint' }, L('Boleh pilih lebih dari satu', 'You may pick more than one')) : null, b];
  } else if (p.counts) body = [pollBars(p.opsi, p.counts, p.pilihanku), el('span', { class: 'hint' }, '👥 ' + p.total + L(' suara', ' votes') + (p.anonim ? L(' · anonim', ' · anonymous') : ''))];
  else body = [el('div', { class: 'note blue' }, '✅', el('span', {}, p.pilihanku ? L('Pilihanmu tersimpan. Hasil tampil setelah polling ditutup.', 'Vote saved. Results show after the poll closes.') : L('Polling sudah ditutup.', 'Poll closed.')))];
  return el('div', { class: 'card', style: 'background:linear-gradient(160deg,#EAF1FF,#F1ECFF);border-color:#D5E3FB' },
    el('div', { class: 'between' }, pill(EMO.poll + ' Polling', '#fff', '#304B9B'), el('span', { class: 'small' }, p.buka ? '⏳ ' + L('ditutup ', 'closes ') + fmtD(p.selesai, true) : '🔒 ' + L('Sudah ditutup', 'Closed'))),
    el('span', { class: 'fr', style: 'font-size:17px;line-height:1.3' }, p.q), ...nn(body),
    el('div', { class: 'between' }, el('span', { class: 'small' }, L('Untuk ', 'For ') + pesertaTxt(p.peserta)), waMini(() => waOpen(pollWA(p, !!p.counts)))));
}

/* event */
function evTanggal(e) {
  const a = e.mulai, b = e.sampai || e.mulai;
  const tg = a === b ? fmtD(a, true) : a.slice(0, 7) === b.slice(0, 7) ? (+a.slice(8)) + '–' + fmtD(b, true) : fmtD(a) + ' – ' + fmtD(b, true);
  return tg + (e.jamMulai ? ' · ' + e.jamMulai.replace(':', '.') + (e.jamSelesai ? '–' + e.jamSelesai.replace(':', '.') : '') : '');
}
function evHari(e) { const d = dparse(e.mulai); return Math.round((d - dparse(todayISO())) / 864e5); }
function eventWA(e) {
  const j = evJ(e.jenis);
  return EMO[j[2]] + ' *' + e.nama + '*\n' + L(j[0], j[1]) + '\n\n📅 ' + evTanggal(e) + (e.lokasi ? '\n📍 ' + e.lokasi : '') + (e.dress ? '\n👔 Dress code: ' + e.dress : '') + (e.link ? '\n🔗 ' + e.link : '') + (e.ket ? '\n\n' + e.ket : '') + WA_FOOT;
}
function icsEvent(e) {
  const d = s => s.replace(/-/g, '');
  const esc = s => String(s || '').replace(/[\\,;]/g, m => '\\' + m).replace(/\n/g, '\\n');
  const end = new Date(dparse(e.sampai || e.mulai).getTime() + 864e5);
  const endS = end.getFullYear() + pad(end.getMonth() + 1) + pad(end.getDate());
  const start = e.jamMulai ? 'DTSTART;TZID=Asia/Jakarta:' + d(e.mulai) + 'T' + e.jamMulai.replace(':', '') + '00' : 'DTSTART;VALUE=DATE:' + d(e.mulai);
  const fin = e.jamMulai ? 'DTEND;TZID=Asia/Jakarta:' + d(e.sampai || e.mulai) + 'T' + (e.jamSelesai || e.jamMulai).replace(':', '') + '00' : 'DTEND;VALUE=DATE:' + endS;
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//LMSt ARK//Kalender Event//ID', 'BEGIN:VEVENT', 'UID:' + e.id + '@lmst-ark', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z', start, fin,
    'SUMMARY:' + esc(e.nama), e.lokasi ? 'LOCATION:' + esc(e.lokasi) : '', e.link ? 'URL:' + e.link : '', 'DESCRIPTION:' + esc([e.jenis, e.dress ? 'Dress code: ' + e.dress : '', e.ket].filter(Boolean).join(' · ')), 'END:VEVENT', 'END:VCALENDAR'].filter(Boolean).join('\r\n');
  const a = el('a', { href: URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })), download: (e.nama || 'event').replace(/[^\w\- ]+/g, '').slice(0, 40) + '.ics' });
  document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
}
function evDateBox(e) {
  const j = evJ(e.jenis), a = e.mulai, b = e.sampai || a;
  const top = a === b ? String(+a.slice(8)) : a.slice(0, 7) === b.slice(0, 7) ? (+a.slice(8)) + '–' + (+b.slice(8)) : String(+a.slice(8));
  return el('span', { style: `width:56px;min-height:58px;border-radius:15px;background:${j[3]};display:flex;flex-direction:column;align-items:center;justify-content:center;flex:none` },
    el('span', { class: 'fr', style: 'font-size:' + (top.length > 3 ? 16 : 21) + 'px;line-height:1.05' }, top), el('span', { style: 'font-size:10.5px;font-weight:800;color:var(--muted2)' }, BULAN[LANG][+a.slice(5, 7) - 1].toUpperCase()));
}
function evItem(e, onclick) {
  const j = evJ(e.jenis), h = evHari(e);
  const when = h === 0 ? L('Hari ini', 'Today') : h === 1 ? L('Besok', 'Tomorrow') : h > 1 && h <= 60 ? h + L(' hari lagi', ' days to go') : '';
  return el('div', { class: 'item', style: 'align-items:center;cursor:default' }, evDateBox(e),
    el('button', { style: 'all:unset;cursor:pointer;flex:1;min-width:0;display:flex;flex-direction:column;gap:2px', onclick: onclick || (() => evSheet(e)) },
      el('b', { style: 'font-size:14.5px;line-height:1.3' }, e.nama),
      el('span', { class: 'hint', style: 'font-size:12.5px' }, EMO[j[2]] + ' ' + L(j[0], j[1]) + (e.lokasi ? ' · 📍 ' + e.lokasi : '') + (e.dress ? ' · 👔 ' + e.dress : '')),
      when ? el('span', { style: 'align-self:flex-start;font-size:11px;font-weight:800;color:var(--butter-d);background:var(--butter);border-radius:99px;padding:2px 8px;margin-top:2px' }, '⏳ ' + when) : null),
    el('button', { class: 'iconbtn', 'aria-label': L('Tambahkan ke kalender HP: ', 'Add to phone calendar: ') + e.nama, style: 'background:var(--pri-l);border-color:var(--pri-l);font-size:18px', onclick: () => icsEvent(e) }, '📲'));
}
function evSheet(e) {
  const j = evJ(e.jenis);
  openSheet(close => [
    el('div', { class: 'row', style: 'gap:12px' }, evDateBox(e), el('div', { class: 'grow stack', style: 'gap:2px' }, el('span', { class: 'fr', style: 'font-size:19px;line-height:1.2' }, e.nama), el('span', { class: 'hint' }, EMO[j[2]] + ' ' + L(j[0], j[1])))),
    el('div', { style: 'display:flex;flex-direction:column' }, kv('📅 ' + L('Waktu', 'When'), evTanggal(e)), e.lokasi ? kv('📍 ' + L('Lokasi', 'Venue'), e.lokasi) : null, e.dress ? kv('👔 Dress code', e.dress) : null, e.satker ? kv('🏛️ ' + L('Penyelenggara', 'Host'), e.satker) : null),
    e.ket ? el('div', { class: 'note blue', style: 'white-space:pre-line' }, e.ket) : null,
    e.link ? el('a', { class: 'btn line', href: e.link, target: '_blank', rel: 'noopener', style: 'text-decoration:none' }, '🔗 ' + L('Buka link', 'Open link')) : null,
    el('div', { class: 'row', style: 'gap:8px' }, el('button', { class: 'btn', style: 'flex:1', onclick: () => icsEvent(e) }, '📲 ' + L('Ke kalender HP', 'To phone calendar')), el('button', { class: 'btn wa', style: 'flex:1', onclick: () => waOpen(eventWA(e)) }, lic('wa', 20), 'WhatsApp')),
    el('button', { class: 'btn line', onclick: close }, L('Tutup', 'Close'))]);
}

function feedSections(box) {
  const draw = () => {
    const f = S.feed;
    if (!f) { box.replaceChildren(); return; }
    const kab = f.kabar || [], polls = f.poll || [];
    const up = (f.event || []).filter(e => (e.sampai || e.mulai) >= todayISO()).slice(0, 2);
    box.replaceChildren(...nn(
      polls.length ? el('div', { class: 'stack', style: 'gap:8px' }, el('span', { class: 'sec' }, EMO.poll + ' Polling'), polls.map(p => pollCard(p, draw))) : null,
      kab.length ? el('div', { class: 'stack', style: 'gap:8px' }, el('span', { class: 'sec' }, '🎉 ' + L('Kabar baik', 'Good news')),
        el('div', { class: 'carousel', style: '--kw:' + (kab.length > 1 ? 'calc(100% - 26px)' : '100%') }, kab.map(k => kabarCard(k, draw))),
        kab.some(k => k.jenis === 'Ulang tahun') ? el('span', { class: 'small' }, '🎂 ' + L('Ucapan ulang tahun hanya untuk pegawai yang setuju · atur di menu Saya', 'Birthdays show only for staff who agreed · set it in Me')) : null) : null,
      el('div', { class: 'stack', style: 'gap:8px' },
        el('div', { class: 'between' }, el('span', { class: 'sec' }, '🎪 ' + L('Event ARK terdekat', 'Upcoming ARK events')), el('button', { class: 'btn soft sm', onclick: () => go('kalender') }, '📅 ' + L('Kalender', 'Calendar'))),
        up.length ? up.map(e => evItem(e)) : el('button', { class: 'card', style: 'padding:14px;text-align:left;cursor:pointer;font-family:inherit;color:var(--ink)', onclick: () => go('kalender') }, el('span', { class: 'hint' }, L('Belum ada event terjadwal. Buka kalender ›', 'No upcoming events yet. Open calendar ›'))))));
  };
  draw();
  loadFeed().then(() => { if (box.isConnected) draw(); }).catch(() => {});
}

function kalenderScreen() {
  const ym = S.p.ym || todayISO().slice(0, 7);
  const fj = S.p.j || '';
  const box = el('div', { class: 'stack', style: 'gap:14px' }, loadingBox());
  const fill = () => {
    const all = ((S.feed && S.feed.event) || []).filter(e => !fj || e.jenis === fj);
    const [y, m] = ym.split('-').map(Number);
    const first = new Date(y, m - 1, 1), days = new Date(y, m, 0).getDate(), lead = (first.getDay() + 6) % 7;
    const iso = dd => y + '-' + pad(m) + '-' + pad(dd);
    const on = dd => all.filter(e => e.mulai <= iso(dd) && iso(dd) <= (e.sampai || e.mulai));
    const sel = S.p.d && S.p.d.slice(0, 7) === ym ? S.p.d : '';
    const shift = n => { const d = new Date(y, m - 1 + n, 1); go('kalender', { ym: d.getFullYear() + '-' + pad(d.getMonth() + 1), j: fj }, true); };
    const cells = [];
    for (let i = 0; i < lead; i++) cells.push(el('span'));
    for (let dd = 1; dd <= days; dd++) {
      const ev = on(dd), isSel = sel === iso(dd), isToday = iso(dd) === todayISO(), wk = (lead + dd - 1) % 7 >= 5;
      cells.push(el('button', { 'aria-label': dd + ' ' + BULAN_PANJANG[LANG][m - 1] + (ev.length ? ', ' + ev.map(e => e.nama).join(', ') : ''), 'aria-pressed': isSel ? 'true' : 'false',
        onclick: () => go('kalender', { ym, j: fj, d: isSel ? '' : iso(dd) }, true),
        style: `min-height:46px;border:${isToday && !isSel ? '1.5px solid var(--pri)' : '0'};border-radius:13px;background:${isSel ? 'var(--pri)' : ev.length ? '#F2F7FE' : 'transparent'};color:${isSel ? '#fff' : wk ? 'var(--muted)' : 'var(--ink)'};font-weight:${ev.length || isToday ? 800 : 600};font-size:14px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font-family:inherit;padding:0` },
        el('span', {}, dd), el('span', { style: 'display:flex;gap:2px;height:6px' }, ev.slice(0, 3).map(e => el('i', { style: `width:6px;height:6px;border-radius:9px;background:${isSel ? '#fff' : evJ(e.jenis)[4]}` })))));
    }
    const list = sel ? all.filter(e => e.mulai <= sel && sel <= (e.sampai || e.mulai)) : all.filter(e => e.mulai.slice(0, 7) <= ym && (e.sampai || e.mulai).slice(0, 7) >= ym);
    box.replaceChildren(...nn(
      el('div', { class: 'card', style: 'padding:10px 10px 12px;gap:6px' },
        el('div', { class: 'between' }, el('button', { class: 'iconbtn', 'aria-label': L('Bulan sebelumnya', 'Previous month'), onclick: () => shift(-1) }, lic('back')),
          el('h2', { class: 'fr', style: 'font-size:19px' }, BULAN_PANJANG[LANG][m - 1] + ' ' + y),
          el('button', { class: 'iconbtn', 'aria-label': L('Bulan berikutnya', 'Next month'), onclick: () => shift(1) }, lic('chev'))),
        el('div', { style: 'display:grid;grid-template-columns:repeat(7,minmax(0,1fr));text-align:center;font-size:11.5px;font-weight:800;color:var(--muted)' }, (LANG === 'en' ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] : ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']).map(x => el('span', { style: 'padding:4px 0' }, x))),
        el('div', { style: 'display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:2px' }, cells),
        ym !== todayISO().slice(0, 7) ? el('button', { class: 'btn line sm', style: 'align-self:center', onclick: () => go('kalender', { j: fj }, true) }, L('Kembali ke bulan ini', 'Back to this month')) : null),
      el('div', { class: 'between' }, el('span', { class: 'sec' }, sel ? '📅 ' + fmtD(sel, true) : '🎪 ' + L('Event ', 'Events in ') + BULAN_PANJANG[LANG][m - 1]), el('span', { class: 'small' }, list.length + ' event')),
      list.length ? el('div', { class: 'list' }, list.map(e => evItem(e))) : el('div', { class: 'empty' }, '🗓️', sel ? L('Tidak ada event di tanggal ini.', 'No events on this day.') : L('Belum ada event bulan ini.', 'No events this month yet.')),
      el('span', { class: 'hint', style: 'text-align:center' }, L('Kalender ini khusus event ARK, bukan jadwal rapat. Diisi oleh tim LMSt ARK.', 'ARK events only, not meetings. Maintained by the LMSt ARK team.'))));
  };
  if (S.feed) fill();
  loadFeed().then(() => { if (S.screen === 'kalender') fill(); }).catch(e => toast(e.message, true));
  return shell([
    el('div', { class: 'top' }, backBtn(), el('div', { class: 'grow stack', style: 'gap:0' }, el('h1', { class: 'h1', style: 'font-size:23px' }, L('Kalender Event ARK', 'ARK Event Calendar') + ' 🎪'), el('span', { class: 'hint' }, L('Event, konsinyering, budaya, dan perayaan', 'Events, retreats, culture and celebrations')))),
    el('div', { class: 'tabs', role: 'group', 'aria-label': L('Jenis event', 'Event type') }, [['', L('Semua', 'All'), '']].concat(EV_JENIS.map(j => [j[0], L(j[0], j[1]), EMO[j[2]]])).map(([k, t, e]) => el('button', { class: 'tab' + (fj === k ? ' on' : ''), 'aria-pressed': fj === k ? 'true' : 'false', onclick: () => go('kalender', { ym, j: k }, true) }, (e ? e + ' ' : '') + t))),
    box
  ], 'ark');
}

/* izin: hanya ulang tahun */
function izinScreen() {
  const box = el('div', { class: 'stack', style: 'gap:14px' }, loadingBox());
  const Z = S.p.Z;
  const fill = () => {
    const tg = Z.tgl ? Z.tgl.split('-') : ['', ''];
    const selT = el('select', { class: 'in', id: 'utgl', onchange: e => { Z.tgl = e.target.value + '-' + (Z.tgl.split('-')[1] || ''); } }, el('option', { value: '' }, L('Tanggal', 'Day')), Array.from({ length: 31 }, (_, i) => el('option', { value: pad(i + 1), selected: tg[0] === pad(i + 1) }, i + 1)));
    const selB = el('select', { class: 'in', id: 'ubln', onchange: e => { Z.tgl = (Z.tgl.split('-')[0] || '') + '-' + e.target.value; } }, el('option', { value: '' }, L('Bulan', 'Month')), BULAN_PANJANG[LANG].map((b, i) => el('option', { value: pad(i + 1), selected: tg[1] === pad(i + 1) }, b)));
    const save = el('button', { class: 'btn', onclick: () => busy(save, async () => {
      const r = await api({ action: 'izin_simpan', ultah: Z.ultah, tgl: Z.ultah ? Z.tgl : '', penghargaan: false, promosi: false });
      S.p.Z = Object.assign({}, r.izin); S.feed = null; toast(L('Pengaturan tersimpan', 'Settings saved')); history.back();
    }) }, L('Simpan', 'Save'));
    box.replaceChildren(
      el('div', { class: 'list' },
        el('label', { class: 'item', style: 'align-items:center;cursor:pointer' }, ic('ultah', '#E8EEFC', 'sm'),
          el('div', { class: 'grow stack', style: 'gap:1px' }, el('b', { style: 'font-size:14.5px' }, L('Ucapan ulang tahun', 'Birthday wishes')), el('span', { class: 'hint' }, L('Tampil di Info ARK pada hari-H saja. Hanya tanggal dan bulan, tanpa tahun.', 'Shown in ARK Info on the day only. Day and month, no year.'))),
          el('input', { type: 'checkbox', role: 'switch', checked: Z.ultah, 'aria-label': L('Ucapan ulang tahun', 'Birthday wishes'), style: 'width:24px;height:24px;accent-color:#5678D5;flex:none', onchange: e => { Z.ultah = e.target.checked; fill(); } })),
        Z.ultah ? el('div', { class: 'grid2', style: 'padding:0 4px' }, el('div', { class: 'field' }, el('label', { class: 'lbl', for: 'utgl' }, L('Tanggal', 'Day')), selT), el('div', { class: 'field' }, el('label', { class: 'lbl', for: 'ubln' }, L('Bulan', 'Month')), selB)) : null),
      el('div', { class: 'note blue' }, '💡', el('span', {}, L('Ucapan ulang tahun mati sampai kamu sendiri menyalakannya. Kabar karier dan penghargaan diumumkan oleh tim LMSt ARK.', 'Birthday wishes stay off until you turn them on. Career news and awards are announced by the LMSt ARK team.'))),
      save);
  };
  if (Z) fill();
  else api({ action: 'izin_get' }).then(r => { S.p.Z = Object.assign({}, r.izin); if (S.screen === 'izin') render(); }).catch(e => toast(e.message, true));
  return shell([el('div', { class: 'top' }, backBtn()), el('h1', { class: 'h1', style: 'font-size:24px' }, L('Ulang tahun', 'Birthday') + ' 🎂'),
    el('p', { class: 'hint', style: 'margin:-6px 0 0;font-size:13.5px' }, L('Kamu yang menentukan apakah ulang tahunmu tampil di Info ARK.', 'You decide whether your birthday shows in ARK Info.')), box], 'saya');
}

/* Kelola Kabar, Event & Polling (tim LMSt ARK) */
function kelolaArkScreen() {
  const tab = S.p.tab || 'event';
  const box = el('div', { class: 'stack', style: 'gap:14px' }, loadingBox());
  const today = todayISO();
  const act = (label, color, fn) => el('button', { style: `border:0;background:none;color:${color};font-weight:800;font-size:12.5px;cursor:pointer;padding:6px 0;min-height:32px`, onclick: fn }, label);
  const inpOf = (obj, k, type, lb, extra, on) => { const id = 'ka_' + k; return el('div', { class: 'field' }, el('label', { class: 'lbl', for: id }, lb), el(type === 'long' ? 'textarea' : 'input', Object.assign({ id, class: 'in', type: type === 'long' ? null : type, rows: type === 'long' ? 3 : null, value: obj[k] || '', oninput: e => { obj[k] = e.target.value; on && on(); }, onchange: e => { obj[k] = e.target.value; on && on(); } }, extra || {}))); };
  const opt = t => el('span', {}, t, el('span', { style: 'font-weight:600;color:var(--muted)' }, ' (' + L('opsional', 'optional') + ')'));
  const chipsOf = (list, cur, onpick, cols) => el('div', { class: 'chips', role: 'group', style: `grid-template-columns:repeat(${cols || 2},minmax(0,1fr))` }, list.map(([v, t]) => { const on = Array.isArray(cur) ? cur.includes(v) : cur === v; return el('button', { type: 'button', class: 'chipbtn' + (on ? ' on' : ''), 'aria-pressed': on ? 'true' : 'false', onclick: () => onpick(v) }, (Array.isArray(cur) && on ? '✓ ' : '') + t); }));
  const selOf = (obj, k, lb, options) => { const id = 'ka_' + k; return el('div', { class: 'field' }, el('label', { class: 'lbl', for: id }, lb), el('select', { class: 'in', id, onchange: e => { obj[k] = e.target.value; fill(); } }, el('option', { value: '' }, L('Pilih', 'Choose')), options.map(([v, t]) => el('option', { value: v, selected: String(obj[k] || '') === String(v) }, t)))); };
  const stOf = (a, b) => b < today ? [L('Selesai', 'Ended'), '#EEF1F8', '#56617E'] : a > today ? [L('Terjadwal', 'Scheduled'), '#DCE7FA', '#304B9B'] : [L('Tayang', 'Live'), '#DCE7FA', '#304B9B'];
  const fill = () => {
    const K = S.kelola; if (!K) return;
    if (tab === 'event') {
      const F = S.p.F || (S.p.F = { id: '', jenis: 'Event flagship', nama: '', mulai: today, sampai: today, jamMulai: '', jamSelesai: '', lokasi: '', satker: 'Seluruh ARK', ket: '', tiket: '', link: '', dress: '' });
      const save = el('button', { class: 'btn', onclick: () => busy(save, async () => { S.kelola = await api(Object.assign({ action: 'event_save' }, F, { judul: F.nama })); S.feed = null; S.p.F = null; toast(L('Event tersimpan di kalender', 'Event saved')); go('kelolaark', { tab }, true); }) }, F.id ? L('Simpan perubahan', 'Save changes') : '📅 ' + L('Masukkan ke kalender', 'Add to calendar'));
      const list = K.event.slice().reverse();
      box.replaceChildren(
        el('div', { class: 'card', style: 'gap:14px' },
          el('span', { class: 'fr', style: 'font-size:18px' }, F.id ? L('Ubah event', 'Edit event') : L('Event baru', 'New event')),
          F.tiket ? el('div', { class: 'note blue', style: 'font-size:12.5px' }, '🎫', el('span', {}, L('Diisi dari tiket ', 'Prefilled from ticket ') + F.tiket + L('. Periksa lagi sebelum disimpan.', '. Check before saving.'))) : null,
          el('div', { class: 'field' }, el('span', { class: 'lbl' }, L('Jenis event', 'Event type')), chipsOf(EV_JENIS.map(j => [j[0], EMO[j[2]] + ' ' + L(j[0], j[1])]), F.jenis, v => { F.jenis = v; fill(); })),
          inpOf(F, 'nama', 'text', L('Nama kegiatan', 'Event name'), { maxlength: '120', placeholder: L('Misalnya Hakordia 2026', 'E.g. Anti-Corruption Day 2026') }),
          el('div', { class: 'grid2' }, inpOf(F, 'mulai', 'date', L('Dari tanggal', 'From')), inpOf(F, 'sampai', 'date', L('Sampai tanggal', 'Until'))),
          el('div', { class: 'grid2' }, inpOf(F, 'jamMulai', 'time', opt(L('Jam mulai', 'Start'))), inpOf(F, 'jamSelesai', 'time', opt(L('Jam selesai', 'End')))),
          inpOf(F, 'lokasi', 'text', L('Lokasi', 'Venue'), { maxlength: '150' }),
          selOf(F, 'satker', L('Penyelenggara', 'Host'), ['Seluruh ARK', 'Depkom ARK', 'DPAI', 'DRPK', 'DPIK', 'LMSt ARK'].map(s => [s, s])),
          inpOf(F, 'dress', 'text', opt('👔 Dress code'), { maxlength: '100', placeholder: L('Misalnya batik, nuansa putih', 'E.g. batik, all white') }),
          inpOf(F, 'link', 'url', opt('🔗 Link'), { placeholder: 'https://…' }),
          inpOf(F, 'ket', 'long', opt(L('Keterangan untuk pegawai', 'Notes for staff')), { maxlength: '500', placeholder: L('Misalnya cara daftar, susunan acara', 'E.g. how to join, agenda') }),
          save, F.id || F.tiket ? el('button', { class: 'btn line', onclick: () => { S.p.F = null; go('kelolaark', { tab }, true); } }, L('Batal', 'Cancel')) : null),
        el('div', { class: 'card', style: 'gap:4px' }, el('span', { class: 'sec' }, L('Event di kalender', 'Calendar events') + ' (' + list.length + ')'),
          list.length ? list.slice(0, 40).map((e, n) => el('div', { style: 'display:flex;gap:12px;align-items:center;padding:10px 0;' + (n ? 'border-top:1px solid var(--line)' : '') }, evDateBox(e),
            el('div', { class: 'grow stack', style: 'gap:1px' }, el('b', { style: 'font-size:14px' }, e.nama), el('span', { class: 'hint' }, EMO[evJ(e.jenis)[2]] + ' ' + evTanggal(e) + ((e.sampai || e.mulai) < today ? L(' · selesai', ' · past') : ''))),
            el('div', { class: 'stack', style: 'gap:0;align-items:flex-end' }, act(L('Ubah', 'Edit'), 'var(--pri)', () => { S.p.F = Object.assign({}, e); go('kelolaark', { tab, F: S.p.F }, true); }),
              act(L('Hapus', 'Delete'), 'var(--rose-d)', () => busy(null, async () => { S.kelola = await api({ action: 'event_hapus', id: e.id }); S.feed = null; toast(L('Event dihapus', 'Event removed')); fill(); }))))) : el('span', { class: 'hint', style: 'padding:8px 0' }, L('Belum ada event.', 'No events yet.'))));
    } else if (tab === 'kabar') {
      const F = S.p.K || (S.p.K = { id: '', jenis: 'Promosi Jabatan', nama: '', satker: '', detail: {}, mulai: today, sampai: isoPlus(6) });
      const D = F.detail || (F.detail = {});
      const prevBox = el('div');
      const build = () => {
        let ket = '', satker = '';
        if (F.jenis === 'Kenaikan Pangkat') { const g = GRADES.filter(x => String(x[0]) === String(D.grade))[0]; ket = g ? g[1] : ''; if (g) D.level = g[2]; satker = D.satker; }
        else if (F.jenis === 'Promosi Jabatan') { ket = D.jabatan || ''; satker = D.satker; }
        else if (F.jenis === 'Mutasi & Rotasi') { ket = D.jabatan || ''; }
        else if (F.jenis === 'Tugas Belajar & Internship') { ket = [D.skim, D.univ].filter(Boolean).join(' · '); }
        else ket = D.judul || '';
        return { ket, satkerShow: F.jenis === 'Penghargaan Satker' ? (D.satkers || []).join(', ') : (satker || F.satker || '') };
      };
      const drawPrev = () => { const b = build(); prevBox.replaceChildren(kabarCard({ jenis: F.jenis, nama: F.nama || L('[Nama pegawai]', '[Employee]'), ket: b.ket, satker: b.satkerShow, detail: D, n: 0 }, () => {}, true)); };
      const sugg = el('div', { class: 'sugg', hidden: true });
      let tmr;
      const nameIn = el('input', { id: 'ka_nama', class: 'in', type: 'search', autocomplete: 'off', value: F.nama, placeholder: L('Ketik nama pegawai', 'Type a name'), oninput: () => {
        F.nama = ''; clearTimeout(tmr); const q = nameIn.value.trim(); if (q.length < 2) { sugg.hidden = true; return; }
        tmr = setTimeout(async () => { try { const r = await api({ action: 'cari_rekan', q }); sugg.replaceChildren(...r.hasil.map(h => el('button', { type: 'button', onclick: () => { F.nama = h.nama; F.satker = h.satker; nameIn.value = h.nama; sugg.hidden = true; if (!D.satker) D.satker = h.satker; fill(); } }, h.nama, el('span', { class: 'small' }, h.satker)))); sugg.hidden = !r.hasil.length; } catch (e) { toast(e.message, true); } }, 250);
      } });
      const di = (k, type, lb, extra) => inpOf(D, k, type, lb, extra, drawPrev);
      const satSel = (k, lb) => el('div', { class: 'field' }, el('label', { class: 'lbl', for: 'ka_' + k }, lb), el('select', { class: 'in', id: 'ka_' + k, onchange: e => { D[k] = e.target.value; drawPrev(); } }, el('option', { value: '' }, L('Pilih', 'Choose')), SATKER_PEG.map(s => el('option', { value: s, selected: D[k] === s }, s))));
      let fields = [];
      const isSat = F.jenis === 'Penghargaan Satker';
      const pegField = isSat ? null : el('div', { class: 'field' }, el('label', { class: 'lbl', for: 'ka_nama' }, L('Nama pegawai', 'Employee')), nameIn, sugg);
      if (F.jenis === 'Kenaikan Pangkat') fields = [
        el('div', { class: 'field' }, el('label', { class: 'lbl', for: 'ka_grade' }, L('Pangkat baru', 'New rank')), el('select', { class: 'in', id: 'ka_grade', onchange: e => { D.grade = e.target.value; drawPrev(); } }, el('option', { value: '' }, L('Pilih grade', 'Choose grade')), GRADES.map(g => el('option', { value: g[0], selected: String(D.grade) === String(g[0]) }, 'Grade ' + g[0] + ' · ' + g[1] + ' (' + g[2] + ')')))),
        satSel('satker', 'Satker'), di('efektif', 'date', L('Tanggal efektif', 'Effective date'))];
      else if (F.jenis === 'Promosi Jabatan') fields = [
        el('div', { class: 'field' }, el('span', { class: 'lbl' }, L('Level jabatan baru', 'New level')), chipsOf(['L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7'].map(l => [l, l]), D.level, v => { D.level = v; fill(); }, 4)),
        di('jabatan', 'text', L('Nama jabatan baru', 'New position'), { maxlength: '120', placeholder: L('Misalnya Deputi Direktur Manajemen Risiko', 'E.g. Deputy Director') }),
        di('satker', 'text', L('Satker tujuan', 'Destination unit'), { maxlength: '80', placeholder: L('Ketik nama satker, boleh di luar ARK', 'Type the unit, may be outside ARK') }), di('efektif', 'date', L('Tanggal efektif', 'Effective date'))];
      else if (F.jenis === 'Mutasi & Rotasi') fields = [
        di('jabatan', 'text', L('Jabatan baru', 'New position'), { maxlength: '120' }), di('satkerBaru', 'text', L('Satker baru', 'New unit'), { maxlength: '80', placeholder: L('Ketik nama satker, boleh di luar ARK', 'Type the unit, may be outside ARK') }), di('efektif', 'date', L('Tanggal efektif', 'Effective date'))];
      else if (F.jenis === 'Tugas Belajar & Internship') fields = [
        el('div', { class: 'field' }, el('span', { class: 'lbl' }, L('Jenis tugas belajar / internship', 'Programme type')), chipsOf(SKIM.map(s => [s, s]), D.skim, v => { D.skim = v; fill(); })),
        di('negara', 'text', L('Negara', 'Country'), { maxlength: '60' }), di('univ', 'text', L('Universitas / lembaga', 'University / institution'), { maxlength: '120' }), di('jurusan', 'text', L('Jurusan / program', 'Major / programme'), { maxlength: '120' }),
        el('div', { class: 'grid2' }, di('dari', 'month', L('Penugasan dari', 'From')), di('sampai', 'month', L('Sampai', 'Until')))];
      else if (F.jenis === 'Penghargaan Pegawai') fields = [
        di('judul', 'text', L('Nama penghargaan', 'Award'), { maxlength: '120', placeholder: L('Misalnya Juara 1 Lomba Inovasi OJK', 'E.g. 1st place, OJK Innovation Award') }), di('pemberi', 'text', opt(L('Pemberi penghargaan', 'Awarded by')), { maxlength: '120' }), di('tanggal', 'date', opt(L('Tanggal', 'Date')))];
      else fields = [
        di('judul', 'text', L('Nama penghargaan / sertifikasi', 'Award / certification'), { maxlength: '120', placeholder: L('Misalnya Tersertifikasi ISO 9001:2015', 'E.g. ISO 9001:2015 certified') }),
        el('div', { class: 'field' }, el('span', { class: 'lbl' }, L('Satker (boleh lebih dari satu)', 'Units (pick one or more)')), chipsOf(SATKER_KABAR.map(s => [s, s]), D.satkers || [], v => { const a = D.satkers || (D.satkers = []); const i = a.indexOf(v); i >= 0 ? a.splice(i, 1) : a.push(v); fill(); })),
        di('penerbit', 'text', L('Lembaga penerbit', 'Issued by'), { maxlength: '120' }), di('lingkup', 'text', opt(L('Ruang lingkup', 'Scope')), { maxlength: '150' }), di('predikat', 'text', opt(L('Predikat / nilai maturitas', 'Rating / maturity level')), { maxlength: '80' }),
        el('div', { class: 'grid2' }, di('berlakuDari', 'date', opt(L('Berlaku dari', 'Valid from'))), di('berlakuSampai', 'date', opt(L('Sampai', 'Until'))))];
      const save = el('button', { class: 'btn', onclick: () => busy(save, async () => {
        const b = build();
        if (!isSat && !F.nama) throw new Error(L('Pilih nama pegawai dari daftar', 'Pick a name from the list'));
        if (!b.ket) throw new Error(L('Lengkapi isian utamanya dulu', 'Fill in the main field first'));
        S.kelola = await api({ action: 'kabar_save', id: F.id, jenis: F.jenis, pegawai: F.nama, ket: b.ket, detail: D, mulai: F.mulai, sampai: F.sampai });
        S.feed = null; S.p.K = null; toast(L('Kabar tersimpan', 'Saved')); go('kelolaark', { tab }, true);
      }) }, F.id ? L('Simpan perubahan', 'Save changes') : '🎉 ' + L('Simpan kabar', 'Save news'));
      drawPrev();
      box.replaceChildren(
        el('div', { class: 'card', style: 'gap:14px' },
          el('span', { class: 'fr', style: 'font-size:18px' }, F.id ? L('Ubah kabar', 'Edit news') : L('Kabar baik baru', 'New good news')),
          el('div', { class: 'field' }, el('span', { class: 'lbl' }, L('Jenis kabar', 'Type')), chipsOf(KAB_JENIS.map(j => [j, EMO[kst(j)[0]] + ' ' + L(j, kst(j)[4])]), F.jenis, v => { if (v !== F.jenis) { F.jenis = v; F.detail = {}; if (F.satker) F.detail.satker = F.satker; } fill(); })),
          pegField, ...fields,
          el('div', { class: 'grid2' }, inpOf(F, 'mulai', 'date', L('Tampil mulai', 'Show from')), inpOf(F, 'sampai', 'date', L('Sampai', 'Until'))),
          el('div', { class: 'note blue', style: 'font-size:12.5px' }, '✅', el('span', {}, L('Tidak perlu izin pegawai. Yang perlu izin hanya ucapan ulang tahun, yang tampil otomatis.', 'No consent needed. Only birthdays need consent, and they appear automatically.'))),
          el('div', { class: 'stack', style: 'gap:6px' }, el('span', { class: 'lbl' }, '👀 ' + L('Begini tampilannya di Info ARK', 'Preview in ARK Info')), el('div', { style: 'border:2px dashed #BFD3F5;border-radius:22px;padding:8px' }, prevBox)),
          save, F.id ? el('button', { class: 'btn line', onclick: () => { S.p.K = null; go('kelolaark', { tab }, true); } }, L('Batal', 'Cancel')) : null),
        el('div', { class: 'card', style: 'gap:4px' }, el('span', { class: 'sec' }, L('Kabar yang ada', 'Current news')),
          K.kabar.length ? K.kabar.slice(0, 40).map((k, n) => { const s = stOf(k.mulai, k.sampai), t = kabarTeks(k), st = kst(k.jenis); return el('div', { style: 'display:flex;gap:12px;align-items:center;padding:10px 0;' + (n ? 'border-top:1px solid var(--line)' : '') },
            el('span', { style: `width:40px;height:40px;border-radius:13px;background:${st[1]};display:flex;align-items:center;justify-content:center;font-size:20px;flex:none` }, EMO[st[0]]),
            el('div', { class: 'grow stack', style: 'gap:2px' }, el('span', { style: 'font-size:12.5px;font-weight:700;color:var(--muted2)' }, t.nm), el('b', { style: 'font-size:14px' }, t.mn), el('span', { class: 'hint' }, fmtD(k.mulai) + ' – ' + fmtD(k.sampai, true)), el('span', { style: 'align-self:flex-start' }, pill(s[0], s[1], s[2]))),
            el('div', { class: 'stack', style: 'gap:0;align-items:flex-end' }, act(L('Ubah', 'Edit'), 'var(--pri)', () => { S.p.K = { id: k.id, jenis: k.jenis, nama: k.nama, satker: '', detail: Object.assign({}, k.detail || {}), mulai: k.mulai, sampai: k.sampai }; go('kelolaark', { tab, K: S.p.K }, true); }),
              act(L('Hapus', 'Delete'), 'var(--rose-d)', () => busy(null, async () => { S.kelola = await api({ action: 'kabar_hapus', id: k.id }); S.feed = null; toast(L('Kabar dihapus', 'Removed')); fill(); })))); }) : el('span', { class: 'hint', style: 'padding:8px 0' }, L('Belum ada kabar.', 'No news yet.'))));
    } else {
      const P = S.p.P || (S.p.P = { q: '', opsi: ['', ''], peserta: ['Semua'], mulai: today, selesai: isoPlus(7), anonim: true, multi: false, hasil: 'pilih' });
      const sats = (S.boot && S.boot.satkerList) || SATKER_PEG;
      const sw = (k, t, s) => el('label', { class: 'between', style: 'background:var(--bg);border-radius:14px;padding:12px;cursor:pointer' }, el('span', { class: 'stack', style: 'gap:0' }, el('b', { style: 'font-size:14px' }, t), s ? el('span', { class: 'hint' }, s) : null),
        el('input', { type: 'checkbox', role: 'switch', checked: P[k], style: 'width:22px;height:22px;accent-color:#5678D5;flex:none', onchange: e => { P[k] = e.target.checked; } }));
      const save = el('button', { class: 'btn', onclick: () => busy(save, async () => {
        S.kelola = await api({ action: 'poll_save', q: P.q, opsi: P.opsi.map(x => x.trim()).filter(Boolean), peserta: P.peserta, mulai: P.mulai, selesai: P.selesai, anonim: P.anonim, multi: P.multi, hasil: P.hasil });
        S.feed = null; S.p.P = null; toast(L('Polling diterbitkan 🗳️', 'Poll published 🗳️')); go('kelolaark', { tab }, true);
      }) }, EMO.poll + ' ' + L('Terbitkan polling', 'Publish poll'));
      const polls = K.poll || [];
      box.replaceChildren(
        el('div', { class: 'card', style: 'gap:14px' },
          el('span', { class: 'fr', style: 'font-size:18px' }, L('Polling baru', 'New poll')),
          inpOf(P, 'q', 'text', L('Pertanyaan', 'Question'), { maxlength: '200', placeholder: L('Misalnya Tema dress code Perayaan Akhir Tahun?', 'E.g. Dress code theme for the year-end party?') }),
          el('div', { class: 'field' }, el('span', { class: 'lbl' }, L('Pilihan jawaban (2 sampai 5)', 'Options (2 to 5)')),
            ...P.opsi.map((o, i) => el('div', { class: 'row', style: 'gap:8px' }, el('input', { class: 'in', value: o, maxlength: '80', 'aria-label': L('Pilihan ', 'Option ') + (i + 1), placeholder: L('Pilihan ', 'Option ') + (i + 1), oninput: e => { P.opsi[i] = e.target.value; } }),
              P.opsi.length > 2 ? el('button', { class: 'iconbtn', 'aria-label': L('Hapus pilihan ', 'Remove option ') + (i + 1), onclick: () => { P.opsi.splice(i, 1); fill(); } }, '✕') : null)),
            P.opsi.length < 5 ? el('button', { class: 'btn line sm', onclick: () => { P.opsi.push(''); fill(); } }, '➕ ' + L('Tambah pilihan', 'Add option')) : null),
          el('div', { class: 'field' }, el('span', { class: 'lbl' }, L('Siapa yang bisa ikut?', 'Who can vote?')),
            el('span', { class: 'hint', style: 'margin:-2px 0 4px' }, L('Boleh pilih lebih dari satu satker, misalnya DPAI + DRPK.', 'You can pick more than one unit, e.g. DPAI + DRPK.')),
            chipsOf([['Semua', L('Semua ARK', 'All of ARK')]].concat(sats.map(s => [s, s])), P.peserta, v => {
              if (v === 'Semua') P.peserta = ['Semua']; else { P.peserta = P.peserta.filter(x => x !== 'Semua'); const i = P.peserta.indexOf(v); i >= 0 ? P.peserta.splice(i, 1) : P.peserta.push(v); if (!P.peserta.length) P.peserta = ['Semua']; }
              fill(); }),
            el('div', { class: 'note blue', style: 'margin-top:8px' }, el('span', {}, '🗳️ ' + L('Yang bisa ikut: ', 'Who can vote: '), el('b', {}, pesertaTxt(P.peserta)), (() => { const c = (S.kelola && S.kelola.satkerCount) || null; if (!c) return null; const n = P.peserta.includes('Semua') ? Object.keys(c).reduce((a, k) => a + c[k], 0) : P.peserta.reduce((a, k) => a + (c[k] || 0), 0); return ' · ± ' + n + L(' pegawai', ' staff'); })()))),
          el('div', { class: 'grid2' }, inpOf(P, 'mulai', 'date', L('Mulai', 'Opens')), inpOf(P, 'selesai', 'date', L('Ditutup', 'Closes'))),
          el('div', { class: 'field' }, el('span', { class: 'lbl' }, L('Hasil terlihat oleh pegawai', 'Results visible to staff')), chipsOf([['pilih', L('Setelah memilih', 'After voting')], ['tutup', L('Setelah ditutup', 'After closing')]], P.hasil, v => { P.hasil = v; fill(); })),
          sw('anonim', '🙈 ' + L('Anonim', 'Anonymous'), L('Tim tidak melihat siapa memilih apa', 'The team cannot see who voted for what')),
          sw('multi', '☑️ ' + L('Boleh pilih lebih dari satu', 'Allow multiple choices')),
          save),
        el('div', { class: 'stack', style: 'gap:10px' }, el('span', { class: 'sec' }, L('Polling yang ada', 'Polls')),
          polls.length ? polls.map(p => el('div', { class: 'card', style: 'gap:10px' },
            el('div', { class: 'between' }, pill(p.buka ? (p.mulai > today ? L('Terjadwal', 'Scheduled') : L('Berjalan', 'Open')) : L('Ditutup', 'Closed'), p.buka ? '#DCE7FA' : '#EEF1F8', p.buka ? '#304B9B' : '#56617E'), el('span', { class: 'small' }, fmtD(p.mulai) + ' – ' + fmtD(p.selesai, true))),
            el('b', { style: 'font-size:15px;line-height:1.35' }, p.q),
            pollBars(p.opsi, p.counts, []),
            el('div', { class: 'grid2' }, el('div', { style: 'background:var(--bg);border-radius:14px;padding:10px' }, el('div', { class: 'hint' }, L('Partisipasi', 'Turnout')), el('div', { class: 'fr', style: 'font-size:20px' }, (p.eligible ? Math.round(p.total * 100 / p.eligible) : 0) + '%'), el('div', { class: 'small' }, p.total + ' / ' + p.eligible + L(' pegawai', ' staff'))),
              el('div', { style: 'background:var(--bg);border-radius:14px;padding:10px' }, el('div', { class: 'hint' }, L('Per satker', 'By unit')), el('div', { style: 'font-size:12.5px;font-weight:700;line-height:1.5' }, Object.keys(p.perSatker || {}).map(s => s + ' ' + p.perSatker[s]).join(' · ') || '–'))),
            el('span', { class: 'small' }, L('Untuk ', 'For ') + pesertaTxt(p.peserta) + (p.anonim ? L(' · anonim', ' · anonymous') : '')),
            !p.anonim && p.nama ? el('details', {}, el('summary', { style: 'cursor:pointer;font-weight:800;font-size:13px;color:var(--pri-d);min-height:32px' }, '👥 ' + L('Lihat siapa memilih apa', 'See who voted for what')),
              el('div', { class: 'stack', style: 'gap:6px;margin-top:6px' }, p.opsi.map((o, i) => el('div', { style: 'font-size:12.5px;line-height:1.45' }, el('b', {}, o + ': '), (p.nama[i] || []).join(', ') || '–')))) : null,
            el('div', { class: 'row', style: 'gap:8px;flex-wrap:wrap' },
              p.buka ? el('button', { class: 'btn line sm', style: 'flex:1', onclick: () => busy(null, async () => { S.kelola = await api({ action: 'poll_tutup', id: p.id }); S.feed = null; toast(L('Polling ditutup', 'Poll closed')); fill(); }) }, '🔒 ' + L('Tutup sekarang', 'Close now')) : null,
              el('button', { class: 'btn wa sm', style: 'flex:1', onclick: () => waOpen(pollWA(p, true)) }, lic('wa', 18), L('Bagikan hasil', 'Share results')),
              act(L('Hapus', 'Delete'), 'var(--rose-d)', () => busy(null, async () => { S.kelola = await api({ action: 'poll_hapus', id: p.id }); S.feed = null; toast(L('Polling dihapus', 'Poll removed')); fill(); }))))) : el('div', { class: 'card' }, el('span', { class: 'hint' }, L('Belum ada polling.', 'No polls yet.')))));
    }
  };
  if (S.kelola) fill(); else box.replaceChildren(loadingBox());
  api({ action: 'ark_kelola' }).then(r => { S.kelola = r; if (S.screen === 'kelolaark') fill(); }).catch(e => toast(e.message, true));
  return shell([
    el('div', { class: 'top' }, backBtn(), pill(L('Khusus tim LMSt ARK', 'LMSt ARK team only'), '#E4E9FB', '#304B9B')),
    el('h1', { class: 'h1', style: 'font-size:24px' }, L('Kelola Kabar & Event', 'Manage News & Events') + ' 🎉'),
    el('div', { class: 'tabs', role: 'group' }, [['event', '🎪 ' + L('Kalender Event', 'Event calendar')], ['kabar', '🎉 ' + L('Kabar baik', 'Good news')], ['poll', EMO.poll + ' Polling']].map(([k, t]) => el('button', { class: 'tab' + (tab === k ? ' on' : ''), 'aria-pressed': tab === k ? 'true' : 'false', onclick: () => go('kelolaark', { tab: k }, true) }, t))),
    box
  ], 'tim');
}
function eventDariTiket(t) {
  const d = t.data || {};
  const j = ['Event flagship', 'Konsinyering', 'Program budaya'].indexOf(d.jenis) >= 0 ? d.jenis : 'Lainnya';
  go('kelolaark', { tab: 'event', F: { id: '', jenis: j, nama: d.kegiatan || '', mulai: d.dari || todayISO(), sampai: d.sampai || d.dari || todayISO(), jamMulai: d.mulai || '', jamSelesai: d.selesai || '', lokasi: d.lokasi || '', satker: ['DPAI', 'DRPK', 'DPIK', 'LMSt ARK'].indexOf(t.untuk) >= 0 ? t.untuk : 'Seluruh ARK', ket: '', tiket: t.no, link: '', dress: '' } });
}

/* ============ v3.6 BAGIKAN PERMINTAAN KE REKAN ============ */
const MAX_REKAN = 5;
const isShared = t => t && S.me && t.nama !== S.me.nama;
function rekanCard(t) {
  const owner = !isShared(t);
  const list = t.dibagikan || [];
  const simpan = async (rekan, b) => { const r = await api({ action: 'bagikan', no: t.no, rekan }); const i = S.mine.findIndex(x => x.no === t.no); if (i >= 0) S.mine[i] = Object.assign(r.tiket, { kom: S.mine[i].kom, komWho: S.mine[i].komWho, komBy: S.mine[i].komBy }); render(); };
  const row = (n, role, rm) => el('div', { class: 'row', style: 'gap:10px;min-height:44px' }, avatar(n, n.length, 36),
    el('div', { class: 'grow stack', style: 'gap:0' }, el('b', { style: 'font-size:14px' }, n + (n === S.me.nama ? L(' (kamu)', ' (you)') : '')), el('span', { class: 'hint' }, role)), rm);
  const addSheet = () => openSheet(close => {
    const sugg = el('div', { class: 'stack', style: 'gap:6px' });
    let tmr;
    const q = el('input', { class: 'in', type: 'search', id: 'rekq', autocomplete: 'off', placeholder: L('Ketik nama rekan', 'Type a colleague’s name'), oninput: () => {
      clearTimeout(tmr); const v = q.value.trim(); if (v.length < 2) { sugg.replaceChildren(); return; }
      tmr = setTimeout(async () => { try { const r = await api({ action: 'cari_rekan', q: v }); sugg.replaceChildren(...r.hasil.filter(h => h.nama !== t.nama && !list.includes(h.nama)).map(h => el('button', { class: 'item', onclick: () => busy(null, async () => { await simpan(list.concat(h.nama)); close(); toast(L('Dibagikan ke ', 'Shared with ') + h.nama); }) }, avatar(h.nama, h.nama.length, 36), el('div', { class: 'grow stack', style: 'gap:0' }, el('b', {}, h.nama), el('span', { class: 'hint' }, h.satker)), el('span', { style: 'font-weight:800;color:var(--pri-d)' }, '➕')))); } catch (e) { toast(e.message, true); } }, 250);
    } });
    return [el('h2', { class: 'h2' }, '👥 ' + L('Bagikan ke rekan', 'Share with a colleague')), el('label', { class: 'lbl', for: 'rekq' }, L('Nama rekan', 'Colleague')), q, sugg,
      el('span', { class: 'hint' }, L('Rekan bisa memantau status dan ikut chat. Hanya kamu yang bisa membatalkan, mengubah, dan memberi rating.', 'Colleagues can follow the status and join the chat. Only you can cancel, change or rate it.')),
      el('button', { class: 'btn line', onclick: close }, L('Tutup', 'Close'))];
  });
  if (!owner && !list.length) return null;
  return el('div', { class: 'card' },
    el('div', { class: 'between' }, el('span', { class: 'sec' }, '👥 ' + L('Dipantau bersama', 'Shared with')), el('span', { class: 'small' }, (list.length + 1) + L(' orang', ' people'))),
    row(t.nama, L('Pemohon · pemilik', 'Requester · owner'), pill('👑 ' + L('Pemilik', 'Owner'), '#F0F4FF', '#304B9B')),
    list.map(n => row(n, L('Bisa pantau & chat', 'Can follow & chat'), owner ? el('button', { style: 'border:0;background:none;color:var(--rose-d);font-weight:800;font-size:12.5px;cursor:pointer;min-height:44px', 'aria-label': L('Hapus ', 'Remove ') + n, onclick: e => busy(null, async () => { await simpan(list.filter(x => x !== n)); toast(n + L(' dihapus', ' removed')); }) }, L('Hapus', 'Remove')) : null)),
    owner && FINAL.indexOf(t.status) < 0 ? (list.length < MAX_REKAN ? el('button', { class: 'btn line sm', onclick: addSheet }, '➕ ' + L('Bagikan ke rekan', 'Share with a colleague')) : el('span', { class: 'hint' }, L('Sudah 5 rekan (batas maksimal).', 'Already 5 colleagues (the limit).'))) : null,
    owner && !list.length ? el('span', { class: 'hint' }, L('Bagikan ke rekan satu tim supaya mereka ikut memantau permintaan ini.', 'Share with teammates so they can follow this request.')) : null);
}

/* ============ RENDER ============ */
/* ============ MADING ARK (v3.13.0) ============ */
const MDI = n => 'icons/mading/' + n + '.webp';
const MD_KAT = [['Semua', 'All', 'pin'], ['Pengumuman', 'Announcements', 'umum'], ['Kuis dan polling', 'Quiz and poll', 'polling'], ['ARK Mailbox', 'ARK Mailbox', 'surat'], ['ARK Spotlight', 'ARK Spotlight', 'piala'], ['Meet Our Squad', 'Meet Our Squad', 'halo'], ['Did You Know?', 'Did You Know?', 'lampu'], ['Pegawai bulan ini', 'Colleague of the month', 'medali'], ['Pantun', 'Pantun', 'pantun'], ['Resep', 'Recipes', 'resep'], ['Tips kerja', 'Work tips', 'tips'], ['Artikel', 'Articles', 'artikel'], ['Foto kebersamaan', 'Team photos', 'foto']];
// ARK Mailbox: enam jenis kiriman. Semua kiriman dicek tim dulu sebelum tampil.
const MD_MAILBOX = [['Ucapan terima kasih', 'Thank you', 'terimakasih'], ['Apresiasi rekan kerja', 'Appreciation', 'piala'], ['Ucapan ulang tahun', 'Birthday wishes', 'kue'], ['Ucapan selamat', 'Congratulations', 'selamat'], ['Salam dan penyemangat', 'Greetings and cheers', 'semangat'], ['Foto kebersamaan', 'Team photos', 'foto']];
const MD_LAIN = ['Pantun', 'Resep', 'Tips kerja', 'Artikel', 'Did You Know?'], MD_SEMUA = 'Semua rekan ARK';
const mdMailbox = k => MD_MAILBOX.some(x => x[0] === k), mdPakaiUntuk = k => MD_MAILBOX.slice(0, 4).some(x => x[0] === k);
const mdKat = k => MD_MAILBOX.find(x => x[0] === k) || MD_KAT.find(x => x[0] === k) || MD_KAT[0];
const mdCocok = (p, k) => k === 'Semua' ? p.kat !== 'Meet Our Squad' : p.kat === k || (k === 'ARK Mailbox' && mdMailbox(p.kat)) || (k === 'ARK Spotlight' && p.kat === 'Apresiasi rekan kerja');
const MD_TANYA = [['Sehari-hari aku mengerjakan', 'My everyday work'], ['Di luar kantor aku suka', 'Outside the office I like'], ['Ajak aku ngobrol soal', 'Talk to me about']];
const MD_IDE = {
  'Ucapan terima kasih': [['Terima kasih sudah membantuku minggu ini. Pekerjaanku jadi jauh lebih ringan.', 'Thank you for helping me this week. It made my work so much lighter.'], ['Terima kasih selalu sabar menjawab pertanyaanku.', 'Thank you for always answering my questions so patiently.']],
  'Apresiasi rekan kerja': [['Caramu menjelaskan hal rumit jadi sederhana patut ditiru.', 'The way you make complicated things simple is inspiring.'], ['Kerja rapimu membuat seluruh tim tenang.', 'Your careful work keeps the whole team calm.']],
  'Ucapan ulang tahun': [['Selamat ulang tahun! Semoga sehat, bahagia, dan banyak rezeki.', 'Happy birthday! Wishing you health and happiness.'], ['Selamat bertambah usia. Semoga tahun ini penuh cerita baik.', 'Happy birthday. May this year be full of good stories.']],
  'Ucapan selamat': [['Selamat atas pencapaiannya. Kami ikut bangga!', 'Congratulations on your achievement. We are proud of you!'], ['Selamat, kerja kerasmu terbayar!', 'Congratulations, your hard work paid off!']],
  'Salam dan penyemangat': [['Semangat ya, pelan-pelan pasti selesai.', 'Keep going, step by step you will get there.'], ['Jangan lupa istirahat sebentar dan minum air putih.', 'Remember to take a short break and drink some water.']] };
const MD_KERTAS = [['Merah muda', 'Pink', '#FDE9EE'], ['Kuning lembut', 'Soft yellow', '#FBF3D9'], ['Biru muda', 'Light blue', '#DFECF7'], ['Ungu muda', 'Lavender', '#EAE3F7'], ['Putih', 'White', '#FFFDF9']];
const MD_HIAS = [['pin', 'Pin', 'Pin'], ['selotip', 'Selotip', 'Tape'], ['sobek', 'Kertas sobek', 'Torn paper'], ['perangko', 'Perangko', 'Stamp']];
const MD_STIKER = [['', 'Tidak', 'None'], ['hati', 'Hati', 'Heart'], ['bunga', 'Bunga', 'Flower'], ['bintang', 'Bintang', 'Star'], ['tepuk', 'Tepuk tangan', 'Applause'], ['hore', 'Hore', 'Hooray'], ['kopi', 'Kopi', 'Coffee']];
const MD_TEMA = [
  ['Awal baru, semangat baru', 'New start, new spirit', ['#F4B8C5', '#E1D9F3', '#9CC9E0', '#F2D98D', '#BBA9E3']], ['Ramadan penuh berkah', 'A blessed Ramadan', ['#BBA9E3', '#F2D98D', '#E1D9F3', '#9CC9E0', '#F2D98D']],
  ['Lebaran bersama', 'Eid together', ['#F2D98D', '#F4B8C5', '#FFFFFF', '#BBA9E3', '#F4B8C5']], ['Kartini dan karya', 'Kartini and creativity', ['#F4B8C5', '#FFFFFF', '#BBA9E3', '#F2D98D', '#E58A9C']],
  ['Semangat belajar', 'Keep learning', ['#9CC9E0', '#E1D9F3', '#FFFFFF', '#F2D98D', '#9CC9E0']], ['Satu dalam keberagaman', 'United in diversity', ['#E58A9C', '#F2D98D', '#FFFFFF', '#9CC9E0', '#BBA9E3']],
  ['Sehat bersama', 'Healthy together', ['#9CC9E0', '#FFFFFF', '#F4B8C5', '#E1D9F3', '#9CC9E0']], ['Merdeka dan bersatu', 'Independence and unity', ['#E58A9C', '#FFFFFF', '#E58A9C', '#FFFFFF', '#E58A9C']],
  ['Ceria bersama', 'Cheerful together', ['#F2D98D', '#BBA9E3', '#F4B8C5', '#9CC9E0', '#F2D98D']], ['Bangga berbahasa', 'Proud of our language', ['#E58A9C', '#FFFFFF', '#BBA9E3', '#FFFFFF', '#E58A9C']],
  ['Pahlawan di sekitar kita', 'Heroes among us', ['#BBA9E3', '#FFFFFF', '#E58A9C', '#F2D98D', '#E1D9F3']], ['Integritas setiap hari', 'Integrity every day', ['#9CC9E0', '#BBA9E3', '#FFFFFF', '#F2D98D', '#E1D9F3']]];
const mdTema = () => { const n = (S.md && S.md.tema) || 0; return MD_TEMA[(n || +todayISO().slice(5, 7)) - 1]; };
const mdForm0 = () => ({ jenis: 'Ucapan terima kasih', untuk: '', judul: '', isi: '', foto: null, izin: false, kertas: 0, hias: 'pin', stiker: '', tanpa: false });
const mdImg = (n, k) => el('img', { src: MDI(n), alt: '', class: k || '' });
const mdSheet = b => openSheet(close => nn(b(close)));
async function mdMuat() { S.md = await api({ action: 'mading_muat' }); return S.md; }

/* ---- hiasan kertas ---- */
const mdAcak = n => () => (n = (n * 16807) % 2147483647) / 2147483647;
const mdBenih = s => [...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 2147483000, 7) + 1;
function mdSobek(id) {
  const r = mdAcak(mdBenih(id)), p = [], n = 13;
  for (let i = 0; i < n; i++) p.push([i / n * 100, r() * 3.2]);
  for (let i = 0; i < n; i++) p.push([100 - r() * 2.4, i / n * 100]);
  for (let i = 0; i < n; i++) p.push([100 - i / n * 100, 100 - r() * 3.2]);
  for (let i = 0; i < n; i++) p.push([r() * 2.4, 100 - i / n * 100]);
  const c = 'polygon(' + p.map(([x, y]) => x.toFixed(1) + '% ' + y.toFixed(1) + '%').join(',') + ')';
  return '--sb:' + c;
}
function mdPin(id) {
  const c = [['#F7B6C6', '#D9718C', '#A8406A'], ['#CDBEF0', '#8B75CC', '#5A459B'], ['#B9D3F4', '#6C93D8', '#3A5CA8'], ['#FBE6A2', '#EBC04E', '#B98C1C']][mdBenih(id) % 4];
  return el('span', { class: 'md-pin', 'aria-hidden': 'true', html: `<svg viewBox="0 0 34 38"><ellipse cx="20" cy="33" rx="8" ry="3" fill="#3C2D5A" opacity=".22"/><path d="M17 22l3 11" stroke="#8D93AD" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="13" r="11.5" fill="${c[2]}"/><circle cx="15.3" cy="12.1" r="10.4" fill="${c[1]}"/><circle cx="13.6" cy="10" r="6.8" fill="${c[0]}" opacity=".75"/><ellipse cx="11.6" cy="7.8" rx="3.2" ry="2.1" fill="#fff" opacity=".85"/></svg>` });
}
function mdSelotip(id) {
  const b = mdBenih(id), c = ['#F4B8C5', '#BBA9E3', '#9CC9E0', '#F2D98D'][b % 4], m = b % 3;
  return el('span', { class: 'md-slt', 'aria-hidden': 'true', style: 'background:' + (m === 0 ? c : m === 1 ? `repeating-linear-gradient(120deg,${c} 0,${c} .45em,#fff .45em,#fff .8em)` : `radial-gradient(circle,#fff .13em,transparent .15em) 0 0/.6em .6em,${c}`) });
}
function mdBendera(cols) {
  let s = ''; for (let i = 0; i < 13; i++) { const x = i * 30 + 5, y = 7 + 17 * (1 - ((x + 11 - 200) / 200) ** 2); s += `<path d="M${x} ${y.toFixed(1)}h23l-11.5 21z" fill="${cols[i % 5]}"/>`; }
  return `<svg viewBox="0 0 400 50" preserveAspectRatio="none" aria-hidden="true"><path d="M0 6Q200 42 400 6" fill="none" stroke="#A79AC9" stroke-width="2"/>${s}</svg>`;
}
const mdHati = on => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5S3.5 15.6 3.5 9.4A4.7 4.7 0 0 1 12 6.7a4.7 4.7 0 0 1 8.5 2.7c0 6.2-8.5 11.1-8.5 11.1z" fill="${on ? '#D9718C' : 'none'}" stroke="${on ? '#D9718C' : '#8B75CC'}" stroke-width="2" stroke-linejoin="round"/></svg>`;

/* ---- foto: diambil per delapan, hanya disimpan selama aplikasi terbuka ---- */
const mdFoto = {}; let mdTunggu = [], mdTf = null;
function mdFotoEl(id, rasio, besar) {
  const im = el('img', { alt: L('Foto konten', 'Posted photo'), 'data-mdf': id, src: mdFoto[id] || null });
  if (!mdFoto[id]) { im.style.visibility = 'hidden'; if (!mdTunggu.includes(id)) mdTunggu.push(id); clearTimeout(mdTf); mdTf = setTimeout(mdAmbil, 60); }
  if (besar) api({ action: 'mading_foto', ids: [id], ukuran: 'besar' }).then(r => { if (r.foto[id]) { im.src = 'data:image/jpeg;base64,' + r.foto[id].d; im.style.visibility = ''; } }).catch(() => {});
  return el('div', { class: 'md-fto', style: 'aspect-ratio:' + Math.min(2, Math.max(.6, Number(rasio) || 1)) }, im);
}
async function mdAmbil() {
  const a = mdTunggu.splice(0, 8); if (!a.length) return;
  try { const r = await api({ action: 'mading_foto', ids: a }); Object.keys(r.foto).forEach(id => { mdFoto[id] = 'data:image/jpeg;base64,' + r.foto[id].d; document.querySelectorAll('[data-mdf="' + id + '"]').forEach(x => { if (!x.getAttribute('src')) x.src = mdFoto[id]; x.style.visibility = ''; }); }); } catch (e) { return; }
  if (mdTunggu.length) mdAmbil();
}
/* Foto dikecilkan di HP dulu: satu ukuran penuh dan satu ukuran kecil. */
async function mdKecilkan(file) {
  const salah = () => new Error(L('Foto ini tidak bisa dibaca. Coba foto lain.', 'This photo cannot be read. Try another one.'));
  if (!file || (file.type && !/^image\//.test(file.type)) || file.size > 25e6) throw salah();
  const url = URL.createObjectURL(file);
  try {
    const g = await new Promise((y, n) => { const x = new Image(); x.onload = () => y(x); x.onerror = () => n(salah()); x.src = url; });
    const buat = (maks, q) => { const k = Math.min(1, maks / Math.max(g.naturalWidth, g.naturalHeight)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(g.naturalWidth * k)); c.height = Math.max(1, Math.round(g.naturalHeight * k)); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(g, 0, 0, c.width, c.height); return { d: c.toDataURL('image/jpeg', q), w: c.width, h: c.height }; };
    const coba = (a, batas) => { for (const [m, q] of a) { const r = buat(m, q); if (r.d.length < batas) return r; } throw salah(); };
    const b = coba([[1600, .82], [1600, .7], [1280, .7], [1000, .65]], 1500000), k = coba([[480, .78], [420, .7], [360, .6], [300, .5]], 90000);
    return { besar: b.d, kecil: k.d, w: b.w, h: b.h };
  } finally { URL.revokeObjectURL(url); }
}

/* ---- satu kertas di papan ---- */
// Kertasnya lapisan sendiri, terpisah dari tulisannya: bayangan dan potongan kertas tidak ikut mengenai tulisan.
const mdLapis = h => el('span', { class: 'md-kb', 'aria-hidden': 'true' }, h === 'perangko' ? el('span', { class: 'md-tepi' }) : null, el('i'));
const mdUntuk = p => L('Untuk ', 'For ') + (p.untuk === MD_SEMUA ? L('semua rekan ARK', 'everyone at ARK') : p.untuk), mdNama = p => p.untuk ? mdUntuk(p) : p.judul || L(...mdKat(p.kat));
const mdTiga = p => p.j.map((v, i) => v ? el('div', { class: 'md-jw' }, el('small', {}, L(...MD_TANYA[i])), el('span', {}, v)) : null);
const mdOleh = p => p.tanpa ? L('Tanpa nama', 'Anonymous') : p.nama + (p.satker ? ', ' + p.satker : '');
const mdMiring = id => ((mdBenih(id) % 37) / 10 - 1.8).toFixed(1);
function mdSukaBtn(p) {
  const b = el('button', { class: 'md-suka' + (p.sudah ? ' on' : ''), 'aria-pressed': p.sudah ? 'true' : 'false', 'aria-label': L('Suka', 'Like') + ', ' + p.suka });
  const isi = () => { b.className = 'md-suka' + (p.sudah ? ' on' : ''); b.setAttribute('aria-pressed', p.sudah ? 'true' : 'false'); b.innerHTML = mdHati(p.sudah) + p.suka + L(' suka', p.suka === 1 ? ' like' : ' likes'); };
  isi();
  b.addEventListener('click', e => { e.stopPropagation(); if (p.kirimSuka) return; const mau = !p.sudah; p.sudah = mau; p.suka += mau ? 1 : -1; p.kirimSuka = true; isi();
    api({ action: 'mading_suka', id: p.id, suka: mau }).catch(x => { p.sudah = !mau; p.suka += mau ? -1 : 1; toast(x.message, true); }).finally(() => { p.kirimSuka = false; isi(); }); });
  return b;
}
function mdTempel(p, o) {
  o = o || {}; const hias = p.foto ? 'polaroid' : p.hias, k = mdKat(p.kat);
  const at = { class: 'md-tp md-b-' + hias, style: `--w:${(MD_KERTAS[p.kertas] || MD_KERTAS[0])[2]};--pt:${o.lurus ? 0 : mdMiring(p.id)}deg` };
  // tombol suka ada di dalam kartu, jadi kartunya memakai role, bukan <button>
  if (o.buka) Object.assign(at, { role: 'button', tabindex: '0', 'aria-label': L('Buka konten ', 'Open post ') + (p.judul || L(k[0], k[1])), onclick: o.buka, onkeydown: e => { if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); o.buka(); } } });
  return el('div', at,
    hias === 'selotip' || hias === 'polaroid' ? mdSelotip(p.id) : hias === 'perangko' ? null : mdPin(p.id),
    o.tim && (p.sematkan || p.tv) ? el('span', { class: 'md-tanda' }, p.sematkan ? el('span', {}, L('Disematkan', 'Pinned')) : null, p.tv ? el('span', {}, 'TV') : null) : null,
    el('div', { class: 'md-ks', style: hias === 'sobek' ? mdSobek(p.id) : null }, mdLapis(hias),
      el('span', { class: 'md-kt' }, mdImg(k[2]), el('span', {}, L(k[0], k[1]))), p.foto ? (typeof p.foto === 'object' ? el('div', { class: 'md-fto', style: 'aspect-ratio:' + Math.min(2, Math.max(.6, p.foto.w / p.foto.h)) }, el('img', { src: p.foto.kecil, alt: '' })) : mdFotoEl(p.foto, p.rasio, o.besar)) : null,
      p.untuk || p.judul ? el('h3', {}, p.untuk ? mdUntuk(p) : p.judul) : null, p.j ? mdTiga(p) : el('div', { class: 'md-is' }, p.isi),
      el('div', { class: 'md-bw' }, el('span', { class: 'md-dr' }, mdOleh(p)), o.suka ? mdSukaBtn(p) : null)),
    p.stiker ? mdImg(p.stiker, 'md-stk') : null);
}
const mdJudul = () => { const t = mdTema(); return el('div', { class: 'md-judul' }, el('span', { html: mdBendera(t[2]) }), el('h2', {}, 'Mading ARK'), el('p', {}, 'More Than Work, More Than Words'), el('span', { class: 'md-tm' }, L('Tema ', 'Theme for ') + BULAN_PANJANG[LANG][((S.md && S.md.tema) || +todayISO().slice(5, 7)) - 1] + ': ' + L(t[0], t[1]))); };

/* ---- kartu di Info ARK: baru tampil setelah server menjawab ---- */
const MD_MULAI = '2027-01-12'; // hari pertama pegawai melihat Mading ARK. Tim LMSt sudah bisa menyiapkannya sebelum itu.
const mdBelum = () => todayISO() < MD_MULAI, mdBoleh = () => !mdBelum() || !!(S.me && S.me.tim);
const mdKetBuka = () => mdBelum() ? el('p', { class: 'hint', style: 'text-align:center;margin:8px 0 0' }, L('Baru terlihat oleh tim LMSt. Pegawai melihatnya mulai ', 'Only the LMSt team can see this. Staff will see it from ') + mdTglPendek(MD_MULAI) + '.') : null;
function mdKartu(box) {
  if (!mdBoleh()) { box.replaceChildren(); return; }
  const masuk = () => { S.mdBuka = false; go('mading'); }; // isiannya selalu tertutup dulu, supaya papannya yang dibaca
  const draw = () => {
    if (!S.md) { box.replaceChildren(); return; }
    const t = S.md.tim, n = t ? t.cek + t.lapor : 0;
    box.replaceChildren(el('div', { class: 'md-papan md-pintu', role: 'button', tabindex: '0', 'aria-label': L('Buka Mading ARK', 'Open Mading ARK'), onclick: () => masuk(), onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); masuk(); } } },
      mdJudul(), el('div', { style: 'text-align:center;padding-top:12px' }, el('span', { class: 'btn sm' }, L('Buka Mading ARK', 'Open Mading ARK') + (n ? ' · ' + n + L(' perlu dicek', ' to review') : ''))), mdKetBuka()));
  };
  draw(); mdMuat().then(() => { if (box.isConnected) draw(); }).catch(() => {});
}

/* ---- papan ---- */
function mdSusun(list, kartu) {
  // Kertas lebar satu baris penuh. Kertas kecil dibagi ke dua kolom yang tingginya seimbang.
  const tinggi = p => 6 + p.isi.length / 20 + p.isi.split('\n').length + (p.judul || p.untuk ? 2 : 0) + (p.foto ? 9 / (p.rasio || 1) : 0), out = []; let kecil = [];
  const buang = () => {
    if (kecil.length === 1) out.push(el('div', { class: 'md-satu' }, kartu(kecil[0])));
    else if (kecil.length) { const t = [0, .8], k = [[], []]; kecil.forEach(p => { const i = t[1] < t[0] ? 1 : 0; k[i].push(kartu(p)); t[i] += tinggi(p); }); out.push(el('div', { class: 'md-baris' }, el('div', { class: 'md-kolom' }, k[0]), el('div', { class: 'md-kolom', style: 'padding-top:12px' }, k[1]))); }
    kecil = [];
  };
  list.forEach(p => { if (p.lebar) { buang(); out.push(kartu(p)); } else kecil.push(p); }); buang(); return out;
}
function madingScreen() {
  if (!mdBoleh()) return shell([el('div', { class: 'top' }, backBtn(() => go('ark')), el('h1', { class: 'h1 grow', style: 'font-size:23px' }, 'Mading ARK')), el('div', { class: 'card' }, el('p', { class: 'hint', style: 'margin:0' }, L('Mading ARK dibuka mulai ', 'Mading ARK opens on ') + mdTglPendek(MD_MULAI) + '.'))], 'ark');
  const kepala = el('div', { class: 'stack', style: 'gap:14px' }), papan = el('div', { class: 'stack', style: 'gap:14px' }, S.md ? null : loadingBox()), form = el('div', { class: 'card', id: 'md-form', role: 'region', 'aria-labelledby': 'md-ajukan' });
  // Menu Ajukan konten: isiannya baru muncul setelah ditekan. Tulisan yang belum dikirim tetap tersimpan saat ditutup.
  const ket = el('small'), menu = el('button', { type: 'button', class: 'card md-ajk', id: 'md-ajukan', onclick: () => { S.mdBuka = !S.mdBuka; aturMenu(); if (S.mdBuka) menu.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start' }); } }, mdImg('surat'), el('span', {}, el('b', {}, L('Ajukan konten Mading ARK', 'Submit to Mading ARK')), ket), el('i', { 'aria-hidden': 'true', html: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>' })), ajukan = el('div', { class: 'stack', style: 'gap:10px' }, menu);
  const aturMenu = () => { const b = !!S.mdBuka; menu.classList.toggle('on', b); menu.setAttribute('aria-expanded', b ? 'true' : 'false'); ket.textContent = b ? L('Tekan lagi untuk menutup', 'Tap again to close') : L('Ucapan, foto, pantun, dan lainnya', 'Greetings, photos, pantun and more'); if (b) { isiForm(); ajukan.append(form); } else form.remove(); };
  S.mdf = S.mdf || mdForm0();
  const fill = () => {
    const d = S.md; if (!d) return;
    const kat = S.p.k || 'Semua', tim = d.tim;
    kepala.replaceChildren(...nn(
      tim ? el('div', { class: 'md-meja' }, [['cek', tim.cek + tim.lapor ? tim.cek + tim.lapor + L(' perlu dicek', ' to review') : L('Tidak ada antrean', 'Nothing to review'), mdLembarCek], ['tayang', L('Terjadwal', 'Scheduled'), mdLembarJadwal], ['tema', L('Ganti tema', 'Change theme'), mdLembarTema], ['arsip', L('Arsip', 'Archive'), mdLembarArsip], ['medali', L('Hasil pilihan', 'Vote result'), mdLembarHasil]].map(([i, t, f]) => el('button', { onclick: () => f(fill) }, mdImg(i), t))) : null,
      d.punyaku.length ? el('div', { class: 'card', style: 'gap:10px' }, el('b', {}, L('Kirimanmu', 'Your posts')), d.punyaku.map(p => el('div', { class: 'md-antre' }, el('div', { class: 'between' }, el('b', {}, mdNama(p)), p.status === 'Terjadwal' ? pill(L('Terjadwal', 'Scheduled'), '#DCE7FA', '#304B9B') : p.status === 'Dicek' ? pill(L('Sedang dicek', 'In review'), '#FBF3D9', '#6A5312') : pill(L('Dikembalikan', 'Returned'), '#FCE4EA', '#8E3049')), p.alasan ? el('span', { class: 'hint' }, L('Alasan: ', 'Reason: ') + p.alasan) : null,
        p.status === 'Terjadwal' ? el('span', { class: 'hint' }, L('Kirimanmu sudah disetujui dan tampil mulai ', 'Your post is approved and will show from ') + mdTglPendek(p.mulai) + '.') : null,
        el('button', { class: 'btn line sm', style: 'align-self:flex-start', onclick: e => mdTarik(p, e.currentTarget, fill) }, p.status === 'Dikembalikan' ? L('Hapus', 'Delete') : L('Tarik kiriman', 'Withdraw'))))) : null,
      el('div', { class: 'md-kat', role: 'group', 'aria-label': L('Kategori', 'Category') }, MD_KAT.map(([k, en, i]) => el('button', { class: kat === k ? 'on' : '', 'aria-pressed': kat === k ? 'true' : 'false', onclick: e => { S.p.k = k; const x = e.currentTarget.parentNode.scrollLeft; fill(); const b = kepala.querySelector('.md-kat'); if (b) b.scrollLeft = x; } }, mdImg(i), L(k, en))))));
    const list = d.post.filter(p => mdCocok(p, kat)), main = ['Semua', 'Kuis dan polling'].includes(kat), squad = ['Semua', 'Meet Our Squad'].includes(kat), pbi = kat === 'Semua' || kat === 'Pegawai bulan ini';
    papan.replaceChildren(el('div', { class: 'md-papan' }, mdJudul(), el('div', { class: 'md-susun' }, main && d.kuis ? mdKartuKuis(d.kuis, fill) : null, main && d.poll ? mdKartuPoll(d.poll, fill) : null, pbi ? mdKartuPbi(fill) : null, mdSusun(list.map(p => p.j ? Object.assign(p, { lebar: true }) : p), p => mdTempel(p, { suka: true, tim: !!tim, buka: () => mdLembarDetail(p, fill) })), squad ? mdAjakSquad(d, kat, fill) : null, !list.length && !pbi && !squad && !(main && (d.kuis || d.poll)) ? el('p', { class: 'md-kosong' }, main ? L('Kuis dan polling berikutnya segera hadir.', 'The next quiz and poll are coming soon.') : L('Belum ada konten di sini.', 'Nothing here yet.')) : null)));
  };
  const isiForm = () => mdIsiForm(form, isiForm, () => { S.mdBuka = false; aturMenu(); fill(); window.scrollTo(0, 0); });
  fill(); aturMenu();
  mdMuat().then(() => { if (S.screen === 'mading') fill(); }).catch(e => { if (!S.md) papan.replaceChildren(el('div', { class: 'empty' }, e.message)); else toast(e.message, true); });
  return shell([el('div', { class: 'top' }, backBtn(() => go('ark')), el('h1', { class: 'h1 grow', style: 'font-size:23px' }, 'Mading ARK')), kepala, papan, ajukan], 'ark');
}
async function mdTarik(p, btn, fill) {
  await busy(btn, async () => { S.md = await api({ action: 'mading_tarik', id: p.id }); toast(L('Kontenmu sudah ditarik.', 'Your post has been withdrawn.')); });
  fill();
}

/* ---- kuis, polling, dan Meet Our Squad ---- */
const mdPersen = (a, i) => { const n = a.reduce((x, y) => x + y, 0); return n ? Math.round(a[i] / n * 100) : 0; };
// Pilih dulu, lalu kirim, karena jawabannya tidak bisa diganti.
function mdPilihan(apa, d, ku, hasil, benar) {
  const buka = apa === 'kuis' ? !d.dibuka : d.buka, bisa = buka && ku == null; let v = null;
  const kirim = bisa ? el('button', { class: 'btn sm', style: 'align-self:flex-start', disabled: true, onclick: () => { let ok = false; busy(kirim, async () => { S.md = await api({ action: 'mading_jawab', apa, id: d.id, pilih: v }); ok = true; }).then(() => { if (ok) { d.fill(); toast(apa === 'kuis' ? L('Jawabanmu sudah tersimpan.', 'Your answer is saved.') : L('Pilihanmu sudah tersimpan.', 'Your vote is saved.')); } }); } }, apa === 'kuis' ? L('Kirim jawaban', 'Send answer') : L('Kirim pilihan', 'Send vote')) : null;
  const n = d.opsi.map((o, i) => { const b = el('button', { class: 'md-pl' + (ku === i ? ' on' : '') + (benar == null ? '' : benar === i ? ' bn' : ' rd'), disabled: !bisa, 'aria-pressed': ku === i ? 'true' : 'false', onclick: () => { v = i; kirim.disabled = false; n.forEach((x, k) => { x.classList.toggle('on', k === i); x.setAttribute('aria-pressed', k === i ? 'true' : 'false'); }); } },
    hasil && benar == null ? el('i', { style: 'width:' + mdPersen(hasil, i) + '%' }) : null, apa === 'kuis' ? el('em', {}, 'ABCD'[i]) : null, el('span', {}, o), hasil && benar == null ? el('b', {}, mdPersen(hasil, i) + '%') : null); return b; });
  return [n, kirim];
}
const mdKertasMain = (id, w, pt, hias, ikon, nama, isi) => el('div', { class: 'md-tp', style: `--w:${w};--pt:${pt}deg` }, hias(id), el('div', { class: 'md-ks md-main' }, mdLapis(), el('span', { class: 'md-kt' }, mdImg(ikon), el('span', {}, nama)), isi));
// Jawaban bebas: dicek tim dulu, yang dipilih tampil di sini dan di layar TV.
function mdKartuTanya(k, fill) {
  const f = S.mdj && S.mdj.id === k.id ? S.mdj : (S.mdj = { id: k.id, t: '', namaku: false }), ku = k.jawabanku, a = k.jawaban || [];
  const sisa = el('span', { class: 'hint' }, f.t.length + ' / 120'), isi = el('textarea', { class: 'in', id: 'md-jwb', maxlength: 120, value: f.t, oninput: () => { f.t = isi.value; sisa.textContent = f.t.length + ' / 120'; } });
  const nama = el('button', { class: 'md-saklar', role: 'switch', 'aria-checked': f.namaku ? 'true' : 'false', onclick: () => { f.namaku = !f.namaku; nama.setAttribute('aria-checked', f.namaku ? 'true' : 'false'); } }, el('span', {}, L('Tampilkan nama depanku', 'Show my first name'), el('small', {}, L('Kalau dimatikan, tertulis Rekan ARK', 'When off, it says ARK colleague'))), el('i'));
  const kirim = el('button', { class: 'btn sm', style: 'align-self:flex-start', onclick: () => { if (f.t.trim().length < 3) { toast(L('Tulis jawabanmu dulu ya.', 'Write your answer first.'), true); isi.focus(); return; } let ok = false; busy(kirim, async () => { S.md = await api({ action: 'mading_jawab', apa: 'kuis', id: k.id, teks: f.t.trim(), namaku: f.namaku }); ok = true; }).then(() => { if (ok) { S.mdj = null; fill(); toast(L('Terkirim. Tim LMSt mengeceknya dulu.', 'Sent. The LMSt team will review it first.')); } }); } }, L('Kirim jawaban', 'Send answer'));
  return mdKertasMain('kuis', '#FBF3D9', .5, mdSelotip, 'target', L('Pertanyaan minggu ini', 'Question of the week'), nn(el('h3', {}, k.q),
    a.length ? el('div', { class: 'stack', style: 'gap:8px' }, a.slice(-6).reverse().map(x => el('div', { class: 'md-jw' }, el('span', {}, x.t), el('small', {}, x.n || L('Rekan ARK', 'ARK colleague'))))) : null,
    ku ? el('span', { class: 'hint' }, ku.tampil ? L('Jawabanmu tampil di papan.', 'Your answer is on the board.') : L('Jawabanmu sudah masuk. Tim LMSt memilih jawaban yang tampil.', 'Your answer is in. The LMSt team picks which answers to show.'))
      : k.dibuka ? el('span', { class: 'hint' }, L('Pertanyaan ini sudah ditutup.', 'This question is closed.'))
      : [el('label', { class: 'lbl', for: 'md-jwb' }, L('Jawabanmu', 'Your answer')), isi, sisa, nama, kirim, el('span', { class: 'hint' }, L('Satu kali menjawab, ditutup ', 'One answer each, closes ') + mdTglPendek(k.selesai) + '. ' + L('Semua jawaban dicek dulu, lalu yang dipilih tampil di sini dan di layar TV.', 'All answers are reviewed, and the chosen ones show here and on the TV.'))]));
}
function mdKartuKuis(k, fill) {
  if (k.jenis === 'bebas') return mdKartuTanya(k, fill);
  const ku = k.pilihanku, d = Object.assign({ fill }, k), tgl = HARI[LANG][dparse(k.selesai).getDay()] + ', ' + fmtD(k.selesai);
  const nama = ku == null ? null : el('button', { class: 'md-saklar', role: 'switch', 'aria-checked': k.namaku ? 'true' : 'false', onclick: () => { if (S.busy) return; S.busy = true; api({ action: 'mading_namaku', id: k.id, nilai: !k.namaku }).then(r => { S.md = r; fill(); }, e => toast(e.message, true)).finally(() => { S.busy = false; }); } }, el('span', {}, L('Tampilkan namaku kalau benar', 'Show my name if I am right'), el('small', {}, L('Di Halloo dan layar TV, nama depan saja', 'In Halloo and on the TV, first name only'))), el('i'));
  return mdKertasMain('kuis', '#FBF3D9', .5, mdSelotip, 'target', L('Pertanyaan minggu ini', 'Question of the week'), nn(el('h3', {}, k.q), mdPilihan('kuis', d, ku, null, k.dibuka ? k.benar : null),
    k.dibuka ? [el('div', { class: 'md-is' }, (ku == null ? '' : ku === k.benar ? L('Jawabanmu benar! ', 'You got it right! ') : L('Belum tepat, coba lagi minggu depan. ', 'Not quite, try again next week. ')) + k.suara[k.benar] + L(' dari ', ' of ') + k.total + L(' menjawab benar.', ' answered correctly.')), k.menang.length ? el('span', { class: 'hint' }, L('Selamat untuk ', 'Congratulations to ') + k.menang.join(', ') + '!') : null, ku === k.benar ? nama : null]
      : ku == null ? el('span', { class: 'hint' }, L('Satu kali menjawab, dibuka ', 'One answer each, revealed on ') + tgl + '.') : [el('span', { class: 'hint' }, L('Jawabanmu tersimpan. Jawaban yang benar dibuka ', 'Your answer is saved. The right answer comes on ') + tgl + '.'), nama]));
}
function mdKartuPoll(p, fill) {
  const ku = p.pilihanku ? p.pilihanku[0] : null;
  return mdKertasMain('poll', '#DFECF7', -.5, mdPin, 'polling', L('Polling ARK', 'ARK poll'), nn(el('h3', {}, p.q), mdPilihan('polling', Object.assign({ fill }, p), ku, p.counts, null),
    el('span', { class: 'hint' }, (p.counts ? p.total + L(' suara. ', ' votes. ') : '') + (p.buka ? L('Ditutup ', 'Closes ') + fmtD(p.selesai) : L('Sudah ditutup', 'Closed')) + '. ' + L('Yang terlihat hanya jumlahnya, bukan siapa memilih apa.', 'Only the totals are shown, never who voted for what.'))));
}
// Di Semua hanya satu rekan yang tampil. Saringan Meet Our Squad menampilkan semuanya.
function mdAjakSquad(d, kat, fill) {
  const p = kat === 'Semua' ? d.post.find(x => x.j) : null, cek = d.punyaku.some(x => x.j && x.status === 'Dicek');
  return mdKertasMain('squad', '#FDE9EE', .5, mdSelotip, 'halo', 'Meet Our Squad', nn(
    p ? [el('div', { class: 'md-knl' }, p.foto ? mdFotoEl(p.foto, 1) : null, el('div', {}, el('h3', {}, p.nama), el('span', { class: 'hint' }, p.satker))), mdTiga(p)] : kat === 'Semua' || !d.post.some(x => x.j) ? el('div', { class: 'md-is' }, L('Yuk kenalan! Tiga pertanyaan ringan supaya rekan lebih mengenalmu.', 'Say hello! Three light questions so colleagues get to know you.')) : null,
    cek ? el('span', { class: 'hint' }, L('Perkenalanmu sedang dicek tim LMSt.', 'Your introduction is being reviewed.')) : el('button', { class: 'btn sm', style: 'align-self:flex-start', onclick: () => mdLembarKenal(fill) }, L('Kenalkan dirimu', 'Introduce yourself')),
    p && d.post.filter(x => x.j).length > 1 ? el('button', { class: 'md-tx', onclick: () => { S.p.k = 'Meet Our Squad'; fill(); } }, L('Lihat rekan yang lain', 'See more colleagues')) : null));
}
function mdLembarKenal(fill) {
  const f = S.mdk = S.mdk || { j: ['', '', ''], foto: null, izinTv: false };
  mdSheet(close => {
    const box = el('div', { class: 'stack' }), file = el('input', { type: 'file', id: 'md-kfoto', accept: 'image/*', style: 'display:none', onchange: async () => { const x = file.files[0]; if (!x) return; try { f.foto = await mdKecilkan(x); gambar(); } catch (e) { toast(e.message, true); } } });
    const gambar = () => {
      const sak = el('button', { type: 'button', class: 'md-saklar', role: 'switch', 'aria-checked': f.izinTv ? 'true' : 'false', onclick: () => { f.izinTv = !f.izinTv; sak.setAttribute('aria-checked', f.izinTv ? 'true' : 'false'); } }, el('span', {}, L('Boleh tampil di layar TV', 'May be shown on the TV'), el('small', {}, L('TV ruang rapat bisa terlihat tamu', 'Guests can see the meeting room TV'))), el('i'));
      const b = el('button', { class: 'btn', onclick: () => { const j = f.j.map(x => x.trim()); if (!j.some(Boolean)) return toast(L('Isi minimal satu jawaban ya.', 'Answer at least one question.'), true); let ok = false; busy(b, async () => { S.md = await api({ action: 'mading_kirim', jenis: 'Meet Our Squad', j, foto: f.foto, izinTv: f.izinTv, hias: 'pin', kertas: 0 }); ok = true; }).then(() => { if (ok) { S.mdk = null; close(); fill(); toast(L('Terkirim. Tim LMSt mengeceknya dulu.', 'Sent. The LMSt team will review it first.')); } }); } }, L('Kirim', 'Send'));
      box.replaceChildren(...nn(MD_TANYA.map((t, i) => { const n = el('input', { class: 'in', id: 'md-k' + i, maxlength: 70, value: f.j[i], oninput: () => { f.j[i] = n.value; } }); return [el('label', { class: 'lbl', for: 'md-k' + i }, L(...t)), n]; }),
        el('div', { class: 'row' }, el('button', { type: 'button', class: 'btn line sm', onclick: () => file.click() }, f.foto ? L('Ganti foto', 'Change photo') : L('Tambah foto, boleh kosong', 'Add a photo, optional')), f.foto ? el('button', { type: 'button', class: 'btn rose sm', onclick: () => { f.foto = null; gambar(); } }, L('Hapus foto', 'Remove photo')) : null), file, f.foto ? el('img', { class: 'md-muka', src: f.foto.kecil, alt: L('Fotomu', 'Your photo') }) : null, sak, b));
    };
    gambar();
    return [el('h2', { class: 'h2' }, L('Kenalkan dirimu', 'Introduce yourself')), el('span', { class: 'hint' }, L('Tiga pertanyaan ringan untuk Meet Our Squad. Isi yang kamu suka saja, minimal satu.', 'Three light questions for Meet Our Squad. Answer the ones you like, at least one.')), box, el('button', { class: 'btn ghost', onclick: close }, L('Tutup', 'Close'))];
  });
}

/* ---- isian Ajukan konten ---- */
function mdKolomUntuk(f, lihat) { // pilih nama dari daftar pegawai
  let tmr; const sug = el('div', { class: 'stack', style: 'gap:6px' }), semua = el('button', { type: 'button', class: 'md-nm' + (f.untuk === MD_SEMUA ? ' on' : ''), onclick: () => atur(MD_SEMUA) }, L('Semua rekan ARK', 'Everyone at ARK'));
  const cari = el('input', { class: 'in', id: 'md-untuk', autocomplete: 'off', placeholder: L('Ketik nama rekan', 'Type a name'), value: f.untuk === MD_SEMUA ? '' : f.untuk, oninput: () => { f.untuk = ''; semua.classList.remove('on'); lihat(); clearTimeout(tmr); const q = cari.value.trim(); if (q.length < 2) { sug.replaceChildren(); return; } tmr = setTimeout(async () => { try { const r = await api({ action: 'cari_rekan', q }); if (cari.value.trim() !== q || f.untuk) return; sug.replaceChildren(...r.hasil.filter(h => h.nama !== S.me.nama).map(h => el('button', { type: 'button', class: 'md-nm', onclick: () => atur(h.nama) }, h.nama + (h.satker ? ' · ' + h.satker : '')))); } catch (e) { toast(e.message, true); } }, 300); } });
  const atur = n => { f.untuk = n; cari.value = n === MD_SEMUA ? '' : n; semua.classList.toggle('on', n === MD_SEMUA); sug.replaceChildren(); lihat(); };
  return [el('label', { class: 'lbl', for: 'md-untuk' }, L('Untuk siapa?', 'Who is it for?')), cari, sug, semua];
}
function mdIsiForm(box, ulang, selesai) {
  const f = S.mdf, tim = S.me && S.me.tim, lain = MD_LAIN.map(mdKat).concat(tim ? [MD_KAT[1]] : []), mb = mdMailbox(f.jenis), pu = mdPakaiUntuk(f.jenis), maks = f.jenis === 'Artikel' ? 1500 : f.jenis === 'Resep' ? 600 : 300, umum = f.jenis === 'Pengumuman';
  const contoh = el('div', { class: 'md-contoh' }), sisa = el('span', { class: 'hint' });
  const lihat = () => { contoh.replaceChildren(mdTempel(Object.assign({}, f, { id: 'contoh', judul: pu ? '' : f.judul, untuk: pu ? f.untuk : '', kat: f.jenis, isi: f.isi || L('Tulisanmu akan muncul di sini.', 'Your text will show here.'), nama: umum ? 'LMSt ARK' : S.me.nama, satker: umum ? '' : S.me.satker, tanpa: f.tanpa && !umum }))); sisa.textContent = f.isi.length + ' / ' + maks; };
  const pil = (list, k, isi, kelas) => el('div', { class: 'md-pil' }, list.map(x => el('button', { type: 'button', class: (kelas || '') + (f[k] === x[0] ? ' on' : ''), 'aria-pressed': f[k] === x[0] ? 'true' : 'false', 'aria-label': x[3] || null, style: x[4] || null, onclick: () => { f[k] = x[0]; ulang(); } }, isi(x))));
  const judul = el('input', { class: 'in', id: 'md-judul', maxlength: 50, value: f.judul, oninput: () => { f.judul = judul.value; lihat(); } });
  const isi = el('textarea', { class: 'in', id: 'md-isi', maxlength: maks, value: f.isi, oninput: () => { f.isi = isi.value; lihat(); } });
  const foto = el('input', { type: 'file', id: 'md-foto', accept: 'image/*', style: 'display:none', onchange: async () => { const x = foto.files[0]; if (!x) return; try { f.foto = await mdKecilkan(x); f.izin = false; ulang(); } catch (e) { toast(e.message, true); } } });
  const saklar = (k, a, b) => el('button', { type: 'button', class: 'md-saklar', role: 'switch', 'aria-checked': f[k] ? 'true' : 'false', onclick: () => { f[k] = !f[k]; ulang(); } }, el('span', {}, a, b ? el('small', {}, b) : null), el('i'));
  const kirim = el('button', { class: 'btn', onclick: () => {
    if (pu && !f.untuk) { toast(L('Pilih dulu untuk siapa ya.', 'Choose who it is for first.'), true); box.querySelector('#md-untuk').focus(); return; }
    if (f.isi.trim().length < 5) { toast(L('Tulis isinya dulu ya.', 'Write something first.'), true); isi.focus(); return; }
    if (f.isi.trim().length > maks) { toast(L('Isinya terlalu panjang. Paling banyak ', 'The text is too long. At most ') + maks + L(' huruf.', ' characters.'), true); isi.focus(); return; }
    if (f.jenis === 'Foto kebersamaan' && !f.foto) return toast(L('Pilih fotonya dulu ya.', 'Choose a photo first.'), true);
    if (f.foto && !f.izin) return toast(L('Pastikan orang di foto sudah setuju, lalu nyalakan tandanya.', 'Make sure everyone in the photo agrees, then turn on the switch.'), true);
    let ok = false;
    busy(kirim, async () => { const r = await api({ action: 'mading_kirim', jenis: f.jenis, untuk: pu ? f.untuk : '', judul: pu ? '' : f.judul.trim(), isi: f.isi.trim(), foto: f.foto, izin: f.izin, kertas: f.kertas, hias: f.hias, stiker: f.stiker, tanpa: f.tanpa && !umum }); S.md = r; ok = r.dicek ? r.kabag ? 3 : 1 : 2; }).then(() => {
      if (!ok) return; S.mdf = mdForm0(); S.p.k = 'Semua'; ulang(); selesai(); toast(ok === 3 ? S.me.kabag ? L('Terkirim. Setujui di Perlu dicek supaya tampil.', 'Sent. Approve it under To review so it shows.') : L('Terkirim. Kepala Bagian menyetujuinya dulu.', 'Sent. The Head of LMSt ARK will approve it first.') : ok === 1 ? L('Terkirim. Tim LMSt mengeceknya dulu.', 'Sent. The LMSt team will review it first.') : L('Sudah tampil di Mading ARK!', 'Posted on Mading ARK!')); });
  } }, mb ? L('Kirim ke ARK Mailbox', 'Send to ARK Mailbox') : L('Kirim ke Mading ARK', 'Send to Mading ARK'));
  lihat();
  box.replaceChildren(...nn(el('span', { class: 'lbl' }, 'ARK Mailbox'), el('div', { class: 'md-mbx' }, MD_MAILBOX.map(x => el('button', { type: 'button', class: f.jenis === x[0] ? 'on' : '', 'aria-pressed': f.jenis === x[0] ? 'true' : 'false', onclick: () => { f.jenis = x[0]; ulang(); } }, mdImg(x[2]), L(x[0], x[1])))),
    el('span', { class: 'lbl' }, L('Kiriman lain', 'Other posts')), pil(lain, 'jenis', x => L(x[0], x[1])),
    pu ? mdKolomUntuk(f, lihat) : [el('label', { class: 'lbl', for: 'md-judul' }, L('Judul, boleh kosong', 'Title, optional')), judul],
    el('label', { class: 'lbl', for: 'md-isi' }, L('Isi', 'Text')), isi, sisa,
    MD_IDE[f.jenis] ? [el('span', { class: 'hint' }, L('Butuh ide? Tekan salah satu, lalu ubah sesukamu.', 'Need an idea? Tap one, then change it as you like.')), el('div', { class: 'md-ide' }, MD_IDE[f.jenis].map(t => el('button', { type: 'button', onclick: () => { f.isi = L(...t); isi.value = f.isi; lihat(); } }, L(...t))))] : null,
    el('span', { class: 'lbl' }, L('Foto', 'Photo') + (f.jenis === 'Foto kebersamaan' ? '' : L(', boleh kosong', ', optional'))), el('div', { class: 'row' }, el('button', { type: 'button', class: 'btn line sm', onclick: () => foto.click() }, f.foto ? L('Ganti foto', 'Change photo') : L('Pilih foto', 'Choose photo')), f.foto ? el('button', { type: 'button', class: 'btn rose sm', onclick: () => { f.foto = null; f.izin = false; ulang(); } }, L('Hapus foto', 'Remove photo')) : null), foto,
    f.foto ? saklar('izin', L('Orang di foto sudah setuju', 'Everyone in the photo agrees'), L('Fotonya bisa dilihat semua pegawai Depkom ARK', 'All Depkom ARK staff can see this photo')) : null,
    el('span', { class: 'lbl' }, L('Warna kertas', 'Paper colour')), pil(MD_KERTAS.map((x, i) => [i, '', '', L(x[0], x[1]), 'background:' + x[2]]), 'kertas', () => '', 'md-wr'),
    f.foto ? null : el('span', { class: 'lbl' }, L('Bingkai', 'Frame')), f.foto ? null : pil(MD_HIAS, 'hias', x => L(x[1], x[2])),
    el('span', { class: 'lbl' }, L('Stiker', 'Sticker')), pil(MD_STIKER.map(x => [x[0], x[1], x[2], L(x[1], x[2])]), 'stiker', x => x[0] ? mdImg(x[0]) : L('Tidak', 'None'), 'md-sk'),
    umum ? null : saklar('tanpa', L('Tampilkan tanpa nama', 'Post anonymously')),
    f.tanpa && !umum ? el('div', { class: 'md-info' }, mdImg('kunci'), el('span', {}, L('Namamu tidak tampil di papan dan tidak terlihat oleh tim yang mengecek. Kepala Bagian LMSt ARK tetap bisa melihat pengirimnya.', 'Your name is hidden from the board and from the reviewers. The Head of LMSt ARK can still see the sender.'))) : null,
    contoh,
    el('div', { class: 'md-info' }, mdImg('penting'), el('span', {}, L('Jaga kata-kata ya: tanpa SARA, tanpa kata kasar, dan tanpa data atau dokumen pekerjaan. Kontenmu bisa dipilih LMSt untuk tampil di layar TV.', 'Please keep it kind: nothing about ethnicity, religion or race that hurts, no harsh words, no work data. LMSt may show your post on the TV.'))),
    umum && S.me.kabag ? null : el('div', { class: 'md-info' }, mdImg('cek'), el('span', {}, tim ? L('Konten dari tim LMSt tampil setelah disetujui Kepala Bagian.', 'Posts from the LMSt team show after the Head of LMSt ARK approves them.') : L('Semua kiriman dicek tim LMSt dulu sebelum tampil.', 'The LMSt team reviews every post before it shows.'))), kirim));
}

/* ---- pegawai bulan ini ---- */
function mdMedali(t, w) {
  let k = ''; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; k += `<circle cx="${(50 + 37 * Math.cos(a)).toFixed(1)}" cy="${(48 + 37 * Math.sin(a)).toFixed(1)}" r="9.5" fill="#F2D98D"/>`; }
  return el('span', { 'aria-hidden': 'true', html: `<svg viewBox="0 0 100 130" style="width:${w || 84}px;display:block"><path d="M32 74l-10 50 15-9 9 13 6-46zM68 74l10 50-15-9-9 13-6-46z" fill="#BBA9E3"/>${k}<circle cx="50" cy="48" r="37" fill="#F2D98D"/><circle cx="50" cy="48" r="29" fill="#FFFDF5" stroke="#E3C25E" stroke-width="2"/>${t.length > 1 ? `<text x="50" y="46" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-weight="800" font-size="${t[0].length > 7 ? 9.5 : 12}" fill="#6B55B0">${t[0]}</text><text x="50" y="61" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-weight="700" font-size="11" fill="#6B55B0">${t[1]}</text>` : '<path d="M50 30l5.6 11.8 13 1.7-9.5 8.9 2.4 12.8L50 58.9l-11.5 6.3 2.4-12.8-9.5-8.9 13-1.7z" fill="#BBA9E3"/>'}</svg>` });
}
const mdBln = b => BULAN_PANJANG[LANG][+b.slice(5) - 1];
function mdKartuPbi(fill) {
  const p = S.md.pbi, j = p.juara, hasil = p.tahap === 3 && j && j.bulan === p.bulan;
  const t = p.tahap === 1 ? [L('Usulkan nama', 'Nominate a colleague'), L('Siapa yang paling membantumu bulan ini?', 'Who helped you the most this month?'), p.usul ? L('Lihat usulanmu', 'See your nomination') : L('Usulkan nama', 'Nominate'), L('Ditutup tanggal ', 'Closes on the ') + p.usulSampai]
    : p.tahap === 2 ? [L('Pilih satu nama', 'Pick one name'), L('Usulan terbanyak sudah terkumpul.', 'The top nominations are in.'), p.sudahPilih ? L('Pilihanmu sudah tersimpan', 'Your vote is in') : L('Pilih sekarang', 'Vote now'), L('Ditutup tanggal ', 'Closes on the ') + p.pilihSampai]
      : hasil ? [j.nama + (j.satker ? ', ' + j.satker : ''), L('Terima kasih sudah selalu siap membantu!', 'Thank you for always helping!'), L('Baca pesan rekan', 'Read the messages'), ''] : [L('Hasil segera diumumkan', 'Result coming soon'), L('Tim LMSt sedang menyiapkan pengumumannya.', 'The LMSt team is preparing the announcement.'), '', ''];
  return el('div', { class: 'md-tp', style: '--w:#FFFDF9;--pt:-.6deg' }, mdSelotip('pbi'), el('div', { class: 'md-ks md-pbi', style: mdSobek('pbi') }, mdLapis(), mdMedali(hasil ? [mdBln(j.bulan), j.bulan.slice(0, 4)] : ['']),
    el('div', { class: 'stack', style: 'gap:5px' }, el('span', { class: 'md-kt' }, L('Pegawai bulan ini', 'Colleague of the month')), el('h3', {}, t[0]), el('div', { class: 'md-is' }, t[1]), el('span', { class: 'hint' }, nn(t[3] ? t[3] + '. ' : null, L('Pilihan rekan kerja, bukan penilaian kinerja resmi.', 'Chosen by colleagues, not an official performance rating.'))),
      t[2] ? el('button', { class: 'btn sm', style: 'align-self:flex-start', onclick: () => hasil ? mdLembarJuara(j) : p.tahap === 1 ? mdLembarUsul(fill) : mdLembarPilih(fill) }, t[2]) : null,
      !hasil && j ? el('button', { class: 'md-tx', onclick: () => mdLembarJuara(j) }, mdBln(j.bulan) + ': ' + j.nama) : null)));
}
function mdLembarJuara(j) {
  mdSheet(close => [el('h2', { class: 'h2' }, L('Pegawai bulan ini', 'Colleague of the month')), el('div', { class: 'md-besar', style: 'text-align:center' }, el('div', { style: 'display:flex;justify-content:center' }, mdMedali([mdBln(j.bulan), j.bulan.slice(0, 4)], 120)), el('h3', { class: 'md-nama' }, j.nama), el('p', { style: 'margin:0' }, (j.satker ? j.satker + ' · ' : '') + L('pilihan rekan kerja', 'chosen by colleagues'))),
    (j.pesan || []).map((t, i) => el('div', { style: 'padding:8px 6px 0' }, mdTempel({ id: 'ps' + i, kat: 'Salam dan penyemangat', isi: t, nama: L('Rekan kerja', 'A colleague'), kertas: i % 5, hias: 'selotip' }))), el('button', { class: 'btn ghost', onclick: close }, L('Tutup', 'Close'))]);
}
function mdLembarUsul(fill) {
  const p = S.md.pbi;
  mdSheet(close => {
    if (p.usul) return [el('h2', { class: 'h2' }, L('Usulkan rekanmu', 'Nominate a colleague')), el('div', { class: 'md-info' }, mdImg('medali'), el('span', {}, L('Usulanmu untuk ', 'Your nomination for '), el('b', {}, p.usul), L(' sudah masuk. Terima kasih!', ' is in. Thank you!'))), el('button', { class: 'btn ghost', onclick: close }, L('Tutup', 'Close'))];
    let nama = '', tmr; const sug = el('div', { class: 'stack', style: 'gap:6px' });
    const cari = el('input', { class: 'in', id: 'md-cari', autocomplete: 'off', placeholder: L('Ketik nama rekan', 'Type a name'), oninput: () => { nama = ''; clearTimeout(tmr); const q = cari.value.trim(); if (q.length < 2) { sug.replaceChildren(); return; } tmr = setTimeout(async () => { try { const r = await api({ action: 'cari_rekan', q }); if (cari.value.trim() !== q) return; sug.replaceChildren(...(r.hasil.filter(h => h.nama !== S.me.nama).map(h => el('button', { class: 'md-nm', onclick: () => { nama = h.nama; cari.value = h.nama; sug.replaceChildren(); } }, h.nama + (h.satker ? ' · ' + h.satker : ''))))); } catch (e) { toast(e.message, true); } }, 300); } });
    const al = el('textarea', { class: 'in', id: 'md-alasan', maxlength: 200, placeholder: L('Misalnya: selalu mau mengajari, sesibuk apa pun', 'For example: always willing to teach') });
    const b = el('button', { class: 'btn', onclick: () => { if (!nama) return toast(L('Pilih nama dari daftar dulu ya.', 'Pick a name from the list first.'), true); let ok = false; busy(b, async () => { S.md = await api({ action: 'mading_usul', usul: nama, alasan: al.value.trim() }); ok = true; }).then(() => { if (ok) { close(); fill(); toast(L('Usulanmu sudah masuk. Terima kasih!', 'Your nomination is in. Thank you!')); } }); } }, L('Kirim usulan', 'Send nomination'));
    return [el('h2', { class: 'h2' }, L('Usulkan rekanmu', 'Nominate a colleague')), el('label', { class: 'lbl', for: 'md-cari' }, L('Nama rekan', 'Colleague')), cari, sug, el('label', { class: 'lbl', for: 'md-alasan' }, L('Kenapa kamu memilihnya?', 'Why this colleague?')), al, el('span', { class: 'hint' }, L('Satu usulan setiap bulan. Alasanmu bisa ikut dibacakan tanpa menyebut namamu.', 'One nomination a month. Your reason may be shared without your name.')), b];
  });
}
function mdLembarPilih(fill) {
  const p = S.md.pbi;
  mdSheet(close => {
    if (p.sudahPilih || !p.calon.length) return [el('h2', { class: 'h2' }, L('Pilih satu nama', 'Pick one name')), el('p', { style: 'margin:0' }, p.sudahPilih ? L('Pilihanmu sudah tersimpan. Hasilnya diumumkan setelah tanggal ', 'Your vote is in. The result comes after the ') + p.pilihSampai + '.' : L('Belum ada nama yang diusulkan bulan ini.', 'No nominations this month.')), el('button', { class: 'btn ghost', onclick: close }, L('Tutup', 'Close'))];
    let nama = ''; const b = el('button', { class: 'btn', disabled: true, onclick: () => { let ok = false; busy(b, async () => { S.md = await api({ action: 'mading_pilih', pilih: nama }); ok = true; }).then(() => { if (ok) { close(); fill(); toast(L('Pilihanmu sudah tersimpan.', 'Your vote is in.')); } }); } }, L('Kirim pilihan', 'Send vote'));
    const daftar = p.calon.map(c => { const n = el('button', { class: 'md-nm', 'aria-pressed': 'false', onclick: () => { nama = c.nama; b.disabled = false; daftar.forEach(x => { x.classList.toggle('on', x === n); x.setAttribute('aria-pressed', x === n ? 'true' : 'false'); }); } }, c.nama + (c.satker ? ' · ' + c.satker : '')); return n; });
    return [el('h2', { class: 'h2' }, L('Pilih satu nama', 'Pick one name')), daftar, el('span', { class: 'hint' }, L('Yang terlihat nanti hanya hasilnya, bukan siapa memilih siapa.', 'Only the result is shown, never who voted for whom.')), b];
  });
}

/* ---- lembar konten, laporan, dan meja tim ---- */
/* Tanggal tayang: boleh kosong, muncul dan turun sendiri. Yang menghitung tetap server, di HP ini hanya isiannya. */
const mdTglPendek = s => HARI[LANG][dparse(s).getDay()] + ', ' + fmtD(s);
const mdRentang = p => p.mulai && p.sampai ? mdTglPendek(p.mulai) + L(' sampai ', ' to ') + mdTglPendek(p.sampai) : p.mulai ? L('Mulai ', 'From ') + mdTglPendek(p.mulai) : p.sampai ? L('Sampai ', 'Until ') + mdTglPendek(p.sampai) : '';
function mdTanggal(p, simpan) {
  const buka = !!(p.mulai || p.sampai), isi = { mulai: p.mulai || '', sampai: p.sampai || '' }, kotak = el('div', { class: 'stack', style: 'gap:8px' }), box = el('div', { class: 'stack', style: 'gap:8px' });
  const ket = el('span', { class: 'hint' }), tulis = () => { ket.textContent = mdRentang(isi) || L('Kosong berarti langsung tampil dan masuk arsip setelah sebulan.', 'Empty means it shows right away and is archived after a month.'); };
  const satu = (k, t) => { const id = 'mdt-' + k + '-' + p.id, n = el('input', { class: 'in', type: 'date', id, value: isi[k], onchange: () => { isi[k] = n.value; tulis(); } }); return el('div', { style: 'flex:1;min-width:130px' }, el('label', { class: 'lbl', for: id }, t), n); };
  const sak = el('button', { type: 'button', class: 'md-saklar', role: 'switch', 'aria-checked': buka ? 'true' : 'false', onclick: () => { const on = sak.getAttribute('aria-checked') !== 'true'; sak.setAttribute('aria-checked', on ? 'true' : 'false'); if (!on) { isi.mulai = isi.sampai = ''; if (simpan && (p.mulai || p.sampai)) Promise.resolve(simpan(Object.assign({}, isi), sak)).then(() => { if (sak.isConnected) { isi.mulai = p.mulai || ''; isi.sampai = p.sampai || ''; sak.setAttribute('aria-checked', 'true'); gambar(true); } }); } gambar(on); } }, el('span', {}, L('Atur tanggal tayang', 'Set display dates'), el('small', {}, L('Muncul dan turun sendiri di Halloo dan layar TV', 'Shows and comes down by itself in Halloo and on the TV'))), el('i'));
  const gambar = on => { tulis(); box.replaceChildren(...nn(on ? [el('div', { class: 'row', style: 'flex-wrap:wrap;align-items:stretch' }, satu('mulai', L('Mulai tampil', 'First day')), satu('sampai', L('Terakhir tampil', 'Last day'))), ket, simpan ? el('button', { class: 'btn line sm', style: 'align-self:flex-start', onclick: e => { if (kotak.cek()) simpan(Object.assign({}, isi), e.currentTarget); } }, L('Simpan tanggal', 'Save dates')) : null] : [])); };
  kotak.append(sak, box); gambar(buka); kotak.isi = () => Object.assign({}, isi);
  kotak.cek = () => { if (isi.mulai && isi.sampai && isi.sampai < isi.mulai) { toast(L('Tanggal terakhir tampil lebih awal dari tanggal mulainya.', 'The last day is earlier than the first day.'), true); return false; } return true; };
  return kotak;
}
async function mdAtur(btn, p, op, lain, pesan) { let r = null; await busy(btn, async () => { r = await api(Object.assign({ action: 'mading_atur', id: p.id, op }, lain)); S.md = r.muat; if (pesan) toast(pesan); }); return r; }
function mdLembarDetail(p, fill) {
  const tim = S.md.tim;
  mdSheet(close => {
    const sak = (k, a, b) => { const n = el('button', { class: 'md-saklar', role: 'switch', 'aria-checked': p[k] ? 'true' : 'false', onclick: async () => { if (S.busy) return; S.busy = true; try { const r = await api({ action: 'mading_atur', id: p.id, op: k, nilai: !p[k] }); S.md = r.muat; p[k] = !p[k]; n.setAttribute('aria-checked', p[k] ? 'true' : 'false'); fill(); } catch (e) { toast(e.message, true); } S.busy = false; } }, el('span', {}, a, b ? el('small', {}, b) : null), el('i')); return n; };
    const geser = (op, t) => el('button', { class: 'btn line sm grow', onclick: async e => { if (await mdAtur(e.currentTarget, p, op, {}, op === 'naik' ? L('Naik satu tempat.', 'Moved up.') : L('Turun satu tempat.', 'Moved down.'))) fill(); } }, t);
    return nn(el('div', { class: 'md-besar' }, mdTempel(p, { suka: true, lurus: true, besar: true })),
      p.punyaku ? el('button', { class: 'btn rose sm', onclick: async e => { await mdTarik(p, e.currentTarget, fill); close(); } }, L('Tarik kontenku', 'Withdraw my post')) : null,
      tim ? [el('h2', { class: 'h2' }, L('Atur konten', 'Manage post')), el('div', { class: 'row' }, geser('naik', L('Naikkan', 'Move up')), geser('turun', L('Turunkan', 'Move down'))),
        sak('lebar', L('Kertas lebar', 'Wide paper')), sak('sematkan', L('Sematkan', 'Pin'), L('Tetap di atas dan tidak masuk arsip setelah sebulan', 'Stays on top and is not archived after a month')), p.izinTv === false ? el('span', { class: 'hint' }, L('Pegawai ini memilih tampil di Halloo saja.', 'This colleague chose to appear in Halloo only.')) : sak('tv', L('Pilih untuk layar TV', 'Choose for the TV'), L('Dipasang dari laptop, di Halloo Tim dalam Workspace', 'Placed from a laptop, in Halloo Tim in Workspace')),
        mdTanggal(p, async (t, b) => { if (await mdAtur(b, p, 'jadwal', t, L('Tanggal tayang sudah disimpan.', 'Display dates saved.'))) { close(); fill(); } }),
        p.tanpa ? mdPengirim(p) : null,
        el('button', { class: 'btn rose', onclick: async e => { if (await mdAtur(e.currentTarget, p, 'arsip', {}, L('Dipindahkan ke arsip.', 'Moved to the archive.'))) { close(); fill(); } } }, L('Pindahkan ke arsip', 'Move to archive'))]
        : p.kat !== 'Pengumuman' && !p.punyaku ? el('button', { class: 'btn rose sm', onclick: () => { close(); mdLembarLapor(p); } }, L('Laporkan konten ini', 'Report this post')) : null,
      el('button', { class: 'btn ghost', onclick: close }, L('Tutup', 'Close')));
  });
}
function mdPengirim(p) {
  if (!S.me.kabag) return el('div', { class: 'md-info' }, mdImg('kunci'), el('span', {}, L('Pengirimnya hanya bisa dilihat Kepala Bagian LMSt ARK.', 'Only the Head of LMSt ARK can see the sender.')));
  const box = el('div', {}), b = el('button', { class: 'btn line sm', onclick: () => withKabag(() => busy(b, async () => { const r = await api({ action: 'mading_pengirim', id: p.id, pinKabag: S.pinKabag }); box.replaceChildren(el('div', { class: 'md-info' }, mdImg('kunci'), el('span', {}, L('Pengirim: ', 'Sender: '), el('b', {}, r.nama + (r.satker ? ', ' + r.satker : ''))))); })) }, L('Lihat pengirim dengan PIN', 'See sender with PIN'));
  box.append(b); return box;
}
function mdLembarLapor(p) {
  mdSheet(close => {
    let a = ''; const kirim = el('button', { class: 'btn', disabled: true, onclick: () => { let ok = false; busy(kirim, async () => { await api({ action: 'mading_lapor', id: p.id, alasan: a }); ok = true; }).then(() => { if (ok) { close(); toast(L('Laporanmu sudah masuk ke tim LMSt.', 'Your report has reached the LMSt team.')); } }); } }, L('Kirim laporan', 'Send report'));
    const daftar = [['Menyinggung SARA', 'Hurtful about ethnicity, religion or race'], ['Kata kasar', 'Harsh words'], ['Memuat data pekerjaan', 'Contains work data'], ['Alasan lain', 'Other reason']].map(([v, en]) => { const n = el('button', { class: 'md-nm', onclick: () => { a = v; kirim.disabled = false; daftar.forEach(x => x.classList.toggle('on', x === n)); } }, L(v, en)); return n; });
    return [el('h2', { class: 'h2' }, L('Kenapa dilaporkan?', 'Why are you reporting this?')), daftar, el('span', { class: 'hint' }, L('Laporan dibaca tim LMSt. Namamu tidak diberitahukan ke pengirim konten.', 'The LMSt team reads reports. The sender is never told who reported.')), kirim];
  });
}
/* Lembar tim: isinya dimuat dari server, lalu digambar ulang setelah setiap aksi. */
function mdLembarTim(judul, isi, fill) {
  mdSheet(close => {
    const box = el('div', { class: 'stack' }, loadingBox());
    const gambar = r => { box.replaceChildren(...nn(isi(r, x => { if (x) { gambar(x); fill(); } }, close))); };
    api({ action: 'mading_tim' }).then(gambar).catch(e => box.replaceChildren(el('p', { class: 'err' }, e.message)));
    return [el('h2', { class: 'h2' }, judul), box, el('button', { class: 'btn ghost', onclick: close }, L('Tutup', 'Close'))];
  });
}
const mdIsiKartu = p => [el('b', {}, p.untuk ? L(...mdKat(p.kat)) + '. ' + mdUntuk(p) : p.judul || L(...mdKat(p.kat))), p.foto ? mdFotoEl(p.foto, p.rasio) : null, p.j ? mdTiga(p) : el('p', { class: 'md-teks' }, p.isi), el('span', { class: 'hint' }, L('Dari: ', 'From: ') + mdOleh(p))];
// Ajuan tim: pertanyaan, polling, hasil pegawai bulan ini, dan papan TV. Papan TV dilihat dan disetujui dari laptop, supaya terlihat utuh.
const MD_AJUAN = { tayang: ['Papan layar TV', 'TV board'], kuis: ['Pertanyaan minggu ini', 'Question of the week'], polling: ['Polling', 'Poll'], pbi: ['Pegawai bulan ini', 'Colleague of the month'] };
function mdAjuan(x, kabag, ganti) {
  const a = x.isi || {}, w = el('div', { class: 'stack' }), putus = kabag && x.status === 'Menunggu' && x.apa !== 'tayang';
  const aksi = async (b, op, lain, pesan) => { let n = null; await busy(b, async () => { n = await api(Object.assign({ action: 'mading_ajuan', apa: x.apa, id: x.id, op }, lain)); S.md = n.muat; toast(pesan); }); ganti(n); };
  const awal = () => w.replaceChildren(...nn(putus ? el('div', { class: 'row' }, el('button', { class: 'btn rose sm grow', onclick: tolak }, L('Kembalikan', 'Return')), el('button', { class: 'btn sm grow', onclick: e => aksi(e.currentTarget, 'setuju', {}, L('Disetujui dan sudah tampil.', 'Approved and now showing.')) }, L('Setujui', 'Approve'))) : x.aku ? el('button', { class: 'btn line sm', style: 'align-self:flex-start', onclick: e => aksi(e.currentTarget, 'tarik', {}, L('Ajuanmu sudah ditarik.', 'Your request has been withdrawn.')) }, x.status === 'Dikembalikan' ? L('Hapus catatan ini', 'Remove this note') : L('Tarik ajuan', 'Withdraw')) : null));
  const tolak = () => { const t = el('textarea', { class: 'in', maxlength: 200, placeholder: L('Alasan untuk pengirim', 'Reason for the sender'), 'aria-label': L('Alasan untuk pengirim', 'Reason for the sender') }); w.replaceChildren(t, el('button', { class: 'btn rose sm', onclick: e => { if (!t.value.trim()) return toast(L('Tulis alasannya dulu ya.', 'Write the reason first.'), true); aksi(e.currentTarget, 'kembalikan', { alasan: t.value.trim() }, L('Dikembalikan ke pengirim.', 'Returned to the sender.')); } }, L('Kirim kembali', 'Send back'))); t.focus(); };
  awal();
  return el('div', { class: 'md-antre' }, el('span', { class: 'hint' }, L(...MD_AJUAN[x.apa]) + L('. Dari ', '. From ') + x.oleh), x.apa === 'tayang' ? el('p', { class: 'md-teks' }, kabag ? L('Buka Halloo Tim di Workspace untuk melihat papannya, lalu menyetujuinya.', 'Open Halloo Tim in Workspace to see the board and approve it.') : L('Menunggu persetujuan Kepala Bagian.', 'Waiting for the Head of LMSt ARK.')) : [el('b', {}, x.apa === 'pbi' ? a.nama + (a.satker ? ', ' + a.satker : '') : a.q), x.apa === 'pbi' ? (a.pesan || []).map(p => el('p', { class: 'md-teks' }, p)) : a.jenis === 'bebas' ? el('p', { class: 'md-teks' }, L('Dijawab bebas oleh pegawai.', 'Open answers from staff.')) : (a.opsi || []).map((o, n) => el('p', { class: 'md-teks' }, 'ABCDE'[n] + '. ' + o + (x.apa === 'kuis' && a.benar === n ? L(' (jawaban benar)', ' (correct answer)') : ''))), a.selesai ? el('span', { class: 'hint' }, (x.apa === 'kuis' && a.jenis !== 'bebas' ? L('Jawaban dibuka ', 'Revealed on ') : L('Ditutup ', 'Closes ')) + mdTglPendek(a.selesai)) : null],
    x.status === 'Dikembalikan' ? el('span', { class: 'hint' }, L('Dikembalikan. Alasannya: ', 'Returned. Reason: ') + x.alasan) : x.apa !== 'tayang' && !kabag ? el('span', { class: 'hint' }, L('Menunggu persetujuan Kepala Bagian.', 'Waiting for the Head of LMSt ARK.')) : null, w);
}
function mdLembarCek(fill) {
  mdLembarTim(L('Perlu dicek', 'To review'), (r, ganti) => {
    const dariTim = p => L('Dari tim LMSt', 'From the LMSt team') + (p.oleh ? ', ' + p.oleh : '') + '. ' + (r.kabag ? L('Menunggu persetujuanmu.', 'Waiting for your approval.') : L('Menunggu persetujuan Kepala Bagian.', 'Waiting for the Head of LMSt ARK.'));
    const kembali = (p, wadah) => { const t = el('textarea', { class: 'in', maxlength: 200, placeholder: L('Alasan untuk pengirim', 'Reason for the sender'), 'aria-label': L('Alasan untuk pengirim', 'Reason for the sender') }); wadah.replaceChildren(t, el('button', { class: 'btn rose sm', onclick: async e => { if (!t.value.trim()) return toast(L('Tulis alasannya dulu ya.', 'Write the reason first.'), true); ganti(await mdAtur(e.currentTarget, p, 'kembalikan', { alasan: t.value.trim() }, L('Dikembalikan ke pengirim.', 'Returned to the sender.'))); } }, L('Kirim kembali', 'Send back'))); t.focus(); };
    const baris = (p, sebab, ok, op, pesan) => { const w = el('div', { class: 'stack' }), jd = op === 'setuju' ? mdTanggal(p) : null; w.append(el('div', { class: 'row' }, el('button', { class: 'btn rose sm grow', onclick: () => kembali(p, w) }, L('Kembalikan', 'Return')), el('button', { class: 'btn sm grow', onclick: async e => { if (jd && !jd.cek()) return; const t = jd ? jd.isi() : {}; ganti(await mdAtur(e.currentTarget, p, op, t, jd && t.mulai > todayISO() ? L('Terjadwal. Tampil sendiri mulai ', 'Scheduled. It will show from ') + mdTglPendek(t.mulai) + '.' : pesan)); } }, ok))); return el('div', { class: 'md-antre' }, el('span', { class: 'hint' }, sebab), mdIsiKartu(p), p.tanpa ? mdPengirim(p) : null, jd, w); };
    const jawaban = x => { const b = (nilai, kelas, t, pesan) => el('button', { class: 'btn sm grow' + kelas, onclick: async e => { let n = null; await busy(e.currentTarget, async () => { await api({ action: 'mading_main_atur', op: 'jawaban', id: x.id, nilai }); n = await api({ action: 'mading_tim' }); await mdMuat(); toast(pesan); }); ganti(n); } }, t);
      return el('div', { class: 'md-antre' }, el('span', { class: 'hint' }, L('Jawaban pertanyaan minggu ini', 'Answer to this week’s question')), el('p', { class: 'md-teks' }, x.t), el('span', { class: 'hint' }, L('Dari: ', 'From: ') + (x.n || L('Tanpa nama', 'Anonymous'))), el('div', { class: 'row' }, b('simpan', ' line', L('Jangan tampilkan', 'Do not show'), L('Jawaban ini tidak ditampilkan.', 'This answer will not be shown.')), b('tampil', '', L('Tampilkan', 'Approve'), L('Jawaban ini tampil di Mading ARK.', 'This answer is now on Mading ARK.')))); };
    return [r.giliran.length ? el('div', { class: 'md-info' }, mdImg('tim'), el('span', {}, L('Giliran minggu ini: ', 'On duty this week: ') + r.giliran.join(L(' dan ', ' and ')))) : null,
      (r.ajuan || []).map(x => mdAjuan(x, r.kabag, ganti)),
      r.lapor.map(p => baris(p, L('Dilaporkan: ', 'Reported: ') + [...new Set(p.lapor)].join(', '), L('Tetap tampil', 'Keep it'), 'laporan_beres', L('Laporan sudah ditutup.', 'Report closed.'))),
      (r.jawab || []).map(jawaban),
      r.cek.map(p => p.tunggu ? el('div', { class: 'md-antre' }, el('span', { class: 'hint' }, dariTim(p)), mdIsiKartu(p)) : baris(p, p.dariTim ? dariTim(p) : p.sebab, L('Tampilkan', 'Approve'), 'setuju', L('Sudah tampil di Mading ARK.', 'Now on Mading ARK.'))),
      !r.lapor.length && !r.cek.length && !(r.jawab || []).length && !(r.ajuan || []).length ? el('p', { style: 'margin:0' }, L('Semua kiriman sudah dicek.', 'Everything has been reviewed.')) : null];
  }, fill);
}
function mdLembarJadwal(fill) {
  mdLembarTim(L('Terjadwal', 'Scheduled'), (r, ganti) => [el('span', { class: 'hint' }, L('Muncul sendiri di tanggalnya. Pegawai belum bisa melihatnya sebelum itu.', 'Shows by itself on its date. Staff cannot see it before then.')),
    (r.jadwal || []).length ? r.jadwal.map(p => el('div', { class: 'md-antre' }, el('b', {}, mdRentang(p)), mdIsiKartu(p), mdTanggal(p, async (t, b) => ganti(await mdAtur(b, p, 'jadwal', t, L('Tanggal tayang sudah disimpan.', 'Display dates saved.')))), el('button', { class: 'btn rose sm', style: 'align-self:flex-start', onclick: async e => ganti(await mdAtur(e.currentTarget, p, 'arsip', {}, L('Dipindahkan ke arsip.', 'Moved to the archive.'))) }, L('Batal tayang', 'Cancel')))) : el('p', { style: 'margin:0' }, L('Belum ada yang dijadwalkan.', 'Nothing is scheduled yet.'))], fill);
}
function mdLembarArsip(fill) {
  mdLembarTim(L('Arsip', 'Archive'), (r, ganti) => [el('span', { class: 'hint' }, L('Konten pindah ke sini setelah sebulan atau setelah tanggal tayangnya selesai. Yang disematkan tetap tampil sampai tanggalnya selesai.', 'Posts move here after a month or after their last day. Pinned ones stay until their last day.')),
    r.arsip.length ? r.arsip.map(p => el('div', { class: 'md-antre' }, mdIsiKartu(p), el('button', { class: 'btn line sm', onclick: async e => ganti(await mdAtur(e.currentTarget, p, 'tampilkan', {}, L('Tampil lagi di Mading ARK.', 'Back on Mading ARK.'))) }, L('Tampilkan lagi', 'Show again')))) : el('p', { style: 'margin:0' }, L('Arsip masih kosong.', 'The archive is empty.'))], fill);
}
function mdLembarTema(fill) {
  mdSheet(close => [el('h2', { class: 'h2' }, L('Tema bulanan', 'Monthly theme')), el('span', { class: 'hint' }, L('Tema berganti sendiri setiap bulan. Pilih satu kalau mau memakai tema lain.', 'The theme changes by itself each month. Pick one to use another.')),
    [0].concat(MD_TEMA.map((_, i) => i + 1)).map(i => { const b = el('button', { class: 'md-nm' + (S.md.tema === i ? ' on' : ''), onclick: () => { let ok = false; busy(b, async () => { const r = await api({ action: 'mading_tema', tema: i }); S.md.tema = r.tema; ok = true; }).then(() => { if (ok) { close(); fill(); } }); } }, i ? el('span', { style: 'width:86px;flex:none', html: mdBendera(MD_TEMA[i - 1][2]) }) : null, i ? BULAN_PANJANG[LANG][i - 1] + ': ' + L(MD_TEMA[i - 1][0], MD_TEMA[i - 1][1]) : L('Ikuti bulan berjalan', 'Follow the current month')); return b; }), el('button', { class: 'btn ghost', onclick: close }, L('Tutup', 'Close'))]);
}
function mdLembarHasil(fill) {
  mdSheet(close => {
    const box = el('div', { class: 'stack' }, loadingBox());
    const gambar = d => {
      const h = d.hasil[0];
      if (d.diumumkan) return box.replaceChildren(el('p', { style: 'margin:0' }, mdBln(d.bulan) + ': ' + d.diumumkan + L(' sudah diumumkan.', ' has been announced.')));
      if (!h || !h.suara) return box.replaceChildren(el('p', { style: 'margin:0' }, L('Belum ada hasil untuk ', 'No result yet for ') + mdBln(d.bulan) + L('. Usulan ditutup tanggal 20, pilihan ditutup tanggal 27, lalu hasilnya muncul di sini.', '. Nominations close on the 20th, votes on the 27th, then the result shows here.')));
      const seri = d.hasil.filter(x => x.suara === h.suara); let c = seri.find(x => x.nama === d.pilih) || h; const cek = c.alasan.map((a, i) => el('input', { type: 'checkbox', checked: i < 3 }));
      const b = el('button', { class: 'btn', onclick: () => { const pesan = cek.map((x, i) => x.checked ? i : -1).filter(i => i >= 0); if (pesan.length > 6) return toast(L('Pilih paling banyak 6 pesan.', 'Pick at most 6 messages.'), true); let ok = null; busy(b, async () => { ok = await api({ action: 'mading_umumkan', pilih: c.nama, pesan }); await mdMuat(); }).then(() => { if (ok) { if (ok.diajukan) { close(); fill(); return toast(L('Diajukan ke Kepala Bagian. Diumumkan setelah disetujui.', 'Sent for approval. It will be announced once approved.')); } gambar(ok); fill(); toast(L('Sudah diumumkan.', 'Announced.')); } }); } }, (S.me.kabag ? L('Umumkan ', 'Announce ') : L('Ajukan ', 'Propose ')) + c.nama);
      box.replaceChildren(...nn(el('b', {}, mdBln(d.bulan)), d.hasil.map(x => el('div', { class: 'between' }, el('span', {}, x.nama + ', ' + x.satker), el('b', {}, x.suara + L(' suara', ' votes')))),
        seri.length > 1 ? [el('span', { class: 'lbl' }, L('Suaranya sama. Pilih yang diumumkan', 'It is a tie. Pick who to announce')), seri.map(x => el('button', { class: 'md-nm' + (x.nama === c.nama ? ' on' : ''), onclick: () => { d.pilih = x.nama; gambar(d); } }, x.nama))] : null,
        c.alasan.length ? [el('span', { class: 'lbl' }, L('Pesan rekan yang ikut ditampilkan, paling banyak 6', 'Messages to show, at most 6')), c.alasan.map((a, i) => el('label', { class: 'md-cek' }, cek[i], el('span', {}, a)))] : null, b));
    };
    api({ action: 'mading_pbi_tim' }).then(gambar).catch(e => box.replaceChildren(el('p', { class: 'err' }, e.message)));
    return [el('h2', { class: 'h2' }, L('Pegawai bulan ini', 'Colleague of the month')), box, el('button', { class: 'btn ghost', onclick: close }, L('Tutup', 'Close'))];
  });
}

const SCREENS = {
  undangan: undanganScreen, login: loginScreen, buatkode: buatKodeScreen, gantiwajib: gantiWajibScreen, beranda: berandaScreen, qrgedung: qrGedungScreen, layanan: layananScreen, form: formScreen, sukses: suksesScreen,
  mine: mineScreen, mdetail: mdetailScreen, ark: infoArkScreen, mading: madingScreen, saran: saranScreen, jadwal: jadwalScreen, cariruang: cariRuangScreen, konsulsat: konsulSatScreen, sarantim: saranTimScreen, struktur: strukturScreen, itkat: itKatScreen, ittopik: itTopikScreen, saya: sayaScreen, privasi: privasiScreen, faq: faqScreen,
  papan: papanScreen, jadwalruang: jadwalRuangScreen, daftar: daftarScreen, tdetail: tdetailScreen, oper: operScreen, dispo: dispoScreen, kelolainfo: kelolaInfoScreen, resetkode: resetKodeScreen, rekap: rekapScreen, kalender: kalenderScreen, izin: izinScreen, kelolaark: kelolaArkScreen
};
const TEAM_ONLY = ['papan', 'jadwalruang', 'daftar', 'tdetail', 'oper', 'dispo', 'kelolainfo', 'resetkode', 'rekap', 'kelolaark'];
function render() {
  if (S.boot && S.boot.ikon) Object.assign(EMO, S.boot.ikon);
  let s = S.screen;
  if (!UNDANGAN && !S.nama) s = S.screen = 'undangan';
  else if (s === 'undangan' && UNDANGAN) s = S.screen = 'login';
  if (!S.nama && !['undangan', 'login', 'buatkode'].includes(s)) s = S.screen = 'login';
  if (S.nama && TEAM_ONLY.includes(s) && !(S.me && S.me.tim)) s = S.screen = 'beranda';
  if (S.nama && s === 'resetkode' && !S.me.kabag) s = S.screen = 'saya';
  if (S.nama && S.me && S.me.gantiKode && !S.lewatKode && ['beranda', 'ark', 'mine', 'saya'].includes(s)) { if (document.getElementById('gantikode')) return; s = 'gantiwajib'; } // isian yang sedang diketik tidak hilang saat data dimuat ulang
  document.querySelectorAll('.sheetbg').forEach(x => x.remove());
  const out = (SCREENS[s] || berandaScreen)();
  app.replaceChildren(...[].concat(out).filter(Boolean).filter(n => n.tagName !== 'NAV'));
  document.querySelectorAll('body > nav.nav').forEach(n => n.remove());
  const n = [].concat(out).filter(x => x && x.tagName === 'NAV')[0];
  if (n) document.body.append(n);
  document.title = 'Layanan Pegawai LMSt ARK';
}

/* ============ QR PINTU RUANG ============ */
// QR di pintu ruang membuka ?ruang=<nama-ruang>. Disimpan sebentar di HP (2 jam) agar tetap ingat setelah masuk.
const QR_KEY = 'lmst_qr_ruang';
(function bacaQrRuang() {
  try {
    const q = new URLSearchParams(location.search), r = ruangDariSlug(q.get('ruang'));
    if (q.has('ruang')) history.replaceState(history.state, '', location.pathname);
    if (r) localStorage.setItem(QR_KEY, JSON.stringify({ r, t: Date.now() }));
  } catch (e) {}
})();
function qrRuang() { try { const x = JSON.parse(localStorage.getItem(QR_KEY) || 'null'); if (x && x.r && Date.now() - x.t < 2 * 3600e3 && RUANG41.includes(baruRuang(x.r))) return baruRuang(x.r); localStorage.removeItem(QR_KEY); } catch (e) {} return ''; }
function qrRuangHapus() { try { localStorage.removeItem(QR_KEY); } catch (e) {} }

/* ============ MULAI ============ */
(function start() {
  const sess = LS.get('lmst3_sess');
  if (sess && sess.nama && (sess.token || sess.kode) && sess.me) {
    S.nama = sess.nama; S.token = sess.token || ''; S.me = sess.me; S.boot = sess.boot;
    S.screen = 'beranda'; history.replaceState({ screen: 'beranda', p: {} }, '');
    render();
    const muat = () => {
      loadMine().then(() => { if (S.screen === 'beranda') render(); }).catch(() => {});
      if (S.me.tim) loadTim().then(() => { const n = document.querySelector('body > nav.nav'); if (n && ['beranda', 'mine', 'ark', 'saya'].includes(S.screen)) render(); }).catch(() => {});
    };
    // segarkan profil; sesi lama (menyimpan kode akses) ditukar dengan token lalu kodenya dihapus dari HP
    const seg = S.token ? api({ action: 'login' }) : api({ action: 'login', nama: S.nama, kode: sess.kode }, false);
    seg.then(r => { if (r.me) { S.me = r.me; S.boot = r.boot; if (r.token) S.token = r.token; saveSess(); if (['beranda', 'ark', 'saya'].includes(S.screen)) render(); } muat(); })
      .catch(e => { if (/salah|ditemukan|BELUM|Sesi/i.test(e.message)) logout(true); else if (S.token) muat(); });
  } else {
    history.replaceState({ screen: 'login', p: {} }, '');
    render();
  }
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();

/* v3.9.8: emoji yang tampil di layar diganti ikon Halloo (pesan WhatsApp dan isian tetap emoji) */
(function(){
  var MAP={"🏥": "kesehatan", "📆": "cuti", "🗂": "info-lain", "📚": "info-ark", "🏛": "tentang-ark", "🎨": "program-budaya", "🥳": "perayaan", "🏕": "konsinyering", "📣": "pengumuman", "📢": "pengumuman", "⚠": "penting", "🎖": "upacara", "🎤": "webinar", "🏖": "libur", "🗳": "polling", "🎂": "ulang-tahun", "📈": "kenaikan-pangkat", "🎓": "tugas-belajar", "🏅": "penghargaan", "🏆": "penghargaan-satker", "📍": "check-in", "🔄": "mutasi-rotasi", "🤝": "mutasi-pegawai", "📅": "kalender-event", "🏢": "kecil-kota", "💌": "saran", "🆕": "status-baru", "⏳": "status-diproses", "🔎": "status-review", "✅": "status-selesai", "🚫": "status-tidak-bisa", "❌": "status-dibatalkan", "🕒": "kecil-jam", "⏰": "kecil-pengingat", "📌": "kecil-pin", "📤": "kecil-kirim", "📞": "kecil-telepon", "📱": "kecil-hp", "📲": "kecil-simpan-kalender", "🔔": "kecil-lonceng", "⭐": "kecil-bintang", "⚙": "kecil-pengaturan", "📄": "kecil-dokumen", "📎": "kecil-lampiran", "🔗": "kecil-tautan", "🛠": "kecil-perbaikan", "🏙": "kecil-kota", "👁": "kecil-lihat", "👀": "kecil-pratinjau", "🙈": "kecil-sembunyikan", "🎯": "kecil-target", "🔁": "kecil-pesan-lagi", "📊": "kecil-rekap", "🔥": "kecil-mendesak", "✉": "kecil-surat", "🍽": "kecil-makan", "🧳": "kecil-koper", "👤": "kecil-orang", "👥": "kecil-rekan", "💬": "kecil-percakapan", "🔢": "kecil-angka", "🙋": "kecil-pic", "👑": "kecil-leader", "👔": "kecil-dress-code", "🗺": "kecil-denah", "✍": "kecil-tulis", "🧾": "kecil-kwitansi", "💰": "kecil-biaya", "🔖": "kecil-label", "🎫": "kecil-nomor-tiket", "🧰": "kecil-per-layanan", "📷": "kecil-foto-profil", "📸": "kecil-foto", "🛟": "kecil-bantuan", "☑": "kecil-pilihan", "🚀": "kecil-roket", "☕": "barang-kopi", "🍜": "barang-mi", "🧻": "barang-tisu", "🧴": "barang-sabun", "💧": "barang-air", "🪑": "barang-kursi", "🛒": "barang-belanja", "🗄": "barang-lemari", "☀": "sapa-pagi", "👋": "sapa-halo", "👆": "sapa-ketuk", "🎉": "sapa-hore", "🙏": "sapa-terima-kasih", "💙": "sapa-hati", "👏": "sapa-tepuk-tangan", "👍": "sapa-jempol", "💪": "sapa-semangat", "💐": "sapa-bunga", "😕": "sapa-bingung", "🔏": "kecil-sembunyikan", "🦷": "topik-gigi", "💉": "topik-vaksin", "🛏": "topik-rawat-inap", "🚑": "topik-darurat", "🤱": "topik-cuti-melahirkan", "🤰": "topik-cuti-melahirkan", "🕊": "topik-duka", "💻": "aset", "🕘": "kecil-jam", "🎌": "upacara", "🌴": "libur", "📇": "saya", "🔍": "dpai", "🛡": "drpk", "⚖": "dpik"};
  var keys=Object.keys(MAP).sort(function(a,b){return b.length-a.length});
  var re=new RegExp('('+keys.map(function(k){return k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}).join('|')+')\uFE0F?','g');
  var SKIP={TEXTAREA:1,INPUT:1,SCRIPT:1,STYLE:1,OPTION:1,SELECT:1,TITLE:1};
  function swap(root){
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),list=[],n;
    while((n=w.nextNode())){ var p=n.parentNode; if(!p||SKIP[p.nodeName]||(p.closest&&p.closest('.mi,svg'))) continue; re.lastIndex=0; if(re.test(n.nodeValue)) list.push(n); }
    list.forEach(function(t){
      var f=document.createDocumentFragment(),s=t.nodeValue,last=0,m; re.lastIndex=0;
      while((m=re.exec(s))){ if(m.index>last) f.appendChild(document.createTextNode(s.slice(last,m.index)));
        var nm='halloo-'+MAP[m[1]],sp=document.createElement('span'); sp.className='mi ei'; sp.setAttribute('data-fn',nm+'.png');
        var im=document.createElement('img'); im.src='icons/'+nm+'.png'; im.alt=''; im.setAttribute('aria-hidden','true'); sp.appendChild(im); f.appendChild(sp); last=re.lastIndex; }
      if(last<s.length) f.appendChild(document.createTextNode(s.slice(last)));
      t.parentNode.replaceChild(f,t);
    });
  }
  function go(){ swap(document.body); }
  new MutationObserver(function(ms){ ms.forEach(function(m){ m.addedNodes.forEach(function(a){ if(a.nodeType===1) swap(a); else if(a.nodeType===3&&a.parentNode) swap(a.parentNode); }); }); }).observe(document.body,{childList:true,subtree:true});
  go();
})();
