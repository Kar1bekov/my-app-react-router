import React from 'react';

const Gallery = ({ title, images, bg }) => {
  
  const openExternalGallery = (index) => {
    const newTab = window.open('', '_blank');
    newTab.document.write(`
      <html>
      <head>
        <title>Gallery | ${title}</title>
        <style>
          body { margin:0; background:#000; color:#fff; font-family:sans-serif; display:flex; flex-direction:column; align-items:center; }
          .grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(250px, 1fr)); gap:15px; padding:30px; width:90%; }
          .grid img { width:100%; height:180px; object-fit:cover; border-radius:10px; cursor:pointer; transition:0.3s; }
          .grid img:hover { transform:scale(1.05); box-shadow: 0 5px 15px rgba(255,255,255,0.2); }
          
          #viewer { position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.95); 
                    display:none; justify-content:center; align-items:center; z-index:100; backdrop-filter:blur(10px); }
          #fullImg { max-width:90%; max-height:80%; border-radius:5px; transition: 0.2s; }
          
          .btn { position:absolute; top:50%; transform:translateY(-50%); background:none; border:none; 
                 color:white; font-size:50px; cursor:pointer; padding:20px; transition:0.3s; }
          .btn:hover { color:#00dfd8; scale:1.2; }
          #prev { left:20px; } #next { right:20px; }
          #close { position:absolute; top:20px; right:30px; font-size:25px; cursor:pointer; opacity:0.6; }
          #close:hover { opacity:1; }
        </style>
      </head>
      <body>
        <h1>${title}</h1>
        <div class="grid" id="grid"></div>
        <div id="viewer">
          <div id="close">✕ Закрыть</div>
          <button class="btn" id="prev">❮</button>
          <img id="fullImg" src="">
          <button class="btn" id="next">❯</button>
        </div>
        <script>
          const imgs = ${JSON.stringify(images)};
          let cur = ${index};
          const grid = document.getElementById('grid');
          const view = document.getElementById('viewer');
          const fImg = document.getElementById('fullImg');

          imgs.forEach((s, i) => {
            const img = document.createElement('img');
            img.src = s;
            img.onclick = () => { cur=i; fImg.src=imgs[cur]; view.style.display='flex'; };
            grid.appendChild(img);
          });

          const next = () => { cur=(cur+1)%imgs.length; fImg.src=imgs[cur]; };
          const prev = () => { cur=(cur-1+imgs.length)%imgs.length; fImg.src=imgs[cur]; };

          document.getElementById('next').onclick = next;
          document.getElementById('prev').onclick = prev;
          document.getElementById('close').onclick = () => view.style.display='none';
          
          window.onkeydown = (e) => {
            if(view.style.display==='flex') {
              if(e.key==='ArrowRight') next();
              if(e.key==='ArrowLeft') prev();
              if(e.key==='Escape') view.style.display='none';
            }
          };
        </script>
      </body>
      </html>
    `);
  };

  return (
    <div style={{ background: bg, minHeight: '100vh', padding: '50px 20px', textAlign: 'center', color: 'white' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '40px' }}>{title}</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px' }}>
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            onClick={() => openExternalGallery(i)}
            style={{ width: '300px', height: '180px', objectFit: 'cover', borderRadius: '15px', cursor: 'pointer', transition: '0.4s' }}
            onMouseOver={e => e.target.style.transform = 'scale(1.05)'}
            onMouseOut={e => e.target.style.transform = 'scale(1)'}
          />
        ))}
      </div>
    </div>
  );
};

export default Gallery;
