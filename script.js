// --- DOCTOR CARD CLICK TO PROFILE PAGE ---
document.addEventListener('DOMContentLoaded', function () {
	const doctorCards = document.querySelectorAll('.doctor-card');
	doctorCards.forEach(function(card) {
		card.addEventListener('click', function() {
			const name = card.querySelector('.doctor-name')?.textContent || '';
			const profession = card.querySelector('.doctor-profession')?.textContent || '';
			const desc = card.querySelector('.doctor-desc-content p')?.textContent || '';
			const params = new URLSearchParams({ name, profession, desc });
			window.location.href = 'doctor-profile.html?' + params.toString();
		});
		card.style.cursor = 'pointer';
	});
});
// --- RESERVASI FORM LOGIC ---
document.addEventListener('DOMContentLoaded', function () {
	// Tampilkan subkategori jika kategori dicentang
	document.querySelectorAll('.kategori-item input[type="checkbox"]').forEach(function(cat) {
		cat.addEventListener('change', function() {
			var sub = document.querySelector('.subkategori-list[data-kategori="'+cat.id+'"]');
			if(sub) sub.style.display = cat.checked ? 'flex' : 'none';
		});
	});
	// Submit form: redirect ke admin.html (dummy)
	var reservasiForm = document.getElementById('reservasiForm');
	if(reservasiForm) {
		reservasiForm.addEventListener('submit', function(e) {
			e.preventDefault();
			window.location.href = 'admin.html';
		});
	}
});
// --- SERVICE SLIDER ARROW LOGIC ---
document.addEventListener('DOMContentLoaded', function () {
	const slider = document.querySelector('.service-slider');
	const leftBtn = document.querySelector('.service-arrow.left');
	const rightBtn = document.querySelector('.service-arrow.right');
	if (slider && leftBtn && rightBtn) {
		leftBtn.addEventListener('click', function () {
			slider.scrollBy({ left: -slider.offsetWidth * 0.8, behavior: 'smooth' });
		});
		rightBtn.addEventListener('click', function () {
			slider.scrollBy({ left: slider.offsetWidth * 0.8, behavior: 'smooth' });
		});
	}
});
// --- Hero Slider Logic ---
document.addEventListener('DOMContentLoaded', function () {
	const slides = document.querySelectorAll('.hero-slide');
	const dots = document.querySelectorAll('.hero-slider-dots .dot');
	let current = 0;
	let timer = null;

	function showSlide(idx) {
		slides.forEach((slide, i) => {
			slide.classList.toggle('active', i === idx);
		});
		dots.forEach((dot, i) => {
			dot.classList.toggle('active', i === idx);
		});
		current = idx;
	}

	function nextSlide() {
		let next = (current + 1) % slides.length;
		showSlide(next);
	}

	function startAutoSlide() {
		timer = setInterval(nextSlide, 5000);
	}

	function resetAutoSlide() {
		clearInterval(timer);
		startAutoSlide();
	}

	dots.forEach((dot, idx) => {
		dot.addEventListener('click', () => {
			showSlide(idx);
			resetAutoSlide();
		});
	});

	showSlide(0);
	startAutoSlide();
});
document.addEventListener('DOMContentLoaded',function(){
	// Smooth scrolling for anchor links (prevents "teleport")
	const topBar = document.querySelector('.top-bar');
	const nav = document.querySelector('.nav');
	function getHeaderOffset(){
		let offset = 0;
		if(nav) offset += nav.offsetHeight;
		if(topBar && getComputedStyle(topBar).display !== 'none') offset += topBar.offsetHeight;
		return offset;
	}

	function smoothScrollToHash(hash){
		let target = null;
		if(hash === '#top') {
			target = document.body;
		} else {
			target = document.querySelector(hash);
		}
		if(!target) return;
		const offset = getHeaderOffset() + 12; // small gap
		const top = (hash === '#top' ? 0 : target.getBoundingClientRect().top + window.pageYOffset - offset);
		window.scrollTo({ top, behavior: 'smooth' });
	}

	// Attach to all internal anchors
	document.querySelectorAll('a[href^="#"]').forEach(a=>{
		a.addEventListener('click',function(e){
			const href = a.getAttribute('href');
			if(!href || href === '#') return;
			if(href.startsWith('#')){
				e.preventDefault();
				// close mobile nav if open
				const navLinks = document.getElementById('navLinks');
				if(navLinks && navLinks.classList.contains('show')) navLinks.classList.remove('show');
				smoothScrollToHash(href);
			}
		})
	});

	// Mobile nav toggle
	const navToggle = document.getElementById('navToggle');
	const navLinks = document.getElementById('navLinks');
	if(navToggle && navLinks) {
		navToggle.addEventListener('click',()=>{
			navLinks.classList.toggle('show');
		});
	}

	// Booking form: kirim data ke backend Node.js
	const bookingForm = document.getElementById('bookingForm');
	if(bookingForm) {
		bookingForm.addEventListener('submit', function(e) {
			e.preventDefault();
			const name = bookingForm.name.value.trim();
			const phone = bookingForm.phone.value.trim();
			const date = bookingForm.date.value || null;
			if (!name || !phone) {
				alert('Mohon isi nama dan telepon.');
				return;
			}
			fetch('https://klinik-backend-production-0d48.up.railway.app/api/appointments', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ name, phone, date })
			})
			.then(res => res.json())
			.then(data => {
				bookingForm.querySelector('button').textContent = 'Terkirim';
				setTimeout(() => { bookingForm.reset(); bookingForm.querySelector('button').textContent = 'Kirim' }, 1200);
				alert('Terima kasih, permintaan janji telah dikirim. Kami akan menghubungi Anda.');
			})
			.catch(() => alert('Gagal mengirim permintaan. Coba lagi.'));
		});
	}

	// Contact form handler
	const contactForm = document.getElementById('contactForm');
	if(contactForm) {
		contactForm.addEventListener('submit',function(e){
			e.preventDefault();
			const cname = contactForm.cname.value.trim();
			const cphone = contactForm.cphone.value.trim();
			const cmessage = contactForm.cmessage.value.trim();
			if(!cname || !cphone || !cmessage){
				alert('Mohon lengkapi semua bidang pada formulir.');
				return;
			}
			contactForm.querySelector('button').textContent = 'Terkirim';
			setTimeout(()=>{contactForm.reset();contactForm.querySelector('button').textContent='Kirim'},1200);
			alert('Pesan terkirim. Terima kasih telah menghubungi kami.');
		});
	}
});
document.addEventListener('DOMContentLoaded',function(){
	// Smooth scrolling for anchor links (prevents "teleport")
	const topBar = document.querySelector('.top-bar');
	const nav = document.querySelector('.nav');
	function getHeaderOffset(){
		let offset = 0;
		if(nav) offset += nav.offsetHeight;
		if(topBar && getComputedStyle(topBar).display !== 'none') offset += topBar.offsetHeight;
		return offset;
	}

	function smoothScrollToHash(hash){
		const target = document.querySelector(hash);
		if(!target) return;
		const offset = getHeaderOffset() + 12; // small gap
		const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
		window.scrollTo({ top, behavior: 'smooth' });
	}

	// Attach to all internal anchors
	document.querySelectorAll('a[href^="#"]').forEach(a=>{
		a.addEventListener('click',function(e){
			const href = a.getAttribute('href');
			if(!href || href === '#') return;
			if(href.startsWith('#')){
				e.preventDefault();
				// close mobile nav if open
				const navLinks = document.getElementById('navLinks');
				if(navLinks && navLinks.classList.contains('show')) navLinks.classList.remove('show');
				smoothScrollToHash(href);
			}
		})
	});

	// Mobile nav toggle
	const navToggle = document.getElementById('navToggle');
	const navLinks = document.getElementById('navLinks');
	navToggle.addEventListener('click',()=>{
		navLinks.classList.toggle('show');
	});

		// Booking form: kirim data ke backend Node.js
		const bookingForm = document.getElementById('bookingForm');
		bookingForm.addEventListener('submit', function(e) {
			e.preventDefault();
			const name = bookingForm.name.value.trim();
			const phone = bookingForm.phone.value.trim();
			const date = bookingForm.date.value || null;
			if (!name || !phone) {
				alert('Mohon isi nama dan telepon.');
				return;
			}
			fetch('https://klinik-backend-production-0d48.up.railway.app/api/appointments', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ name, phone, date })
			})
			.then(res => res.json())
			.then(data => {
				bookingForm.querySelector('button').textContent = 'Terkirim';
				setTimeout(() => { bookingForm.reset(); bookingForm.querySelector('button').textContent = 'Kirim' }, 1200);
				alert('Terima kasih, permintaan janji telah dikirim. Kami akan menghubungi Anda.');
			})
			.catch(() => alert('Gagal mengirim permintaan. Coba lagi.'));
		});

	// Contact form handler
	const contactForm = document.getElementById('contactForm');
	contactForm.addEventListener('submit',function(e){
		e.preventDefault();
		const cname = contactForm.cname.value.trim();
		const cphone = contactForm.cphone.value.trim();
		const cmessage = contactForm.cmessage.value.trim();
		if(!cname || !cphone || !cmessage){
			alert('Mohon lengkapi semua bidang pada formulir.');
			return;
		}
		contactForm.querySelector('button').textContent = 'Terkirim';
		setTimeout(()=>{contactForm.reset();contactForm.querySelector('button').textContent='Kirim'},1200);
		alert('Pesan terkirim. Terima kasih telah menghubungi kami.');
	});
});
// --- RATING & FEEDBACK LOGIC ---
document.addEventListener('DOMContentLoaded', function () {
	// Emoji selection logic
	const emojiBtns = document.querySelectorAll('.emoji-btn');
	let selectedEmoji = null;
	emojiBtns.forEach(btn => {
		btn.addEventListener('click', function () {
			emojiBtns.forEach(b => b.classList.remove('selected'));
			btn.classList.add('selected');
			selectedEmoji = btn.getAttribute('data-value');
		});
	});

	// Render ulang slider ulasan
	function fetchAndRenderUlasanSlider() {
		const slider = document.getElementById('ratingSlider');
		if (!slider) return;
		fetch('http://localhost:3000/api/ratings')
			.then(res => res.json())
			.then(ulasanArr => {
				slider.innerHTML = '';
				if (!ulasanArr || ulasanArr.length === 0) {
					slider.innerHTML = '<div class="rating-empty">Belum ada ulasan. Jadilah yang pertama berbagi pengalaman!</div>';
					return;
				}
				ulasanArr.forEach((u, i) => {
					const box = document.createElement('div');
					box.className = 'rating-item';
					box.innerHTML = `
						<div class="rating-item-header">
							<span class="rating-nama">${u.nama}</span>
							<span class="rating-emoji">${u.emoji}</span>
						</div>
						<div class="rating-text">${u.text ? u.text : '(Tanpa komentar)'}</div>
					`;
					slider.appendChild(box);
				});
				// Reset transform
				slider.style.transform = 'translateX(0)';
			});
	}

	// Auto-scroll slider ulasan (loop)
	let autoScrollInterval = null;
	function startAutoScrollSlider() {
		const slider = document.getElementById('ratingSlider');
		if (!slider) return;
		clearInterval(autoScrollInterval);
		let idx = 0;
		function updateActiveBox() {
			const items = slider.querySelectorAll('.rating-item');
			if (items.length === 0) return;
			// Hitung posisi tengah slider
			const sliderRect = slider.getBoundingClientRect();
			const center = sliderRect.left + sliderRect.width / 2;
			items.forEach((box, i) => {
				const boxRect = box.getBoundingClientRect();
				const boxCenter = boxRect.left + boxRect.width / 2;
				const dist = Math.abs(center - boxCenter);
				// Skala: semakin dekat ke tengah, semakin besar
				let scale = 1 - Math.min(dist / sliderRect.width, 0.5) * 0.25; // max scale 1.0, min 0.875
				box.style.transform = `scale(${scale})`;
				box.style.opacity = scale > 0.98 ? 1 : 0.7;
			});
		}
		function slideToBox(i) {
			const items = slider.querySelectorAll('.rating-item');
			if (items.length === 0) return;
			const boxWidth = items[i].offsetWidth + 24; // 24px gap
			slider.style.transition = 'transform 0.7s cubic-bezier(.7,.2,.3,1)';
			slider.style.transform = `translateX(-${i * boxWidth}px)`;
			setTimeout(updateActiveBox, 800);
		}
		autoScrollInterval = setInterval(() => {
			const items = slider.querySelectorAll('.rating-item');
			if (items.length === 0) return;
			idx = (idx + 1) % items.length;
			slideToBox(idx);
		}, 3000);
		// Mulai dari pertama
		slideToBox(0);
		setTimeout(updateActiveBox, 900);
	}

	// Feedback form submit
	const feedbackForm = document.getElementById('feedbackForm');
	const feedbackThankyou = document.getElementById('feedbackThankyou');
	const doneBtn = document.getElementById('doneBtn');
	if (feedbackForm) {
		feedbackForm.addEventListener('submit', function (e) {
			e.preventDefault();
			if (!selectedEmoji) {
				alert('Silakan pilih emoji yang sesuai pengalaman Anda.');
				return;
			}
			// Ambil data
			const nama = feedbackForm.querySelector('#feedback-nama').value.trim() || 'Anonim';
			const feedbackText = feedbackForm.querySelector('.feedback-text').value.trim();
			let emojiLabel = '';
			let emojiIcon = '';
			switch(selectedEmoji) {
				case 'buruk': emojiLabel = 'Buruk'; emojiIcon = '😔'; break;
				case 'cukup': emojiLabel = 'Cukup'; emojiIcon = '🙂'; break;
				case 'suka': emojiLabel = 'Suka sekali'; emojiIcon = '😍'; break;
				default: emojiLabel = selectedEmoji; emojiIcon = '';
			}
			// Kirim ke backend
			const ulasan = { nama, emoji: emojiIcon, label: emojiLabel, text: feedbackText };
			fetch('http://localhost:3000/api/ratings', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(ulasan)
			})
			.then(res => res.json())
			.then(() => {
				fetchAndRenderUlasanSlider();
				feedbackForm.style.display = 'none';
				feedbackThankyou.style.display = 'flex';
			});
		});
	}
	if (doneBtn) {
		doneBtn.addEventListener('click', function () {
			feedbackThankyou.style.display = 'none';
			feedbackForm.style.display = 'flex';
			emojiBtns.forEach(b => b.classList.remove('selected'));
			selectedEmoji = null;
			feedbackForm.reset();
		});
	}

		// Inisialisasi saat load
	});
