let totalPendaftar = 0;
let totalLulus = 0;
let totalTidakLulus = 0;

/* MULAI APP */

function mulaiApp(){

  document
    .getElementById("menuAwal")
    .classList.add("hidden");

  document
    .getElementById("actionBar")
    .classList.remove("hidden");

  document
    .getElementById("tableCard")
    .classList.remove("hidden");

}

/* BUKA POPUP */

function bukaPopup(){

  document
    .getElementById("popup")
    .classList.remove("hidden");

}

/* TUTUP POPUP */

function tutupPopup(){

  document
    .getElementById("popup")
    .classList.add("hidden");

  document
    .getElementById("dynamicForm")
    .innerHTML = "";

  document
    .getElementById("jumlahData")
    .value = "";

}

/* BUAT FORM */

function buatForm(){

  const jumlah = parseInt(
    document.getElementById("jumlahData").value
  );

  const container =
    document.getElementById("dynamicForm");

  container.innerHTML = "";

  if(!jumlah || jumlah < 1){
    return;
  }

  for(let i = 1; i <= jumlah; i++){

    container.innerHTML += `

      <div class="form-item">

        <h3>Data Pendaftar ${i}</h3>

        <div class="form-grid">

          <div class="input-box">
            <label>Kode Pendaftaran</label>
            <input
            type="text"
            class="kode"
            placeholder="A2-101-9">
          </div>

          <div class="input-box">
            <label>Nama Pendaftar</label>
            <input type="text" class="nama">
          </div>

          <div class="input-box">
            <label>Tempat Lahir</label>
            <input type="text" class="tempat">
          </div>

          <div class="input-box">
            <label>Tanggal Lahir</label>
            <input type="date" class="tanggal">
          </div>

          <div class="input-box">
            <label>Pekerjaan Orang Tua</label>
            <input type="text" class="ortu">
          </div>

          <div class="input-box">

            <label>Jenis Kelamin</label>

            <div class="radio-group">

              <label>
                <input
                type="radio"
                name="jk${i}"
                value="Laki-Laki">

                Laki-Laki
              </label>

              <label>
                <input
                type="radio"
                name="jk${i}"
                value="Perempuan">

                Perempuan
              </label>

            </div>

          </div>

          <div class="input-box">
            <label>Matematika</label>
            <input type="number" class="mtk">
          </div>

          <div class="input-box">
            <label>Bahasa Inggris</label>
            <input type="number" class="inggris">
          </div>

          <div class="input-box">
            <label>Pengetahuan Umum</label>
            <input type="number" class="umum">
          </div>

        </div>

      </div>

    `;

  }

  container.innerHTML += `

    <button
      type="button"
      class="submit-btn"
      onclick="simpanSemua()">

      Simpan Semua Data

    </button>

  `;

}

/* SIMPAN SEMUA */

function simpanSemua(){

  const items =
    document.querySelectorAll(".form-item");

  items.forEach((item,index)=>{

    const kode =
      item.querySelector(".kode").value;

    const nama =
      item.querySelector(".nama").value;

    const tempat =
      item.querySelector(".tempat").value;

    const tanggal =
      item.querySelector(".tanggal").value;

    const ortu =
      item.querySelector(".ortu").value;

    const mtk =
      parseFloat(
        item.querySelector(".mtk").value
      );

    const inggris =
      parseFloat(
        item.querySelector(".inggris").value
      );

    const umum =
      parseFloat(
        item.querySelector(".umum").value
      );

    const jk =
      item.querySelector(
        `input[name="jk${index+1}"]:checked`
      );

    /* VALIDASI */

    if(
      !kode ||
      !nama ||
      !tempat ||
      !tanggal ||
      !ortu ||
      isNaN(mtk) ||
      isNaN(inggris) ||
      isNaN(umum)
    ){
      return;
    }

    /* LOGIKA KODE */

    let ketTes = "";

    const awal =
      kode.charAt(0).toUpperCase();

    if(awal === "A"){

      ketTes = "Gedung A";

    }
    else if(awal === "B"){

      ketTes = "Gedung B";

    }
    else if(awal === "V"){

      ketTes = "Viktor";

    }
    else{

      ketTes = "-";

    }

    /* BULAN TES */

    const bulanTes =
      kode.slice(-1);

    /* HITUNG RATA */

    const rata =
      ((mtk + inggris + umum)/3).toFixed(2);

    let ket = "";
    let badge = "";

    if(rata >= 70){

      ket = "Lulus";
      badge = "lulus";
      totalLulus++;

    }
    else if(rata >= 60){

      ket = "Cadangan";
      badge = "cadangan";

    }
    else{

      ket = "Tidak Lulus";
      badge = "tidak-lulus";
      totalTidakLulus++;

    }

    totalPendaftar++;

    /* MASUK TABEL */

    document.getElementById("tableBody").innerHTML += `

      <tr>

        <td>${kode}</td>

        <td>${nama}</td>

        <td>${tempat}</td>

        <td>
          ${jk ? jk.value : "-"}
        </td>

        <td>${tanggal}</td>

        <td>${ortu}</td>

        <td>${ketTes}</td>

        <td>${bulanTes}</td>

        <td>${mtk}</td>

        <td>${inggris}</td>

        <td>${umum}</td>

        <td>${rata}</td>

        <td>
          <span class="badge ${badge}">
            ${ket}
          </span>
        </td>

      </tr>

    `;

  });

  /* UPDATE JUMLAH */

  document.getElementById(
    "jmlPendaftar"
  ).innerText = totalPendaftar;

  document.getElementById(
    "jmlLulus"
  ).innerText = totalLulus;

  document.getElementById(
    "jmlTidakLulus"
  ).innerText = totalTidakLulus;

  /* TUTUP POPUP */

  tutupPopup();

}

/* RESET TABEL */

function resetTabel(){

  const konfirmasi = confirm(
    "Yakin ingin menghapus semua data?"
  );

  if(!konfirmasi){
    return;
  }

  document.getElementById(
    "tableBody"
  ).innerHTML = "";

  totalPendaftar = 0;
  totalLulus = 0;
  totalTidakLulus = 0;

  document.getElementById(
    "jmlPendaftar"
  ).innerText = 0;

  document.getElementById(
    "jmlLulus"
  ).innerText = 0;

  document.getElementById(
    "jmlTidakLulus"
  ).innerText = 0;

}