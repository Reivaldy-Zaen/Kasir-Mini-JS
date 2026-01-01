function hitung() {
    const hargaInput = document.getElementById('hargaBarang');
    const namaBarang = document.getElementById('namaBarang')
    const jumlahInput = document.getElementById('jumlahBarang');
    const hasilTeks = document.getElementById('hasil');

    const harga = Number(hargaInput.value);
    const jumlah = Number(jumlahInput.value);
    const nama = String(namaBarang.value).toUpperCase();

    let total = harga * jumlah;
    let diskon = total * 5 / 100;
    let name = nama;
    let pesan = "";

    if (total >= 200000 ) {
        let hasilAkhir = total - diskon;
        pesan = `Nama Barang yang anda beli yaitu <strong> ${name} </strong><br>`+
                `Total: Rp ${total.toLocaleString()}<br>` +
                `<span class="diskon">Diskon: Rp ${diskon.toLocaleString()}</span><br>` +
                `<strong>Bayar: Rp ${hasilAkhir.toLocaleString()}</strong>`;
    } else {
        pesan = `Nama Barang yang anda beli yaitu ${name} <br>` + 
                `<strong>Total Bayar: Rp ${total.toLocaleString()}</strong><br>` +
               `<small>Belanja Rp 200rb lagi untuk dapat diskon!</small>`;
    }

    hasilTeks.innerHTML = pesan;
}