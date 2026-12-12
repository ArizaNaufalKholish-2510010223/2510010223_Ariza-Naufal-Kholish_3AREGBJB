const mahasiswa = [
  { nim: '2410010003', nama: 'Dini Maharani', status: 'Non-aktif', angkatan: '2024' },
  { nim: '2310010002', nama: 'Fajar Nugroho', status: 'Cuti', angkatan: '2023' },
  { nim: '2310010001', nama: 'Rina Aulia', status: 'Aktif', angkatan: '2023' }
];

const tbody = document.querySelector('#tabelMhs tbody');
const cari = document.getElementById('cari');
const filterStatus = document.getElementById('filterStatus');
const infoCari = document.getElementById('infoCari');
const daftarTerbaru = document.getElementById('daftarTerbaru');
const modalTambah = document.getElementById('modalTambah');
const modalHapus = document.getElementById('modalHapus');
const formTambah = document.getElementById('formTambah');
const alertForm = document.getElementById('alertForm');

function buatElemen(tag, teks, className = '') {
  const elemen = document.createElement(tag);
  elemen.textContent = teks;
  if (className) elemen.className = className;
  return elemen;
}

function buatTombol(aksi, data, className, target) {
  const tombol = buatElemen('button', aksi, className);
  tombol.type = 'button';
  tombol.dataset.bsToggle = 'modal';
  tombol.dataset.bsTarget = target;
  tombol.dataset.nim = data.nim;
  tombol.dataset.nama = data.nama;
  tombol.setAttribute('aria-label', `${aksi} ${data.nama}`);
  return tombol;
}

function buatBaris(data) {
  const tr = document.createElement('tr');
  tr.dataset.angkatan = data.angkatan;
  const nama = buatElemen('th', data.nama);
  nama.scope = 'row';
  const warna = { Aktif: 'success', Cuti: 'warning', 'Non-aktif': 'secondary' }[data.status];
  const status = document.createElement('td');
  status.append(buatElemen('span', data.status, `badge text-bg-${warna}`));
  const aksi = document.createElement('td');
  aksi.className = 'text-end text-nowrap';
  aksi.append(
    buatTombol('Detail', data, 'btn btn-outline-primary btn-sm me-1', '#modalDetail'),
    buatTombol('Hapus', data, 'btn btn-outline-danger btn-sm', '#modalHapus')
  );
  tr.append(buatElemen('td', data.nim), nama, status, aksi);
  return tr;
}

function perbaruiRingkasan() {
  for (const [status, id] of [
    ['Aktif', 'jumlahAktif'],
    ['Cuti', 'jumlahCuti'],
    ['Non-aktif', 'jumlahNonaktif']
  ]) {
    document.getElementById(id).textContent = mahasiswa.filter((data) => data.status === status).length;
  }

  daftarTerbaru.replaceChildren();
  if (mahasiswa.length === 0) {
    daftarTerbaru.append(buatElemen('li', 'Belum ada mahasiswa.', 'list-group-item text-body-secondary'));
    return;
  }
  for (const data of mahasiswa.slice(0, 3)) {
    const item = document.createElement('li');
    item.className = 'list-group-item d-flex justify-content-between align-items-center gap-2';
    item.append(
      buatElemen('span', data.nama),
      buatElemen('span', `Angkatan ${data.angkatan}`, 'badge text-bg-primary')
    );
    daftarTerbaru.append(item);
  }
}

// Baca baris setiap kali agar mahasiswa yang baru ditambahkan ikut tersaring.
function saring() {
  const kata = cari.value.trim().toLowerCase();
  const statusDipilih = filterStatus.value;
  const baris = tbody.querySelectorAll('tr');
  let jumlah = 0;

  baris.forEach((tr) => {
    const nim = tr.cells[0].textContent.toLowerCase();
    const nama = tr.cells[1].textContent.toLowerCase();
    const status = tr.cells[2].textContent.trim();
    const cocok = (nim.includes(kata) || nama.includes(kata)) &&
      (!statusDipilih || status === statusDipilih);
    tr.classList.toggle('d-none', !cocok);
    if (cocok) jumlah++;
  });

  infoCari.textContent = `${jumlah} dari ${baris.length} mahasiswa ditampilkan`;
}

function tampilkanToast(pesan) {
  document.getElementById('isiToast').textContent = pesan;
  bootstrap.Toast.getOrCreateInstance(document.getElementById('toastInfo')).show();
}

mahasiswa.forEach((data) => tbody.append(buatBaris(data)));
perbaruiRingkasan();
saring();
cari.addEventListener('input', saring);
filterStatus.addEventListener('change', saring);

document.getElementById('modalDetail').addEventListener('show.bs.modal', (event) => {
  const pemicu = event.relatedTarget;
  document.getElementById('detailNim').textContent = pemicu.dataset.nim;
  document.getElementById('detailNama').textContent = pemicu.dataset.nama;
});

modalTambah.addEventListener('shown.bs.modal', () => document.getElementById('inNim').focus());
modalTambah.addEventListener('hidden.bs.modal', () => alertForm.classList.add('d-none'));

formTambah.addEventListener('submit', (event) => {
  event.preventDefault();
  const nim = document.getElementById('inNim').value.trim();
  const nama = document.getElementById('inNama').value.trim();
  const angkatan = document.getElementById('inAngkatan').value;

  if (!nama) {
    alertForm.textContent = 'Nama lengkap perlu diisi.';
    alertForm.classList.remove('d-none');
    return;
  }
  if (mahasiswa.some((data) => data.nim === nim)) {
    alertForm.textContent = `NIM ${nim} sudah terdaftar. Periksa kembali isian.`;
    alertForm.classList.remove('d-none');
    return;
  }

  const dataBaru = { nim, nama, status: 'Aktif', angkatan };
  mahasiswa.unshift(dataBaru);
  tbody.prepend(buatBaris(dataBaru));
  formTambah.reset();
  alertForm.classList.add('d-none');
  perbaruiRingkasan();
  saring();
  bootstrap.Modal.getInstance(modalTambah).hide();
  tampilkanToast(`${nama} berhasil ditambahkan.`);
});

let barisTarget = null;
modalHapus.addEventListener('show.bs.modal', (event) => {
  barisTarget = event.relatedTarget.closest('tr');
  modalHapus.querySelector('.nama-target').textContent = event.relatedTarget.dataset.nama;
});

document.getElementById('btnYaHapus').addEventListener('click', () => {
  if (!barisTarget) return;
  const nim = barisTarget.cells[0].textContent;
  const nama = barisTarget.cells[1].textContent;
  const index = mahasiswa.findIndex((data) => data.nim === nim);
  if (index !== -1) mahasiswa.splice(index, 1);
  barisTarget.remove();
  perbaruiRingkasan();
  saring();
  bootstrap.Modal.getInstance(modalHapus).hide();
  tampilkanToast(`Data ${nama} dihapus.`);
});

modalHapus.addEventListener('hidden.bs.modal', () => {
  if (barisTarget && !barisTarget.isConnected) cari.focus();
  barisTarget = null;
});

// Saat tautan navigasi dipilih di ponsel, tutup panel agar konten terlihat.
document.querySelectorAll('#sidebar .nav-link').forEach((tautan) => {
  tautan.addEventListener('click', () => {
    if (window.innerWidth < 992) bootstrap.Offcanvas.getInstance(document.getElementById('sidebar'))?.hide();
  });
});
