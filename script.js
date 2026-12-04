// =========================================
// MAGNETIC CARD EFFECT
// =========================================
const cards = document.querySelectorAll('.magnetic-target');

cards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const moveX = (x - centerX) * 0.1;
    const moveY = (y - centerY) * 0.1;

    card.style.transform = `translate(${moveX}px, ${moveY}px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translate(0px, 0px)';
  });
});

// =========================================
// TRAIL CURSOR EFFECT
// =========================================
document.addEventListener('mousemove', function(e) {
  let trail = document.createElement('div');
  trail.classList.add('trail-particle');
  
  trail.style.left = e.pageX + 'px';
  trail.style.top = e.pageY + 'px';
  
  document.body.appendChild(trail);

  setTimeout(function() {
    trail.remove();
  }, 800);
});

// =========================================
// INTERACTIVE ORNAMENT & SPARKLE EFFECT
// =========================================
document.addEventListener('DOMContentLoaded', () => {
  const letters = document.querySelectorAll('.letter-wrapper');
  
  letters.forEach(wrapper => {
    const ornaments = wrapper.querySelectorAll('.ornament');
    
    ornaments.forEach(ornament => {
      const randomDelay = Math.random() * 2;
      const randomDuration = 2 + Math.random() * 3;
      ornament.style.animationDelay = `${randomDelay}s`;
      ornament.style.animationDuration = `${randomDuration}s`;
    });
    
    wrapper.addEventListener('mouseenter', () => {
      ornaments.forEach((ornament, index) => {
        const angle = (360 / ornaments.length) * index;
        const distance = 15;
        const x = Math.cos(angle * Math.PI / 180) * distance;
        const y = Math.sin(angle * Math.PI / 180) * distance;
        
        ornament.style.transition = 'transform 0.3s ease';
        ornament.style.transform = `translate(${x}px, ${y}px) scale(1.4)`;
      });
    });
    
    wrapper.addEventListener('mouseleave', () => {
      ornaments.forEach(ornament => {
        ornament.style.transition = 'transform 0.5s ease';
        ornament.style.transform = '';
      });
    });
  });
  
  // Sparkle Effect
  const heroTitle = document.getElementById('christmas-title');
  
  setInterval(() => {
    if (!heroTitle) return;
    const sparkle = document.createElement('div');
    sparkle.classList.add('sparkle');
    
    const randomX = Math.random() * heroTitle.offsetWidth;
    const randomY = Math.random() * heroTitle.offsetHeight;
    
    sparkle.style.left = `${randomX}px`;
    sparkle.style.top = `${randomY}px`;
    
    heroTitle.appendChild(sparkle);
    
    setTimeout(() => {
      sparkle.remove();
    }, 1000);
  }, 200);
  
  // =========================================
  // MODAL DETAIL CARD INIT
  // =========================================
  const modal = document.getElementById('card-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBadge = document.getElementById('modal-badge');
  const modalImage = document.getElementById('modal-image');
  const modalDesc = document.getElementById('modal-desc');
  const modalBtn = document.getElementById('modal-btn');
  const modalThumbnails = document.getElementById('modal-thumbnails');
  const closeBtn = document.querySelector('.modal-close');
  
  // DATA ITEM: Sesuaikan nama file gambar dengan yang ada di foldermu
  const itemDetails = {
    'Cadonas': {
      desc: 'Modifikasi kendaraan mewah dengan body kit custom dan interior premium. Skin ini memiliki detail high-poly yang rare.',
      images: ['ferdy.png', 'ferdy2.png', 'ferdy3.png'], 
      link: 'https://discord.gg/Z3khXF7gDk'
    },
    'Jessey': {
      desc: 'Custom skin karakter dengan detail tekstur 4K. Cocok untuk roleplay faksi tertentu.',
      images: ['jessey.png', 'jessey-back.png'],
      link: 'https://discord.gg/Z3khXF7gDk'
    },
    'Oten': {
      desc: 'Aset visual eksklusif dengan animasi khusus. Mendukung server SA-MP versi terbaru.',
      images: ['oten.png'], 
      link: 'https://discord.gg/Z3khXF7gDk'
    }
  };

  // Event Listener untuk setiap kartu
  const gridCards = document.querySelectorAll('.card');
  
  gridCards.forEach(card => {
    card.addEventListener('click', (e) => {
      // Jangan buka modal jika yang diklik adalah link "OFFSALE"
      if(e.target.closest('.card-link')) return;

      const title = card.querySelector('.card-title').textContent;
      const badge = card.querySelector('.badge').textContent;
      const imgSrc = card.querySelector('.card-thumb img').src;
      
      const details = itemDetails[title] || { 
        desc: 'Deskripsi tidak tersedia.', 
        images: [imgSrc],
        link: 'https://discord.gg/Z3khXF7gDk'
      };

      // Set data utama
      modalTitle.textContent = title;
      modalBadge.textContent = badge;
      modalDesc.textContent = details.desc;
      modalBtn.href = details.link;

      // Reset dan buat Thumbnail
      modalThumbnails.innerHTML = ''; 
      
      if (details.images && details.images.length > 1) {
        modalThumbnails.style.display = 'flex';
        
        details.images.forEach((imgUrl, index) => {
          const thumb = document.createElement('img');
          thumb.src = imgUrl;
          thumb.classList.add('thumb-item');
          if (index === 0) thumb.classList.add('active');

          thumb.addEventListener('click', () => {
            modalImage.src = imgUrl;
            document.querySelectorAll('.thumb-item').forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
          });

          modalThumbnails.appendChild(thumb);
        });
      } else {
        modalThumbnails.style.display = 'none';
      }

      modalImage.src = details.images[0];
      modal.classList.add('active');
    });
  });

  // Fungsi Tutup Modal
  const closeModal = () => modal.classList.remove('active');
  
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
  });
});