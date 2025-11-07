document.addEventListener("DOMContentLoaded", () => {
  const kullaniciFormu = document.getElementById("kullanici-formu");
  const girisBolumu = document.getElementById("giris");
  const degerlendirmeBolumu = document.getElementById("degerlendirme-ve-grafikler");
  const hosgeldinizMesaji = document.getElementById("hosgeldiniz");

  const veriKaydetButon = document.getElementById("veri-kaydet");
  const veriTablo = document.getElementById("veri-tablo");
  const grafikCanvas = document.getElementById("grafikCanvas");
  const cizgiGrafikButon = document.getElementById("cizgi-grafik");
  const tavsiyeMesaji = document.getElementById("tavsiye-mesaji"); // Tavsiye mesajı ekleniyor

  // Verileri depolamak için yerel depolama
  let veriler = JSON.parse(localStorage.getItem("veriler")) || [];

  // Kullanıcı giriş işlemi
  kullaniciFormu.addEventListener("submit", (e) => {
    e.preventDefault();

    const isim = document.getElementById("isim").value;
    hosgeldinizMesaji.textContent = `Hoş Geldiniz, ${isim}!`;
    girisBolumu.style.display = "none";
    degerlendirmeBolumu.style.display = "block";

    verileriGoster();
  });

  // Verileri kaydetme işlemi
  veriKaydetButon.addEventListener("click", () => {
    const duygusalPuan = parseInt(document.getElementById("duygusal").value);
    const fizikselPuan = parseInt(document.getElementById("fiziksel").value);
    const sureklilikPuan = parseInt(document.getElementById("sureklilik").value);

    const ortalamaPuan = ((duygusalPuan + fizikselPuan + sureklilikPuan) / 3).toFixed(2);
    const yeniKayit = {
      id: Date.now(), // Her kayıt için benzersiz bir ID
      tarih: new Date().toLocaleDateString(),
      ortalama: ortalamaPuan,
    };

    veriler.push(yeniKayit);
    localStorage.setItem("veriler", JSON.stringify(veriler));
    alert("Veriler kaydedildi!");

    verileriGoster();
    grafikOlustur(); // Grafik oluşturulacak
    tavsiyeVer(ortalamaPuan); // Tavsiye verilecek
  });

  // Tavsiye mesajı verme işlemi
  const tavsiyeVer = (ortalamaPuan) => {
    let tavsiye = "";

    if (ortalamaPuan < 3) {
      tavsiye = "Daha fazla dinlenmeye ihtiyacınız var.";
    } else if (ortalamaPuan >= 3 && ortalamaPuan < 5) {
      tavsiye = "Daha sağlıklı bir yaşam tarzı benimseyin.";
    } else {
      tavsiye = "Harika bir denge bulmuşsunuz!";
    }

    tavsiyeMesaji.textContent = tavsiye; // Tavsiye mesajı gösteriliyor
  };

  // Verileri listeleme işlemi
  const verileriGoster = () => {
    veriTablo.innerHTML = ''; // Eski listeyi temizle
    console.log("Veri Tablosu Güncelleniyor:", veriler); // Verileri kontrol et
    
    veriler.forEach((veri) => {
      const li = document.createElement("li");
      li.textContent = `${veri.tarih} - Ortalama Puan: ${veri.ortalama}`;
    
      const silButon = document.createElement("button");
      silButon.textContent = "Sil";
      silButon.addEventListener("click", () => {
        verileriSil(veri.id);
      });
    
      li.appendChild(silButon);
      veriTablo.appendChild(li);
    });
  };

  // Veriyi silme işlemi
  const verileriSil = (id) => {
    // Silinen veriyi listeden çıkar
    veriler = veriler.filter((veri) => veri.id !== id);
    console.log("Silinen Veriler Sonrası:", veriler); // Silinen verileri kontrol et
    
    // Güncellenmiş veriyi localStorage'a kaydet
    localStorage.setItem("veriler", JSON.stringify(veriler));
    
    alert("Kayıt silindi!");
    
    // Verileri tekrar göster
    verileriGoster();
    
    // Grafik oluştur
    grafikOlustur(); // Verileri geçirerek grafik oluştur
  };

  // Grafik oluşturma
  const grafikOlustur = () => {
    // Veriyi localStorage'dan alın
    veriler = JSON.parse(localStorage.getItem("veriler")) || [];
    console.log("Grafik Oluşturulmadan Önce Veriler:", veriler); // Grafik öncesinde verileri kontrol et
    
    if (veriler.length === 0) return; // Eğer veri yoksa grafik oluşturma

    const tarihVerileri = veriler.map((veri) => veri.tarih);
    const puanVerileri = veriler.map((veri) => veri.ortalama);

    grafikCanvas.innerHTML = ''; // Eski grafiği temizle

    // Yeni grafik oluşturuluyor
    new Chart(grafikCanvas, {
      type: "line", // Çizgi grafiği
      data: {
        labels: tarihVerileri,
        datasets: [
          {
            label: "Ortalama Uyku Puanı",
            data: puanVerileri,
            backgroundColor: "#ff99c8",
            borderColor: "#ff66a3",
            borderWidth: 2,
            pointBackgroundColor: "#ff3366",
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            display: true,
          },
        },
      },
    });
  };

  // Çizgi grafik butonu
  cizgiGrafikButon.addEventListener("click", () => {
    grafikOlustur();
  });

  // Sayfa yüklendiğinde verileri göster
  verileriGoster();
});
