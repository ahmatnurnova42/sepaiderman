
const listkontainer = document.getElementById('destinasi-list');
const searchinput = document.getElementById('searchinput');
const filterbtns = document.querySelectorAll('.filter-btn'); 

let Datawisataglobal = [];


async function muatDatawisata() {
    try {
        const response = await fetch('data.json'); 
        Datawisataglobal = await response.json();
        tampilkankelayar(Datawisataglobal);
    } catch (error) {
        console.error("Terjadi kesalahan saat memuat data:", error);
    }
}


function tampilkankelayar(wisata) {
    listkontainer.innerHTML = "";

    wisata.forEach(item => {
        const formatrupiah = new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(item.harga_tiket);

        const kartuHTML = `
            <div class="card" onclick="bukaDetail(${item.id})">
                <img src="Gambar/${item.gambar}" alt="${item.nama}">
                <div class="card-content">
                    <span class="category">${item.kategori}</span>
                    <span class="rating">⭐${item.rating}</span>
                    <h3>${item.nama}</h3>
                    <p>${item.deskripsi}</p>
                    <hr>
                    <p class="price">${formatrupiah}</p>
                </div>
            </div>
        `;
        listkontainer.innerHTML += kartuHTML;
    });
}

searchinput.addEventListener('input', (e) => {
    const keyword = e.target.value.toLowerCase();
    const hasilcari = Datawisataglobal.filter(item =>
        item.nama.toLowerCase().includes(keyword)
    );
    tampilkankelayar(hasilcari);
});


filterbtns.forEach(btn => {
    btn.addEventListener('click', () => {
        
        filterbtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const kategoriTerpilih = btn.dataset.category;

        if (kategoriTerpilih === "semua") {
            tampilkankelayar(Datawisataglobal);
        } else {
            const hasilfilter = Datawisataglobal.filter(item => item.kategori === kategoriTerpilih);
            tampilkankelayar(hasilfilter);
        }
    });
});


function bukaDetail(id) {
    const item = Datawisataglobal.find(d => d.id === id);
    const modal = document.getElementById('detailmodal');
    const modalbody = document.getElementById('modalbody');

    
    modalbody.innerHTML = `
        <img src="Gambar/${item.gambar}" style="width:100%; border-radius:10px; margin-bottom:15px;">
        <h2>${item.nama}</h2>
        <p><strong>Lokasi:</strong> ${item.lokasi}</p>
        <p><strong>Deskripsi:</strong> ${item.deskripsi}</p>
        <p><strong>Fasilitas:</strong> ${item.fasilitas.join(', ')}</p>
    `;
    modal.style.display = "block";
}


document.querySelector('.close-btn').onclick = () => {
    document.getElementById('detailmodal').style.display = "none";
};


window.onclick = (event) => {
    const modal = document.getElementById('detailmodal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
};


muatDatawisata();