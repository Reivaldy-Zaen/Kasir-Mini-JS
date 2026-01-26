const hargaInput = document.getElementById('hargaBarang');

hargaInput.addEventListener('keyup', function(e) {
    let value = this.value.replace(/[^0-9]/g, '');
    if (value) {
        this.value = parseInt(value).toLocaleString('id-ID');
    }
});

function hitung() {
    const namaInput = document.getElementById('namaBarang');
    const hargaInputRaw = document.getElementById('hargaBarang');
    const jumlahInput = document.getElementById('jumlahBarang');
    const hasilTeks = document.getElementById('hasil');

    const harga = Number(hargaInputRaw.value.replace(/\./g, ''));
    const jumlah = Number(jumlahInput.value);
    const nama = String(namaInput.value).toUpperCase();

    if (!nama || harga <= 0 || jumlah <= 0) {
        alert("Harap masukkan Nama, Harga, dan Jumlah barang yang valid!");
        return;
    }

    let total = harga * jumlah;
    let diskon = 0;
    let pesan = "";

    if (total >= 200000) {
        diskon = total * 5 / 100;
        let hasilAkhir = total - diskon;

        pesan = `Nama Barang: <strong>${nama}</strong><br>` +
                `Jumlah: <strong>${jumlah}</strong><br>` +
                `Total: Rp ${total.toLocaleString('id-ID')}<br>` +
                `<span class="diskon">Diskon (5%): Rp ${diskon.toLocaleString('id-ID')}</span><br>` +
                `<strong>Bayar: Rp ${hasilAkhir.toLocaleString('id-ID')}</strong>`;
    } else {
        let sisaDiskon = 200000 - total;
        pesan = `Nama Barang: <strong>${nama}</strong><br>` +
                `Jumlah: <strong>${jumlah}</strong><br>` +
                `<strong>Total Bayar: Rp ${total.toLocaleString('id-ID')}</strong><br>` +
                `<small>Belanja Rp ${sisaDiskon.toLocaleString('id-ID')} lagi untuk dapat diskon!</small>`;
    }

    hasilTeks.innerHTML = pesan;

    namaInput.value = "";
    hargaInputRaw.value = "";
    jumlahInput.value = "";

    namaInput.focus();
}