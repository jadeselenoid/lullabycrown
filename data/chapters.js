/* ============================================================
   data/chapters.js : seluruh isi novel, prolog sampai epilog.
   Semua bagian mengalir sebagai SATU alur tanpa pembabakan.

   Menambah bagian baru: salin satu blok { ... } dan ubah isinya.
     id       pengenal unik, jangan diganti setelah pembaca mulai membaca
     label    nomor bab, tampil di atas judul (matikan lewat showPassageLabels di config.js)
     title    judul bagian
     scene    gambar latar di assets/images/scenes/
     opening  (opsional) gambar ukiran di halaman pembuka bab. Bila tidak diisi, dipakai
              gambar bernama sama di assets/images/openings/, atau scene bila tidak ada
     mood     warna suasana: cave court abbey dawn dread snow grave hearth night
              archive field town chapel ash gold garden ritual
     ambient  suara latar, boleh lebih dari satu: cave drip wind fire rain night
     music    musik dari daftar "music" di config.js (theme, box, dread, grief)
     text     isi naskah. *miring*, **tebal**, baris kosong = paragraf baru,
              "* * *" = pemisah adegan
   ============================================================ */
window.NOVEL_PASSAGES = [
{
  id: "prolog", label: "Prolog", title: "Lilin yang Tidak Dinyalakan",
  scene: "assets/images/scenes/s00.webp", mood: "cave", ambient: ["cave", "drip"], music: "box",
  text: `*Tanpa nama. Tidak mau tidur kalau lampunya dimatikan.*

Airnya harus dingin. Itu aturan pertama, dan perempuan itu mematuhinya, meskipun setiap kali kain itu dicelupkan ke dalam ember, garam masuk ke lepuh di telapak tangannya dan ia harus menunggu sebentar sebelum bisa memeras lagi.

Sebelum ada air, ada gaun yang harus ditanggalkan. Itu pekerjaan yang paling lama. Kancingnya berderet dari tengkuk sampai ke pinggang, kecil-kecil, dan ia tidak mau memotong kainnya, jadi tubuh gadis itu ia miringkan dan kancingnya ia buka satu per satu.

Beludrunya merah tua, begitu tua sampai dalam cahaya obor hampir hitam, warna yang dipilih gadis itu sendiri dan yang dibicarakan orang di belakang punggungnya. Orang mati tidak memakai beludru. Orang mati memakai kain putih tanpa jahitan, yang sama untuk raja dan untuk tukang sayur, dan kain itu sudah menunggu di dalam peti.

Gaun itu ia lipat dan ia taruh jauh dari ember, supaya tidak kena air. Pada warna segelap itu noda tidak kelihatan. Hanya lengan kanannya yang kaku sampai ke siku, dan bagian itu ia lipat ke dalam. Di sepanjang kelimnya ada tiga baris jahitan, satu di atas yang lain, dari tahun-tahun ketika pemiliknya tidak mau berhenti tumbuh.

Baru sesudah gaun itu tersingkir ia mencelupkan kain basuhnya dan mulai dari kaki. Orang biasanya mulai dari wajah, karena wajah yang dilihat pelayat, tetapi di sini tidak ada pelayat, dan ia belum siap melihat wajah itu lama-lama.

Telapak kaki gadis itu kotor oleh tanah gua. Di tumit kirinya ada bekas luka berbentuk sabit kecil, sudah tua, dari pecahan mangkuk yang terinjak karena ia tidak pernah mau memakai sepatu di dalam rumah. Perempuan itu membersihkan sela-sela jarinya satu per satu. Lalu betis, lalu lutut. Air di ember berubah keruh, dan ia menggantinya dari tempayan di dekat dinding, dan mulai lagi.

Garam meluruhkan utang. Begitu yang diajarkan kepada setiap perempuan di lembah saat pertama kali membantu memandikan nenek mereka. Orang datang ke dunia berutang, makan sambil berutang, dan air garamlah yang melepaskannya di hari terakhir, supaya tanah tidak perlu menagih dua kali. Ia tidak tahu berapa banyak garam yang dibutuhkan malam ini. Ia memakai semuanya.

Gua itu tidak dalam. Obor di dinding menerangi hampir seluruhnya, langit-langit yang rendah dan basah, lantai yang tadi sore masih bergambar garis-garis kapur dan sekarang sudah disiram sampai bersih, peti yang diletakkan di tengah. Peti itu bagus, kayu tua yang diukir bulir gandum di keempat sisinya, dibuat oleh tukang yang mencintai pekerjaannya untuk seseorang yang jauh lebih penting. Peti itu dibawa dengan gerobak dari biara di bawah, malam ini juga, dan roda gerobaknya masih terdengar menuruni lereng ketika ia mulai menuang garam.

Kedua tangan gadis itu ia sisakan sampai akhir.

Tangan kanannya lebih kotor. Darah sudah mengering di garis telapaknya, di buku jarinya, dan paling banyak di bawah kuku. Perempuan itu meraut sebatang kayu kecil sampai runcing, duduk bersila di lantai batu, dan meletakkan tangan itu di pangkuannya. Ia mengorek kuku demi kuku. Kerjanya pelan. Setiap serpih cokelat yang jatuh ke air ia lihat sampai larut, dan setiap kali ia menghitungnya tanpa sengaja.

Darah itu bukan milik si gadis. Perempuan itu sudah memeriksa seluruh kulitnya dan tidak menemukan luka selain lebam di pelipis. Ia tahu darah siapa itu. Pemiliknya terbaring di bawah selembar jubah di dekat mulut gua, dan perempuan itu sudah lebih dulu ke sana, sudah berlutut di sana, sudah mengeluarkan bunyi yang tidak akan ia keluarkan lagi. Yang tersisa sekarang hanya pekerjaan. Pekerjaan bisa diselesaikan.

“Kuku sepanjang ini,” gumamnya. “Sudah kubilang dipotong.”

Kelingkingnya yang terakhir. Ketika kelingking itu bersih, ia tidak langsung melepaskannya.

Sesudah air, minyak. Botolnya kecil dan sumbatnya keras, dan dengan telapak melepuh ia harus membukanya dengan gigi. Damar rawa, cengkih, akar pahit. Baunya memenuhi gua seketika, bau semua rumah duka yang pernah ia masuki sepanjang hidupnya, dan bawah lidahnya langsung berliur.

Ia menuangkannya ke cekungan leher gadis itu dan meratakannya ke bahu, ke lengan, ke punggung tangan. Kulit itu licin dan pucat dalam cahaya obor. Masih sedikit hangat. Obornya dekat, pikirnya. Ia tidak memikirkannya lebih jauh dari itu, dan dengan cara yang sama ia tidak melihat ke dada gadis itu, dan memalingkan wajahnya setiap kali menunduk terlalu rendah ke mulutnya.

Dari mulut gua terdengar orang menggeser kaki.

“Masih lama?”

Suara laki-laki. Ia mengenal suara itu dalam semua bentuknya, serak di pagi hari, menggelegar di hadapan orang banyak, parau karena tertawa. Yang barusan tidak termasuk di antaranya.

“Lama,” jawabnya.

* * *

Rambutnya kusut parah.

Perempuan itu sudah menduganya, tetapi tetap saja berdecak saat sisirnya berhenti di tengkuk. Ia memindahkan kepala gadis itu ke pangkuannya, menyibakkan rambut hitam itu ke satu sisi, dan mulai mengurai dari ujung.

“Lihat ini. Lihat. Berapa hari kamu tidak menyisir?” Sisirnya tersangkut lagi. “Kalau ditarik sakit, kamu teriak. Kalau dibiarkan, begini jadinya. Terus nanti siapa yang disalahkan? Diam. Jangan gerak-gerak.”

Gadis itu tidak bergerak.

“Bagus,” katanya. Suaranya hampir seperti biasa.

Ada abu di rambut itu, butir-butir kapur, dan sepotong jerami yang entah dari mana. Ia membuang semuanya ke lantai. Pada simpul yang paling keras ia berhenti menyisir dan memakai jari, sabar, helai demi helai, sebagaimana dulu ia mengurai benang layang-layang yang direbut dua anak.

Di belakangnya angin turun dari lereng dan membuat obor merunduk. Musim gugur tinggal beberapa hari. Di biara, para imam pasti sudah tidur, atau sedang berpura-pura tidur, sesudah upacara yang tidak pernah selesai dibacakan. Besok mereka akan diberi tahu sesuatu. Kedua laki-laki di mulut gua itu sudah membicarakannya tadi, dengan suara rendah, tentang apa yang akan dikatakan, siapa yang akan mengatakannya, dan berapa lama lonceng akan dibunyikan.

Mereka bertanya apakah ia setuju. Ia tidak ingat menjawab apa. Yang ia ingat, sepanjang mereka bicara, ia memikirkan apakah masih ada sisir di biara, karena sisirnya sendiri tertinggal di rumah.

Ia mulai mengepang.

Tangannya ingat lebih baik daripada kepalanya. Tiga bagian, kiri ke atas, kanan ke atas, tarik, rapikan. Lepuhnya pecah di helaian ketujuh, dan sesudah itu rambut hitam itu sedikit basah di bawah jarinya. Ia mengelapnya dengan lengan baju. Ia ingin kepangannya rapi. Untuk hal lain malam ini ia sudah tidak punya pendapat, tetapi kepangan yang miring akan mengganggunya terus.

“Kamu itu susah diam,” katanya, pelan-pelan, sambil mengikat ujungnya dengan pita dari kerah bajunya sendiri. “Dari kecil. Disuruh tidur, minta minum. Sudah minum, minta lampu. Sudah dikasih lampu, tanya siapa yang jaga lampunya.” Ia menarik simpul pita itu sampai kencang. “Sudah. Cantik.”

Lalu abu di dahi, segaris, dengan ibu jari. Lalu madu di bibir.

Madunya tinggal sisa di dasar tempat kecil dari tanduk. Ia mengusapkannya dengan ujung kelingking, tipis, dari sudut ke sudut, supaya kata terakhir orang mati terasa manis bagi yang mendengarnya di bawah sana. Bibir itu kering dan pecah di satu tempat. Sewaktu jarinya lewat, ia cepat-cepat menariknya lagi, terlalu cepat, dan melirik ke mulut gua. Kedua laki-laki itu sedang memunggungi obor.

“Benda itu sudah siap?” tanya yang pertama.

Perempuan itu menutup tempat madu. Ia memasangkan tutupnya sampai benar-benar pas.

“Jangan menyebutnya begitu di depanku.”

“Lalu dengan apa?” Laki-laki itu terdengar sungguh-sungguh bertanya. Ia maju dua langkah ke dalam cahaya. Mantelnya dikancing pada lubang yang salah, dan tangan kanannya, sama seperti tangan perempuan itu, dibalut kain. Matanya sembap. Ia melihat gadis di lantai dengan dahi berkerut, seperti orang yang masuk ke sebuah kamar untuk mengambil sesuatu lalu lupa apa. “Urus saja seperti jenazah. Itu yang kita sepakati. Mandi, rempah, doa, semuanya. Tanah harus tahu bahwa ini sudah mati.”

“Aku sedang mengurusnya.”

“Kamu menyisirinya setengah jam.”

“Rambutnya kusut,” kata perempuan itu.

Laki-laki itu membuka mulut, menutupnya lagi, dan mundur ke tempatnya semula. Bahunya naik turun beberapa kali. Ia mengusap pipinya dan memandangi telapak balutannya yang basah tanpa tampak mengerti.

Yang satu lagi belum bicara sejak tadi. Ia lebih muda, dan memakai jubah imam yang ujungnya penuh lumpur. Tangannya pun dibalut. Buku doa ada di tangan itu, terbuka, tetapi cahaya terlalu jauh untuk membaca, dan ia memang tidak melihat ke halamannya.

“Kita masih bisa mencari cara lain,” katanya. “Biar aku yang—”

“Kamu punya cara lain?”

Angin mengisi gua itu sebentar.

“Tidak,” kata imam itu.

“Kalau begitu bacakan.”

Imam itu membacakannya. Suaranya bagus, suara yang kelak akan membuat orang berhenti menangis di pemakaman anak-anak mereka, tetapi malam itu ada kerikil di dalamnya. *Yang datang meminjam kini pulang. Yang makan dari tangan kini mengembalikan tangan.* Perempuan itu duduk tegak dengan kepala si gadis masih di pangkuannya dan mendengarkan setiap baris. Ia sudah pernah mendengar doa itu untuk ibunya, untuk dua anak yang lahir terlalu cepat, untuk pelayan-pelayan tua. Ia belum pernah menyadari betapa pendeknya. *Terimalah ia yang kami sebut—*

Imam itu berhenti.

Di sinilah nama harus dipanggil. Tiga kali, keras-keras, supaya tanah tahu siapa yang datang dan tidak salah menyambutnya. Perempuan itu menarik napas.

“Jangan,” kata laki-laki yang pertama.

“Cuma di sini. Cuma kita.”

“Sudah tidak ada namanya.” Laki-laki itu mengucapkannya dengan datar. “Kamu ikut memegang tulangnya. Kamu tahu. Kalau sekarang kamu panggil, untuk apa kita membakarnya?”

Telapak tangan perempuan itu berdenyut. Ia menunduk melihat dahi yang bergaris abu dan pita yang rapi itu.

“Lanjutkan,” kata laki-laki itu kepada si imam. “Lewati saja bagiannya.”

Imam itu tidak melewatinya. Ia menghitung panjangnya satu nama dalam hati, dan diam selama itu. Air menetes di belakang peti. Lalu ia diam lagi. Lalu sekali lagi.

Pada setiap hening, bibir perempuan itu bergerak.

* * *

“Tinggal gandumnya,” katanya. “Kalian berdua, balik badan.”

“Kenapa?”

“Karena aku harus membuka mulutnya. Dan aku tidak mau ditonton.”

Mereka berbalik. Yang lebih tua lebih cepat.

Di dalam kantong kain kecil di pinggangnya ada sebutir gandum, dipilih dari karung terbaik biara, gemuk dan utuh. Ia menjepitnya di antara telunjuk dan ibu jari. Begitu ringannya sampai ia harus melihat untuk memastikan butir itu masih ada di sana. Inilah bayaran terakhir. Orang yang dikubur dengan gandum di bawah lidahnya sudah lunas, dan tanah akan membukakan pintu untuknya. Orang yang dikubur tanpa itu tidak diterima di mana pun.

Ia menekan dagu gadis itu dengan lembut. Bibir yang bermadu itu terbuka. Ia menunduk, tangannya menutupi wajah si gadis dari arah mulut gua. Jarinya masuk sampai ke gigi dan diam di sana selama yang diperlukan orang untuk menaruh sesuatu.

Ketika tangannya keluar lagi, ia mengepalkannya.

“Sudah,” katanya.

Butir itu tertanam di daging telapaknya yang melepuh. Sakit sekali. Ia mengepal lebih kuat, dan wajahnya tidak menunjukkan apa-apa.

Kain pemakaman sudah dibentangkan di dalam peti. Kedua laki-laki itu membantunya mengangkat; mereka tidak bisa menghindari yang satu ini. Si imam mengambil kaki. Yang lebih tua mengambil bahu dengan wajah berpaling dan lengan yang dijulurkan sejauh mungkin, dan sewaktu kepala gadis itu terkulai ke dadanya, ia terhuyung. Mereka menurunkannya. Perempuan itu melipat kain putih itu dari kiri, lalu dari kanan, merapikannya di bawah ketiak, menghaluskan setiap kerutnya.

Bahu kiri gadis itu menempel pada ukiran di dinding peti. Perempuan itu mencoba menggesernya supaya bulir-bulir kayu itu tidak menekan kulitnya. Tidak ada tempat untuk digeser. Ia menyelipkan lipatan kain di antaranya dan tahu bahwa kain itu terlalu tipis.

Lalu ia menaruh tangan kanan gadis itu di atas dada, dan yang kiri di atasnya. Kuku-kukunya bersih.

Tinggal ujung kain yang di atas, yang harus ditarik menutupi wajah. Adat menaruhnya paling akhir supaya orang punya waktu untuk melihat.

Ia melihat. Ia merapikan ujung kain itu di bawah dagu si gadis dan membiarkannya di sana.

“Wajahnya,” kata imam itu pelan.

“Aku tahu di mana wajahnya.”

Tidak ada yang membantah. Barangkali mereka semua sudah terlalu lelah. Yang lebih tua sudah kembali ke mulut gua, ke sisi jubah yang terbentang di tanah itu, dan berdiri dengan punggung yang untuk pertama kalinya tampak seperti punggung orang tua.

Gaun itu masih di dekat ember. Si imam yang mengambilnya. Ia memegangnya dengan dua tangan, seperti orang memegang sesuatu yang bisa bangun, dan bertanya dengan matanya.

“Bakar,” kata yang lebih tua tanpa menoleh. “Semuanya. Tidak boleh ada yang tersisa.”

Perempuan itu mendengar api di luar menerima kain itu, lambat, sebab beludru tidak gampang terbakar. Ia menunggu sampai bunyinya habis.

Yang terakhir adalah lilin. Lilin lebah, setinggi sejengkal, putih dan lurus. Ia menaruhnya di dalam peti, di sebelah bahu si gadis, dan mengganjalnya dengan lipatan kain supaya tidak menggelinding. Di seluruh Nythoria lilin untuk orang mati ditaruh begitu, dengan sumbu yang masih putih, karena api hanya untuk yang hidup. Orang mati tidak membutuhkannya. Orang mati tidak takut pada apa pun.

Batu apinya ada di saku. Ia tidak ingat sudah mengeluarkannya. Tahu-tahu batu itu sudah di tangannya, bajanya di tangan yang lain, dan sumbu putih itu hanya sejengkal jauhnya. Satu goresan saja.

Ia membayangkan bunyinya. Ia membayangkan kedua laki-laki itu berbalik karena bunyi itu, dan apa yang akan mereka pahami begitu melihat nyalanya, dan pedang yang tadi sudah sekali tercabut dan yang sudah ia hadang dengan tubuhnya sendiri. Kesepakatan mereka tipis. Kesepakatan itu hanya bertahan karena semua orang di gua ini setuju untuk menyebut ini sebuah pemakaman.

Tangannya gemetar, lalu tidak lagi.

Ia memasukkan batu api itu kembali ke saku.

“Kamu yakin?” kata si imam. Ia sudah menangis sekarang, tanpa suara, dan tidak berusaha menyembunyikannya. “Kalau sudah tertutup, aku tidak akan bisa—”

“Yang sudah kita bicarakan tadi,” kata perempuan itu. “Yang masih harus dijaga. Jaga baik-baik.”

“Aku janji.”

“Jangan cuma janji. Lihat sendiri. Setiap hari.”

Perempuan itu duduk di tepi peti dan melepas sepatunya. Lantai itu dingin sekali di telapak kakinya. Ia menjajarkan sepatunya dengan ujung menghadap ke mulut gua, tumit rapat, seperti yang selalu ia lakukan di depan pintu kamar orang yang sedang tidur, supaya langkahnya tidak membangunkan siapa-siapa. Lalu ia mengangkat roknya dan masuk.

Peti itu dibuat untuk satu orang. Ia harus berbaring miring, dengan punggung menempel di papan dan satu lengan melingkari kain putih itu, dan ukiran gandum di sisi dalam menekan tulang belikatnya. Bau cengkih di sini begitu tebal sampai matanya perih. Ia mengulurkan tangan ke atas dan menemukan tepi tutupnya.

Laki-laki yang lebih tua masih berdiri membelakangi mereka. Perempuan itu berharap ia menoleh, dan menunggu selama tiga tarikan napas. Laki-laki itu tidak menoleh.

Ia menarik tutup itu. Berat; kayu bergeser di atas kayu dengan bunyi panjang yang rendah, dan cahaya obor menyempit dari selebar pintu menjadi selebar tangan, menjadi selebar jari, menjadi segaris benang di atas pipi yang bergaris abu. Lalu benang itu pun hilang. Ia menekankan kedua telapak tangannya yang melepuh ke sisi dalam kayu itu.

Mula-mula tidak terjadi apa-apa. Kemudian kayu itu menghangat, dan terus menghangat. Ia tidak menarik tangannya, juga ketika ia mencium bau kulitnya sendiri. Sesuatu di sana menerimanya. Dari ujung kepala sampai ke ujung kaki, berkeliling, terdengar bunyi kecil yang rapat, seperti jahitan ditarik kencang satu demi satu. Lalu bunyi itu sampai kembali ke tempatnya bermula, dan berhenti.

Ia meraba tepi tutup itu, tempat jarinya tadi masih bisa masuk. Tidak ada tepinya lagi. Tutup dan dinding peti sudah menjadi satu kayu.

Gelap.

Ia mendengar jantungnya sendiri. Ia mendengar, jauh sekali, seseorang di luar mulai membaca doa itu lagi dari awal.

Dan di dekat lehernya, hangat, berbau madu, sesuatu yang sejak tadi ia pura-pura tidak tahu. Napas. Pendek, teratur, sedikit tersumbat di hidung kanan, persis seperti dulu setiap kali anak itu habis menangis lalu ketiduran.

Perempuan itu memejamkan mata, walaupun tidak ada bedanya. Ia mencari tangan yang terlipat itu dalam gelap dan menggenggamnya. Butir gandum itu terjepit di antara telapak mereka.

“Aku di sini,” bisiknya. “Tidak ada lampunya. Maaf. Kita hitung saja, ya? Kita hitung sampai kamu bangun.”

Napas itu tersendat, lalu berlanjut. Jarak ke napas yang berikutnya sedikit lebih panjang daripada yang tadi.

“Satu,” katanya. “Dua.”

* * *

Hampir dua puluh tahun kemudian, di awal musim semi, seorang ratu juga sedang berhitung. Hitungannya lebih pendek. Ia mulai dari enam.`
},
{
  id: "b01", label: "Bab 1", title: "Ratu yang Akan Dipanen",
  scene: "assets/images/scenes/s01.webp", mood: "court", ambient: ["wind"], music: "theme",
  text: `*Harl Brint, penggiling. Bernyanyi sumbang, dan tahu itu.*

Mereka datang sejak sebelum terang, dan ketika matahari akhirnya naik di atas tembok Aurelyth, antrean itu sudah melewati gerbang istana, menuruni bukit, dan berbelok di depan Lumbung Agung, tempat para penjaga menghitungnya karena tidak ada lagi yang bisa mereka hitung di dalam.

Isaura Velmere duduk di bangku kayu di tengah halaman. Kursi yang disediakan untuknya lebih bagus, tetapi terlalu tinggi, dan orang harus berjinjit untuk mencium tangannya. Pada orang kelima ia menyuruh kursi itu dibawa masuk. Tukang kebun istana mengambilkan bangku dari gudang peralatan, mengelapnya dengan topinya sendiri, dan minta maaf karena salah satu kakinya pendek.

“Berkat untuk Yang Mulia,” kata seorang laki-laki tua. Bibirnya kering seperti kulit kayu di punggung tangannya.

“Berkat untukmu juga. Dari mana?”

“Hulu Wend, Yang Mulia. Tiga hari jalan.”

“Sudah makan?”

Laki-laki itu tidak menjawab, dan wajahnya menjadi malu. Isaura menoleh kepada pelayan di sebelahnya. Pelayan itu mengangguk; ada sup jelai di dapur belakang, sebagian besar air, dan siapa pun yang sudah selesai mengantre dibawa ke sana lewat pintu samping supaya yang di belakang tidak melihat dan berebut. Isaura sendiri yang mengaturnya semalam. Panci itu akan habis sebelum siang. Sesudah itu ia belum tahu.

Enam hari lagi. Ia sudah berhenti menghitungnya dalam jam.

Di atas gerbang, panji Velmere tergantung lemas karena tidak ada angin. Kainnya sudah pudar, warna kuning gelapnya tinggal seperti teh basi, dan dua tahun lalu ada yang mengusulkan panji baru. Isaura menolak karena harganya sama dengan empat karung jelai. Sekarang ia melihat seorang anak laki-laki menunjuk panji itu dan bertanya kepada bapaknya gambar apa di tengahnya. Bapaknya harus berpikir sebelum menjawab gandum.

Antrean maju. Seorang gadis yang seluruh giginya hitam karena roti kulit kayu. Dua bersaudara yang membawa sekam dalam topi, untuk ditaburkan di jalan nanti, dan bertanya apakah boleh. Seorang prajurit tanpa sebelah kaki.

Mereka mencium tangannya di tempat yang sama, buku jari kedua, dan kulit di sana mulai perih. Tidak seorang pun berkata apa yang sedang mereka lakukan. Mereka menyebutnya berkat. Mereka berkata *semoga ringan* dan *semoga tanah menerima*. Salah satu dari mereka, seorang nenek yang barangkali memang sudah pikun, berkata *semoga kenyang*. Orang-orang di belakangnya mendesis malu sampai Isaura tertawa dan berkata terima kasih, itu doa yang bagus.

Lalu giliran seorang ibu yang tidak mencium tangannya.

Perempuan itu berlutut dan hanya memegangnya. Umurnya mungkin sama dengan Isaura. Selendang gendongannya masih terikat di bahu, kempis.

“Saya minta maaf,” katanya.

“Untuk apa?”

“Karena saya berharap ini berhasil.” Ia bicara kepada tangan itu, bukan kepada wajah Isaura. “Setiap malam saya berdoa supaya berhasil. Terus saya ingat Yang Mulia yang … dan saya tetap berdoa. Saya harus minta maaf sama Yang Mulia sebelum Yang Mulia pergi.”

Halaman itu tidak sepi; ada orang batuk, ada roda pompa berderit, ada ayam yang entah bagaimana masih hidup. Isaura mendengar semuanya dengan sangat jelas. Ada sesuatu yang bergerak naik di dadanya, dan ia menunggu dengan sabar sampai benda itu turun lagi.

“Aku juga berharap begitu,” katanya. “Jadi kita berdoa hal yang sama. Siapa namanya?”

Perempuan itu mendongak.

“Yang digendong,” kata Isaura.

“Ned.” Suara itu nyaris tidak ada. “Ned kecil. Belum setahun. Belum sempat ….”

“Apa yang dia suka?”

Orang selalu diam pada pertanyaan itu. Mereka sudah siap ditanya sakit apa, hari apa, sudah dikubur atau belum. Perempuan itu mengusap hidungnya dengan ujung selendang.

“Sendok,” katanya akhirnya. “Dia suka memukul-mukul sendok. Tidak pernah ada isinya, tapi dia suka bunyinya.”

Buku itu ada di pangkuan Isaura, di bawah lipatan mantel. Sampulnya kulit sapi, sudah lepas di satu sudut. Ia membukanya di atas lutut, mencelupkan pena, dan menulis di bawah nama terakhir kemarin. *Ned kecil. Belum setahun. Memukul-mukul sendok kosong, dan suka bunyinya.* Ibu itu tidak bisa membaca, tetapi ia mengikuti gerak pena itu sampai titik.

“Sekarang dia ada di sana?” tanyanya.

“Sekarang dia ada di sini,” kata Isaura. “Di halaman seratus empat puluh. Kalau ada yang bertanya, kamu bisa bilang begitu.”

Perempuan itu mengangguk berkali-kali. Lalu ia mencium tangan Isaura, di tempat yang sama dengan semua orang.

“Itu dia,” bisik seseorang di dalam antrean kepada anaknya. “Fajar Kelabu.” Isaura tahu orang menyebutnya begitu. Tiga musim dingin berturut-turut ia turun ke halaman ini sebelum matahari, dengan mantel yang sama, membawa panci dan buku. Sebagian orang mengucapkannya dengan sayang. Sebagian lagi mengucapkannya seperti orang memandang ke luar jendela dan melihat bahwa hari ini juga tidak akan cerah.

* * *

“Tidak,” kata Oswin Dray.

“Aku belum selesai bicara.”

“Itu sebabnya hamba katakan sekarang. Supaya hemat waktu. Hamba tahu arah bicaranya, Yang Mulia, dan jawabannya tidak.” Kanselir itu menggeser tiga lembar kertas dari kiri ke kanan, lalu mengembalikannya ke kiri. Ia laki-laki kurus berumur enam puluh satu tahun dengan jenggot yang dipotong segaris dan jari yang selalu bertinta, dan selama empat tahun menjadi ratu, Isaura belum pernah melihat meja kanselirnya berantakan. Hari ini berantakan. “Kita tidak bisa memotong jatah kuda. Kalau jatah kuda dipotong, kereta gandum dari Marrow tidak akan sampai ke lembah.”

“Kereta gandum dari Marrow tidak akan datang kalau Tavrin tidak dibayar.”

“Itu urusan lain.”

“Itu di lembar yang kamu pegang.”

Oswin melihat lembar yang ia pegang. Angka-angka itu tidak membaik sejak pagi. Utang kepada Dewan Saudagar Vessaly, enam ribu karung, jatuh tempo pada musim panas. Persediaan Lumbung Agung, delapan minggu kalau dijatah seperti sekarang, lima kalau kota-kota di barat ikut meminta, dan kota-kota di barat sudah meminta. Tiga kali tanam, tiga kali gagal. Tahun pertama gandumnya menguning sebelum berisi. Tahun kedua tidak berbulir sama sekali. Tahun ketiga orang tidak lagi menanam benihnya, karena benih bisa dimakan.

“Jatah istana dipotong separuh lagi,” kata Isaura. “Yang di sini masih makan siang. Kudanya biarkan.”

“Pelayan-pelayan akan pergi.”

“Yang punya tempat untuk dituju, biar pergi. Yang tidak punya, jangan diusir.” Ia menandai lembar itu. “Berikutnya.”

Mereka sudah bekerja sejak siang. Jendela ruang kerja itu menghadap ke barat, dan cahaya sudah sampai ke rak-rak buku.

Isaura menyelesaikan segalanya menurut urutan yang ia susun pada malam-malam ketika tidak bisa tidur, mulai dari gaji penjaga, sengketa batas sungai, atap rumah sakit, sampai Dust, anjing milik mendiang Berta Lunn di dapur, yang harus dipastikan ada yang mengurusnya. Rasanya seperti hendak bepergian jauh dan memeriksa apakah tungku sudah dimatikan. Di antara dua urusan, sekali, ia menyadari bahwa ia sedang memilih kata-kata yang akan dibaca orang lain tahun depan, dan mengganti *aku ingin* dengan *hendaknya*.

Oswin membantah hampir semuanya. Ia membantah soal atap. Ia membantah soal Dust dengan lima alasan. Pada alasan ketiga suaranya mulai aneh, dan Isaura pura-pura membaca sampai suara itu kembali.

“Penerus,” kata Isaura kemudian.

Oswin meletakkan penanya.

“Wren Velmere,” Isaura membaca dari kertas yang sudah ia tulis sendiri. “Putri Cassian Velmere dan Adela Orsolan. Umur sembilan tahun. Sampai ia genap delapan belas, perwalian dipegang Kanselir Oswin Dray.”

“Hamba sudah tua.”

“Kamu enam puluh satu.”

“Itu tua. Sembilan tahun lagi hamba tujuh puluh. Hamba punya masalah pencernaan.” Ia melepas kacamatanya, menggosok pangkal hidungnya, dan memakainya lagi. “Keluarga Orsolan akan menuntut perwaliannya. Nyonya Adela itu ibunya, dan perempuan itu punya empat puluh kapal. Dewan Lumbung akan bilang seorang anak tidak bisa memerintah di musim lapar. Hamba akan harus berdebat dengan Hesper Lorne *setiap hari*, Yang Mulia. Setiap hari sampai mati.”

“Kamu suka berdebat.”

“Hamba suka berdebat dengan Yang Mulia.”

Di luar jendela, seseorang di halaman sedang menyapu sekam. Isaura menunduk dan meluruskan tepi kertas-kertasnya sampai benar-benar rata.

“Tanda tangan di sini,” katanya.

Oswin menandatangani. Ia meniup tintanya lama sekali.

“Ada satu hal lagi,” katanya, tanpa mengangkat muka. “Upacara akhir musim gugur. Tengkorak penobatan harus dibawa ke Sicklemere, seperti setiap tahun. Itu satu-satunya waktu benda itu keluar dari istana, dan yang membawanya selalu pemegang mahkota sendiri. Selalu.” Ia mengetuk-ngetuk kertas. “Hamba hanya bertanya karena harus ada yang tercatat. Siapa yang akan membawanya tahun ini?”

Isaura melihat ke jendela. Pertanyaan itu sebetulnya mudah. Wren yang akan membawanya, dengan kedua tangan, dan Cassian berjalan di sebelahnya. Yang membuat Isaura tidak langsung menjawab adalah musim gugur itu sendiri. Ia sudah menyelesaikan urusan sampai musim gugur, rapi, berlembar-lembar, dan baru sekarang terlihat olehnya bahwa di sana akan ada daun, angin, dan bau tanah yang dibajak.

“Wren,” katanya. “Pastikan dia pakai sarung tangan. Tangannya gampang dingin.”

“Sarung tangan,” ulang Oswin, dan menuliskannya.

Ia mengumpulkan kertas-kertas itu, mengetukkannya di meja supaya rata, dan tidak beranjak. Isaura menunggu bantahan berikutnya. Selama empat tahun laki-laki ini telah membantah pajaknya, tata bahasanya, dan caranya duduk, dan pada musim dingin pertama Isaura sebagai ratu, ketika Isaura menangis di ruangan ini karena salah menjumlah persediaan satu kota, Oswin menggeser tempat tintanya lebih dekat dan berkata bahwa angka tidak bisa tersinggung, jadi bisa dihitung ulang.

“Yang Mulia adalah murid yang menjengkelkan,” kata Oswin sekarang. Ia berdeham. “Hamba belum pernah punya yang lebih baik. Itu saja. Tidak perlu dicatat.”

Ia membungkuk, lebih rendah daripada yang diwajibkan bagi seorang kanselir, dan keluar sebelum Isaura sempat menjawab. Di ambang pintu ia berhenti untuk meluruskan sebuah bingkai peta yang tidak miring.

* * *

Di lorong Isaura berpapasan dengan dua pelayan muda yang sedang menggosok pegangan tangga. Mereka menghentikan kerja dan menempelkan punggung ke dinding. Yang seorang tahun lalu mengajarinya cara mengupas kulit kayu tanpa melukai ibu jari. Isaura berhenti, tidak tahu kenapa, dan akhirnya berkata bahwa tangganya mengilap sekali. Ketika ia sudah berbelok, ia mendengar salah satu dari mereka mulai menangis, dan yang lain mendesis menyuruhnya diam.

Balai Tengkorak selalu lebih dingin daripada ruang lain. Ayahnya dulu berkata itu karena lantainya diletakkan langsung di atas tanah, tanpa ruang bawah, supaya raja-raja ingat pada siapa mereka berdiri. Ayahnya jarang berkata apa-apa, jadi Isaura ingat hampir semua perkataannya.

Isaura datang sendirian, dengan sebatang lilin, melewati deretan potret. Raja-raja Velmere menatapnya dari dinding dengan mata yang sama, dua belas pasang, kuning gelap seperti damar tua yang tercampur jelaga. Warna itu dipakai di panji, di segel, di benang jubah penobatan. Orang bilang pelukis istana mencampurnya lebih dulu sebelum melukis yang lain. Ia sendiri melihatnya setiap pagi di cermin dan tidak pernah tahu apakah harus bangga.

Di depan potret terakhir ia mengangkat lilinnya, seperti biasa.

Lucan Velmere, putra mahkota. Dilukis pada umur dua puluh satu, setahun sebelum wabah. Pelukisnya berusaha keras membuatnya tampak agung, dan gagal, karena sudut mulut Lucan tertangkap sesaat sebelum tertawa. Isaura berumur lima tahun ketika kakaknya itu mati. Yang tersisa padanya hanya bahu yang tinggi, tempat ia pernah duduk dan bisa menyentuh bingkai pintu, dan seseorang yang selalu datang kalau ia memanggil dari tempat tidur. Suaranya sudah hilang. Beberapa tahun lalu ia sadar suara itu hilang, dan ia tidak tahu kapan tepatnya.

“Enam hari,” katanya kepada potret itu. “Doakan aku tidak mempermalukan diri.”

Lucan tampak hendak tertawa.

Seharusnya ini semua miliknya. Balai ini, sumpahnya, juga batu di utara sana. Untuk Lucan guru-guru didatangkan dari Vessaly; untuk Lucan mahkota ditempa. Isaura kecil diajari menyulam. Baru sesudah pemakaman itu seseorang datang ke kamar anak-anak dan mengukur tinggi mejanya, dan sejak itu mejanya penuh buku hukum.

Tengkorak itu terletak di ujung balai, di atas tiang batu setinggi pinggang.

Tidak ada yang mengerikan padanya. Warnanya sudah seperti kayu apel, dan ubun-ubunnya licin karena empat ratus tahun disentuh orang.

Raja Orrin, raja pertama. Setiap anak di Nythoria hafal ceritanya sebelum bisa mengikat sepatu. Pada zaman ketika lembah ini hanya rawa dan lapar, tanah menolak berbuah, dan Orrin bertanya kepada tanah apa yang dimintanya. Tanah menjawab: *sesuatu yang mahal*. Maka Orrin naik ke batu di kaki gunung, membaringkan dirinya sendiri, dan musim semi berikutnya gandum tumbuh setinggi dada.

Sejak itu, kalau panen gagal tiga tahun berturut-turut, orang yang memakai mahkotanya melakukan hal yang sama. Tahun 131. Tahun 207. Tahun 318. Pengasuhnya dulu selalu menurunkan suara pada bagian *membaringkan dirinya sendiri*, dan Isaura, di balik selimut, selalu berpikir hal yang sama: *dia pasti takut, dan dia tetap naik.*

Isaura belum pernah menceritakan kepada siapa pun bahwa itulah yang membuatnya sanggup. Orang mengiranya hukum. Hukum tidak pernah membuat siapa pun sanggup melakukan apa-apa pada malam yang paling larut.

Ia meletakkan tangannya di ubun-ubun yang licin itu.

Empat tahun lalu tangannya gemetar. Balai ini penuh saat itu, bangsawan sampai ke pintu, dan semua orang memakai pakaian hitam karena ayahnya baru sembilan hari dikubur. Mahkota yang diletakkan Cassian di kepalanya adalah mahkota Lucan. Tidak ada waktu menempa yang baru, dan sejujurnya tidak ada yang memikirkannya.

Benda itu langsung melorot sampai ke alis. Isaura mendorongnya naik. Benda itu melorot lagi. Seseorang di barisan tengah terbatuk dengan cara yang bukan batuk, dan ia, dua puluh satu tahun, dengan logam dingin di atas alisnya, melihat ke barisan depan, ke kursi-kursi yang disediakan untuk keluarga.

Ada tujuh. Cassian akan duduk di salah satunya. Di kursi lain duduk Wren, lima tahun, kakinya tidak sampai ke lantai, sedang menghitung sesuatu di dalam sakunya. Lima yang lain kosong, dan seseorang yang bermaksud baik telah meletakkan bantal di atasnya.

Isaura menunduk supaya tidak perlu melihat bantal-bantal itu. Di bawah jarinya, di sisi kiri tengkorak, ada noda. Gelap, sebesar daun, merambat masuk ke retakan halus di tulang pelipis. Para imam sudah minta maaf tentang noda itu sebelumnya. Sudah dicoba dengan garam, dengan cuka, dengan pasir. Entah dari mana datangnya, entah kapan; benda setua itu tentu punya noda.

Tangannya gemetar begitu keras sampai kukunya berbunyi di atas tulang. Lalu, tanpa memutuskannya, ia bersenandung. Pelan sekali, di dalam hidung, cuma empat-lima nada yang naik lalu turun lagi. Ia tidak tahu itu lagu apa. Ia tidak ingat pernah mempelajarinya. Tetapi tangannya berhenti, dan ketika ia mengangkat dagu, menahan mahkota itu dengan sudut kepalanya, suaranya sampai ke pintu.

“Segala yang bernapas di Nythoria adalah milikku,” ia mengucapkannya lagi sekarang, sendirian, kepada balai yang kosong, “dan aku milik tanah.”

Dulu seisi balai berlutut pada paruh pertama. Bunyi ratusan lutut itu yang paling ia ingat, dan betapa berat rasanya kata *milikku*, yang berisi semua orang ini, setiap napas mereka, sampai ia nyaris tidak mendengar sisanya.

Malam ini paruh yang kedua yang tinggal di mulutnya. Kata itu pendek dan polos. *Milik.* Seperti orang berkata cangkir ini milik dapur.

Ia mengangkat tangannya dari tengkorak itu. Telapaknya dingin, dan ia menggosokkannya ke rok, lalu merasa tidak sopan, dan berhenti.

* * *

“Ada kuda,” kata Joss Arden.

Ia sedang duduk di anak tangga paling bawah menuju kamar Isaura, dengan pedang di lutut, mengunyah sesuatu yang ia sebut roti. Ia seharusnya berdiri. Pengawal ratu berdiri sejak zaman Orrin. Joss, yang lahir di Gang Ragi di belakang toko roti ibunya dan masuk ke jajaran pengawal karena suatu hari menarik seorang putri berumur dua belas tahun dari selokan tanpa tahu siapa dia, punya pendapat sendiri tentang zaman Orrin.

“Di kandang memang ada kuda,” kata Isaura. “Kabarnya itu gunanya kandang.”

“Yang ini cokelat. Kakinya bagus. Namanya Buttercup.”

“Itu nama bunga.”

“Dia tidak keberatan. Dia akan ada di gerbang timur nanti malam, kira-kira waktu penjaga ganti giliran, karena penjaganya kebetulan berutang tujuh takar padaku dan takar sekarang tidak bisa dipakai membeli kancing.” Joss menggigit rotinya lagi. Kulit kayu; bunyinya seperti orang menginjak ranting. “Dari sana ke Saltmere empat hari. Di Saltmere ada kapal. Di seberang laut ada kota yang katanya menaruh kapur barus di dalam *sup*. Aku cuma cerita. Orang boleh cerita soal sup.”

Isaura duduk di sebelahnya. Anak tangga itu sempit, dan bahu mereka bersentuhan. Dari sini lorong terlihat panjang sekali, dengan pintu besar sayap timur di ujungnya, terkunci sejak ia kecil, palangnya sudah ditumbuhi karat.

“Aku mabuk laut,” katanya.

“Itu halangan yang serius.”

“Dan aku tidak suka kapur barus.”

“Siapa yang suka? Kita bisa membuka warung. Dua orang Wend yang masak tanpa kapur barus. Kita akan kaya.” Ia mengatakannya sambil melihat lurus ke depan. “Aku yang masak. Kamu yang mencatat utang pelanggan. Kamu akan ingat nama semuanya, dan tidak ada yang berani tidak bayar.”

Selama satu tarikan napas Isaura melihat warung itu. Ia melihat papan namanya, jendelanya, kucing di ambangnya. Lalu ia menyimpannya di tempat ia menyimpan hal-hal semacam itu.

“Dan kalau aku pergi,” kata Isaura, dengan nada yang masih sama ringannya, “yang enam hari dari sekarang disuruh naik ke batu itu siapa?”

Joss berhenti mengunyah.

Ia berumur dua puluh delapan, dan punya wajah yang dibuat untuk bercanda, dengan alis yang satu selalu lebih tinggi. Sekarang alisnya rata. Ia melihat roti di tangannya, membaliknya, melihat sisi yang satunya.

“Ibuku bilang kamu terlalu kurus,” katanya. “Dia mau membuatkan yang pakai tepung betulan. Dia masih menyimpan segenggam, entah di mana, tidak mau bilang padaku. Katanya, bawa gadis itu ke sini sebelum ….” Ia menggaruk dagunya. “Pokoknya, dia bilang bawa.”

“Bilang padanya simpan tepungnya. Musim gugur nanti pakai untuk roti pertama. Yang dari gandum baru.”

“Kamu saja yang bilang.”

“Joss.”

“Aku akan bilang,” kata Joss. “Aku akan bilang, aku akan bilang.”

Mereka duduk sebentar lagi. Di suatu tempat di bawah, piring-piring dibereskan. Isaura mengambil separuh roti kulit kayu itu dari tangan Joss, menggigitnya, dan mengunyahnya lama sampai bisa ditelan. Joss menonton dengan wajah tersinggung, sebagaimana mestinya.

“Nama kudanya benar-benar Buttercup?” tanya Isaura.

“Tidak ada orang yang mengarang nama begitu.”

Di kamarnya, Isaura membuka jendela supaya bisa mendengar kota. Biasanya malam-malam begini ada pemabuk yang bernyanyi di Gang Ragi. Sudah setahun tidak ada lagi yang punya sesuatu untuk diminum, dan yang terdengar cuma sungai dan seorang penjaga di tembok yang meneriakkan jam. Dust, dengan telinganya yang sobek, entah kenapa memutuskan bahwa malam ini ia akan tidur di depan pintu ratu.

Lalu Isaura membuka Buku Nama dan menyalin nama-nama hari ini dengan tulisan yang lebih rapi, sembilan belas orang, masing-masing dengan satu hal yang mereka suka. Yang kesebelas seorang penambal jaring. *Suka hujan*, tulisnya. Penanya tertekan terlalu dalam, dan kata itu tembus ke halaman sebaliknya. Ia meniupnya sampai kering. Halaman sebaliknya akan harus menerima kata itu juga, siapa pun nanti yang ditulis di sana.

Sesudah itu ia membalik buku itu sampai ke halaman paling belakang. Sudah lama ia tahu ia akan melakukan ini. Ia hanya belum tahu harus menulis apa di belakang komanya.

*Isaura Velmere, ratu*, tulisnya, dan berpikir lama. Tinta di ujung penanya hampir kering ketika ia melanjutkan. *Suka duduk di anak tangga.*

Di sisi kiri halaman, tempat tanggal, ia tidak menulis apa-apa.

Keesokan paginya Cassian datang menjemput, membawa selimut tambahan, karena di utara masih dingin.`
},
{
  id: "b02", label: "Bab 2", title: "Paman yang Mengasah Pisau",
  scene: "assets/images/scenes/s02.webp", mood: "abbey", ambient: ["wind"], music: "theme",
  text: `*Tamsin Oake, pemintal. Menyimpan setiap pita yang pernah diberikan orang kepadanya, juga yang jelek.*

“Yang ini?” tanya Wren.

“Ekor rubah.”

“Yang ini?”

“Itu juga ekor rubah. Lihat bulunya.”

“Yang ini?”

Cassian Velmere menerima rumput itu dari tangan putrinya dan mendekatkannya ke jendela kereta. Ia sudah berumur lima puluh empat, dan harus menjauhkan benda-benda kecil dari matanya untuk melihatnya dengan jelas. “Ini lidah domba,” katanya. “Kalau tergores, dikunyah, lalu ditempel. Ingat bentuknya. Tulang daunnya lima, semuanya bertemu di pangkal.”

“Kenapa lima?”

“Karena enam kebanyakan.”

Wren menimbang jawaban itu dan menerimanya. Ia berumur sembilan tahun, dan di antara dua gigi depannya ada celah tempat ia biasa meniup. Sakunya sebelah kiri untuk rumput, sebelah kanan untuk benda lain, yaitu kancing, sebuah anak kunci tanpa gembok, cangkang siput, setengah keping takar yang digigit entah siapa. Sejak meninggalkan Aurelyth pagi tadi ia sudah tiga kali meminta kereta berhenti. Setiap kali Cassian mengizinkannya.

Isaura duduk di seberang mereka dengan selimut di lutut. Ia mengira perjalanan ini akan terasa panjang. Ternyata tidak ada yang lebih cepat daripada kereta yang membawa orang ke tempat yang tidak ingin ia datangi, dan ia mendapati dirinya memperhatikan hal-hal yang tidak penting dengan rakus, jahitan di sarung tangan pamannya, bau kulit jok yang dipanaskan matahari, cara Wren berbicara sambil menarik napas supaya tidak perlu berhenti.

“Aku tidak menyangka dia ikut,” kata Isaura pelan, ketika Wren berlutut di jok dan menjulurkan kepala ke luar jendela.

“Dia ingin mengantarmu.”

Jawaban itu datang sebelum kalimat Isaura benar-benar selesai. Cassian sedang membetulkan lipatan selimut di sebelahnya, yang tidak perlu dibetulkan.

“Adela mengizinkan?”

“Adela di Saltmere.” Ia menarik ujung selimut itu, menghaluskannya. “Wren menangis dua hari. Aku tidak tega. Nanti dia menunggu di biara, bersama para koki. Dia tidak akan melihat apa-apa, Isa.”

Hanya Cassian yang masih memanggilnya begitu, Cassian dan Wren. Nama rumah, nama kecil yang tidak dibawa ke luar pintu. Isaura mengangguk.

Sebenarnya ia lega, dan malu karena lega; ia sudah menyiapkan diri untuk lima hari yang sunyi bersama para imam, dan yang ia dapat adalah lima hari pelajaran tentang rumput. Kalau pamannya membuat kesalahan karena terlalu lembut kepada anaknya, itu kesalahan yang sudah lama ia kenal. Dua puluh tahun lalu laki-laki yang sama, dengan jubah imam yang sama, duduk di pinggir tempat tidurnya dan meyakinkannya bahwa wortel adalah akar naga.

“Paman ingat,” kata Isaura, “waktu Paman mengajariku ini juga? Di jalan yang sama. Aku mencampur semuanya jadi satu dan bilang itu ramuan, dan Paman meminumnya.”

“Aku sakit perut dua hari.”

“Paman bilang ramuannya manjur.”

“Manjur untuk membuat orang sakit perut,” kata Cassian. Mereka berdua tertawa, dan untuk sesaat kereta itu benar-benar hanya kereta, di musim semi, dengan tiga orang dari satu keluarga di dalamnya.

“Kak Isa! Ada bangau!”

“Mana?”

“Sudah lewat. Kakak lambat.”

Kereta itu berguncang melewati jembatan. Di bawahnya Sungai Wend lebar dan cokelat, membawa turun salju Skarne yang mencair, begitu banyak air, melewati ladang-ladang yang tidak mau menerimanya. Joss berkuda di sisi kiri, di atas seekor kuda cokelat dengan kaki yang bagus. Ketika matanya bertemu mata Isaura, ia menepuk leher kuda itu dan menggerakkan mulutnya tanpa suara. *Buttercup.*

“Paman,” kata Isaura. “Kalau sesudah ini Wren susah tidur—”

“Isa.”

“Aku cuma mau bilang, dia suka diberi hitungan. Menghitung apa saja. Kalau dia berhenti di tujuh belas, artinya dia pura-pura tidur.”

Cassian tidak menjawab. Ia memandang ke luar, ke arah bangau yang sudah lewat itu, dan rahangnya bergerak.

“Dia selalu berhenti di tujuh belas,” katanya akhirnya. “Aku tahu.”

* * *

Pada hari ketiga desa-desa mulai kosong.

Mula-mula hanya rumah yang di pinggir. Lalu seluruh dusun, dengan pintu yang diikat dari luar supaya tidak terbanting-banting angin, seakan pemiliknya bermaksud pulang sore ini juga. Tidak ada anjing. Di kebun-kebun, tanah retak membentuk petak-petak yang tepinya melengkung ke atas. Di tempat-tempat yang masih berpenghuni, orang keluar ke tepi jalan dan menaburkan sekam di depan roda, seperti menaburkan bunga. Mereka tidak punya bunga. Sekamnya pun sedikit, dan setelah kereta lewat, Isaura melihat dari jendela belakang bahwa beberapa anak memungutinya kembali.

Wren tidak lagi meminta berhenti. Ia tidur dengan kepala di paha Cassian dan mulut terbuka.

Sekam itu berbunyi halus di bawah roda. Bunyi yang sama terdengar setiap musim gugur waktu Isaura kecil, ketika ayahnya membawa tengkorak itu ke utara dan ia boleh ikut sampai jembatan. Ayahnya duduk di seberangnya dengan kotak kayu di pangkuan dan tidak berkata apa-apa sepanjang jalan. Isaura, yang masih menyangka diam orang dewasa selalu berarti marah, mencoba mengingat kesalahannya.

Raja Halvard memang begitu. Ia tidak pernah memukul dan jarang menegur. Ia menghadiri setiap doa, memakai satu jubah sampai sikunya tembus, makan apa yang dimakan para penjaga. Rakyat menyebutnya saleh, dan barangkali memang benar. Kadang-kadang, di tengah makan malam, ia mengangkat mata dan memandang kursi-kursi di meja itu dengan kerutan di antara alis, satu per satu, seperti menghitung barang yang kembali dari cucian dan merasa kurang satu. Lalu ia menunduk lagi ke supnya.

Dan setiap tahun, sesudah upacara akhir musim gugur, ia tinggal sepuluh hari lebih lama di utara, tanpa iringan, dan pulang dengan wajah sepucat kertas. Berdoa, kata orang.

Suatu kali, saat Isaura sebelas atau dua belas tahun, ia masuk ke kamar ayahnya tanpa mengetuk. Raja sedang menggulung lengan baju untuk mencuci muka. Di bagian dalam lengannya, dari pergelangan sampai siku, ada bekas-bekas luka. Isaura mengira bekas luka selalu berantakan. Yang ini berjajar lurus, sama panjang, sama jaraknya, seperti garis di bingkai pintu. Yang di dekat siku sudah putih. Yang terakhir, dekat pergelangan, lebih lebar daripada yang lain, dan masih merah.

“Tergores rumput,” kata ayahnya, dan menurunkan lengan bajunya.

Isaura mengangguk. Ia tahu itu bohong, dan bahkan pada umur itu ia sudah tahu apa yang harus dilakukan dengan kebohongan orang dewasa. Disimpan, dan tidak dibicarakan.

Setiap musim semi sesudahnya ayahnya lebih kurus. Tabib-tabib memeriksa lidahnya, menekan perutnya, dan bicara tentang darah yang lemah dan udara lembah yang lembap. Mereka memberinya hati sapi, anggur hangat, larangan membaca malam-malam. Pada musim semi terakhir ia tidak bisa lagi mengangkat kotak kayu itu. Isaura duduk di tepi ranjangnya selama tiga hari. Pada hari kedua ayahnya terjaga, melihatnya, dan memegang pergelangan tangannya dengan kekuatan yang mengejutkan. Mulutnya bergerak-gerak mencari sesuatu.

“Sudah kutulis,” katanya. “Semuanya sudah kutulis.”

Isaura mengira ayahnya bicara tentang surat wasiat. Ia berkata iya, Ayah, sudah, semuanya sudah beres.

“Kamu melamun,” kata Cassian.

“Ingat Ayah.”

Tangan pamannya sedang mengusap rambut Wren. Tangan itu berhenti sebentar, lalu berjalan lagi.

“Dia pasti bangga padamu,” kata Cassian.

Kalimat itu yang selalu dikatakan orang. Dari pamannya, Isaura mengharapkan sesuatu yang lain, tetapi ia tidak tahu apa, dan sekam masih berderak di bawah roda, jadi ia tersenyum dan berkata mungkin.

Yang ia harapkan, kalau mau jujur, adalah kalimat yang sangat sederhana. Ia sudah membayangkannya sejak musim dingin, ketika Cassian datang ke ruang kerjanya, menutup pintu, dan berkata dengan wajah abu-abu bahwa ini tahun ketiga. Ia membayangkan seseorang berdiri dan berkata *jangan*. Isaura tidak akan menurutinya. Ia bahkan sudah menyiapkan jawabannya, jawaban yang bagus, tentang tugas. Tetapi ia ingin punya kesempatan untuk mengucapkannya.

Joss menawarkan kuda. Oswin membantah soal anjing. Tidak seorang pun berkata *jangan*.

* * *

Biara Sicklemere berdiri di tempat lembah berakhir. Di belakangnya Skarne naik begitu saja, tanpa bukit, tanpa basa-basi, batu kelabu dan salju, dan orang harus mendongak untuk mencari langit. Bangunannya sendiri rendah dan panjang, dan atapnya melengkung seperti bilah sabit yang dibaringkan.

Ordo Sabit sudah di sini sebelum ada jalan. Merekalah yang menyimpan hukum itu, merawatnya, menyalinnya setiap sepuluh tahun dengan tinta baru, dan tiga kali dalam empat ratus tahun membacakannya keras-keras. Selebihnya mereka menanam bawang.

Dari gerbangnya tampak jalan setapak yang mendaki ke sebuah tonjolan batu datar di lereng. Tidak ada yang menunjuknya. Mereka semua, bahkan para pemanggul koper, berjalan dengan wajah sedikit miring ke arah lain.

Para imam berlutut di halaman. Di gerbang duduk seorang bruder tua dengan buku tamu di pangkuan, sebab di biara semua yang masuk dicatat, juga ratu, juga kuda.

Ketika tiba giliran Wren, bruder itu menanyakan nama lengkapnya, umurnya, dan nama ayahnya, meskipun ayahnya berdiri di situ. Wren menjawab semuanya dengan bangga. Belum pernah ada yang mencatatnya di buku setebal itu. Bruder itu menulis lambat sekali. Setelah selesai ia tidak meniup tintanya dan tidak mengangkat kepala, hanya berkata bahwa di dapur ada madu, kalau Putri suka madu.

“Suka,” kata Wren.

Kamar yang diberikan kepada Isaura bersih, dengan jendela yang menghadap ke lembah, bukan ke lereng. Orang yang memilihkannya tentu sudah memikirkannya baik-baik.

Dan ketika malam turun, Isaura menemukan pamannya di dapur.

Cassian telah menggulung lengan jubah Pemegang Sabit yang disulam benang *amber* itu, warna kuning gelap yang hanya boleh dipakai keluarganya, dan mengusir para koki. Wajahnya berkeringat. Di atas api ada panci kecil, dan dari dalamnya keluar bau yang membuat Isaura berhenti di ambang pintu dengan tangan di bingkai. Daun bawang, lada, tulang sapi yang direbus sampai menyerah, dan sedikit sekali cuka di akhir.

“Dari mana dapat tulangnya?” tanyanya.

“Jangan tanya.”

“Paman *mencurinya*?”

“Aku pemimpin ordo ini. Aku memindahkannya.” Ia mencicipi dari sendok kayu dan mengerutkan kening. “Kurang asin. Garamnya di sebelahmu.”

Mereka makan bertiga di meja dapur yang penuh goresan pisau. Joss makan sambil berdiri di pintu, karena ada imam yang melihat. Wren memisahkan daun bawangnya dan menyusunnya di tepi mangkuk menurut ukuran. Sup itu persis seperti dulu, seperti malam-malam ketika Isaura demam, atau gagal menghafal pasal-pasal Dewan, atau bangun menangis karena mimpi yang tidak bisa ia ceritakan. Pamannya selalu datang membawa mangkuk. Ia tidak pernah bertanya apa mimpinya.

Isaura mengulurkan mangkuk untuk minta tambah, dan Cassian mengambilnya dengan kedua tangan. Cahaya tungku jatuh ke telapaknya yang terbuka. Bekas luka bakar itu melintang dari pangkal jari sampai pergelangan, tua, mengilap, dengan tepi yang lurus, seolah ia pernah menggenggam sepotong besi panas dan tidak melepaskannya. Waktu kecil Isaura pernah bertanya. *Paman ceroboh*, jawab Cassian saat itu. Pamannya adalah orang paling hati-hati yang ia kenal.

“Yang Mulia.”

Yang memanggil seorang imam muda, berdiri di pintu yang menuju ke halaman. Umurnya tidak mungkin jauh dari umur Isaura. Jubahnya dikancing dengan tergesa. Telinganya besar, ujung jarinya hitam oleh tinta, dan ia memandang ke sebuah titik di dekat bahu Isaura. Jelas ia sudah berlatih mengucapkan ini di depan dinding.

“Anselm Vey, Yang Mulia. Saya bekerja di arsip. Saya ingin … kalau Yang Mulia berkenan. Sebentar saja. Berdua. Ada tanggal-tanggal yang menurut saya—”

“Anselm,” kata Cassian.

Suaranya sama sekali tidak keras. Ia bahkan masih memegang sendok sayur.

“Bapa Pemegang Sabit, saya hanya—”

“Lonceng malam belum dibunyikan.”

“Itu giliran Bruder Osk.”

“Bruder Osk sakit perut. Tolong gantikan dia.”

Imam muda itu berdiri di sana satu tarikan napas lebih lama daripada yang pantas. Akhirnya ia menatap Isaura tepat di mata, dan Isaura melihat bahwa imam itu ketakutan, dan bahwa ada sesuatu yang lebih besar daripada rasa takut itu yang membawanya sampai ke pintu ini. Lalu ia membungkuk dan pergi. Beberapa saat kemudian lonceng berbunyi, sedikit terlalu cepat. Joss, di ambang pintu, mengikuti punggung imam itu dengan matanya sampai hilang di balik sumur.

“Tanggal apa?” tanya Isaura.

“Dia mengumpulkan tanggal gerhana. Anak itu cerdas, tapi kurang tidur.” Cassian meletakkan mangkuk yang sudah penuh di depannya. “Habiskan, Isa. Selagi panas.”

Dan karena supnya memang panas, karena pamannya memasaknya sendiri, dan karena besok adalah besok, Isaura menghabiskannya.

* * *

Tentu saja Isaura tidak bisa tidur.

Joss berjaga di ujung lorong. Tadi mereka sudah saling mengucapkan selamat malam. Joss bertanya apakah Isaura perlu apa-apa, Isaura menjawab segelas air, Joss membawakannya, dan tidak ada yang bisa ditambahkan pada percakapan itu. Lalu lampu-lampu biara padam satu demi satu.

Isaura sudah mencoba berbaring telentang, lalu miring, lalu telentang lagi, dan setiap kali tubuhnya sendiri terasa seperti sesuatu yang dipinjam dan harus dikembalikan dalam keadaan baik. Ia menekan tulang rusuknya. Ia bernapas dan memperhatikan bagaimana hal itu terjadi tanpa disuruh. Dari dapur di bawah, atau dari ruangan di dekat situ, terdengar bunyi yang teratur, gesekan panjang, jeda, gesekan panjang. Butuh waktu sebentar baginya untuk mengenalinya. Batu asah.

Sudah tentu harus tajam. Itu bentuk kebaikan juga.

Ia duduk, membungkus bahunya dengan selimut tambahan dari pamannya, dan memeluk lutut. Di jendela, lembah gelap sampai ke ujung dunia, dengan tiga-empat titik cahaya. Ia menghitungnya. Titik-titik itu tidak bertambah. Dan ketika itu pun tidak lagi menolong, lagu itu datang, seperti biasanya, dari tempat yang lebih tua daripada pikirannya, dan ia membiarkannya. Kali ini ada kata-katanya. Hanya sepotong.

*Tidurlah, gandum kecil, malam belum tua,*

*angin menghitung bulirmu, satu, dua.*

Gesekan itu berhenti.

Dulu ia pernah bertanya siapa yang menyanyikannya. Pengasuhmu, kata mereka. Pengasuhnya yang mana? Yang sudah pulang ke desanya. Ia masih ingat sedikit sekali, hanya pangkuan, rambut panjang yang jatuh ke wajahnya dan menggelitik, cahaya yang kuning. Itu ingatannya yang paling lama, yang paling hangat, dan ia tidak punya wajah untuk dipasangkan di sana. Sudah lama ia tidak keberatan. Ada orang yang pernah bernyanyi untuknya sampai ia tidur. Tidak semua orang punya itu.

*Yang jauh akan pulang, yang lapar akan makan,*

*kakakmu berjaga di ambang jalan.*

Sesuatu yang berat jatuh ke lantai batu di balik pintu.

“Paman?”

Hening. Lalu suara Cassian, agak serak, “Maaf. Batunya licin.”

Isaura turun dari tempat tidur dan membuka pintu. Pamannya duduk di bangku pendek di lorong, rupanya sudah sejak tadi, dengan sebuah lampu minyak di dekat kakinya. Di pangkuannya, di atas kain, terbaring Sabit. Isaura belum pernah melihatnya sedekat itu. Benda itu lebih kecil daripada yang ia bayangkan, tidak lebih panjang daripada lengan bawah, melengkung, dengan gagang tulang yang sudah kekuningan. Batu asah tergeletak di lantai, patah menjadi dua.

“Dari mana,” kata Cassian. Ia berhenti dan membasahi bibirnya. “Dari mana kamu dapat lagu itu?”

“Paman yang bilang itu lagu pengasuhku.”

“Benar. Ya.” Ia mengangguk beberapa kali. “Aku lupa kalau kamu masih ingat.”

Dalam cahaya dari bawah, pamannya tampak jauh lebih tua daripada lima puluh empat. Isaura memandangnya, laki-laki yang membawakan sup, yang mengajarinya nama rumput sebelum mengajari Wren, yang memegang bahunya sepanjang pemakaman ayahnya sehingga ia tidak perlu memutuskan sendiri kapan boleh duduk. Besok tangan itu harus melakukan hal yang paling berat, kepada orang yang dibesarkannya sendiri. Isaura mendadak merasa kasihan kepadanya. Lebih mudah begitu; ada ruang lebih di dalam rasa kasihan.

“Paman,” katanya. “Tidak apa-apa.”

Kata-kata itu menimpa Cassian lebih keras daripada batu tadi. Ia bangkit terlalu cepat dan harus berpegangan pada dinding. Lalu ia maju, memegang kedua sisi kepala Isaura, dan mencium keningnya, lama dan keras. Kedua telapaknya terasa di pelipis Isaura, yang satu halus, yang satu licin oleh bekas luka.

“Maafkan aku,” katanya di rambutnya. “Isa. Maafkan aku.”

“Buat besok tajam saja,” kata Isaura. “Sisanya sudah kumaafkan.”

Ia kembali berbaring. Bunyi gesekan itu tidak terdengar lagi malam itu. Menjelang pagi ia sempat tertidur juga, sebentar, dan baru pada saat hampir terlelap terlintas olehnya bahwa dari celah pintu ia melihat Cassian memeriksa Sabit itu di dekat lampu, memutarnya, dan memandangi bilahnya seperti orang yang menghitung apakah satu akan cukup.`
},
{
  id: "b03", label: "Bab 3", title: "Baskom Kedua",
  scene: "assets/images/scenes/s03.webp", mood: "dawn", ambient: ["wind"], music: "theme",
  text: `*Edda Quill, bidan. Berbicara kepada kuda, dan mengaku kudanya menjawab.*

Yang memandikan Isaura empat orang perempuan dari desa di bawah biara, dan airnya hangat.

Ia tidak menyangka itu. Air garam dingin adalah untuk orang mati; barangkali seseorang telah memutuskan bahwa ia belum termasuk. Perempuan-perempuan itu bekerja tanpa bicara. Yang tertua menggosok punggungnya dengan gerakan memutar seperti menggosok punggung anak, lalu tersadar, dan gerakannya menjadi lurus. Mereka memakaikan gaun putih tanpa jahitan di bahu, hanya diikat, supaya mudah dibuka. Mereka menaruh mahkota di kepalanya, bukan yang emas, melainkan yang dianyam dari gandum tahun-tahun baik, kering dan ringan dan sedikit gatal.

“Terima kasih,” kata Isaura. “Siapa nama kalian?”

Mereka saling pandang. Lalu mereka menyebutkannya, satu per satu, dan ia mengulanginya supaya tidak ada yang tertukar. Buku Nama tidak ada padanya. Subuh tadi ia menitipkannya kepada Wren, di atas selimut anak itu, dengan pesan supaya jangan dibaca sampai umur dua belas. Wren memeluknya dalam tidur.

Jalan ke atas tidak sejauh yang terlihat dari gerbang. Langit di timur sudah berwarna seperti kerang bagian dalam. Orang-orang berdiri di kedua sisi jalan, di belakang tali yang direntangkan para imam, ratusan orang, dan tidak ada yang bersuara. Isaura berjalan pelan.

Supaya tidak sempat takut, ia menghafal mereka. Laki-laki dengan sebelah alis putih. Perempuan yang memakai dua topi. Anak kembar, yang satu tidur berdiri, bersandar pada yang lain. Seorang nenek yang tangannya terus bergerak merajut sesuatu tanpa benang.

Kerikil di jalan setapak itu tajam dan dingin di bawah kakinya yang telanjang, dan ia bersyukur, karena kerikil adalah sesuatu yang bisa dipikirkan.

Seorang anak lelaki kecil, digendong di pundak bapaknya, berseru, “Itu ratunya? Kok tidak pakai sepatu?” dan bapaknya memegang mulut anak itu. Isaura tersenyum kepadanya. Ia menunjuk kakinya sendiri dan mengangkat bahu, dan anak itu, di balik tangan bapaknya, tertawa. Selama sebelas langkah sesudah itu semuanya menjadi mungkin.

Di tikungan terakhir tali itu berakhir, dan kerumunan ditahan di sana, di bawah bibir batu. Hanya imam yang naik terus. Joss Arden naik juga. Tidak ada yang mengundangnya. Dua imam menghadang. Joss berkata sesuatu kepada mereka dengan senyum yang buruk, dan mereka membiarkannya.

Batu Penuai ternyata hanya batu. Panjangnya kira-kira setinggi orang, datar di atas, abu-abu pucat, dengan cekungan di tengah yang terbentuk oleh air hujan, atau oleh yang lain. Tahun 131, 207, 318. Tidak ada yang tertulis di sana. Orang akan mengira ada, sebuah nama, sebuah tanggal, tetapi batu itu telanjang, dan lumut di sisi utaranya tumbuh seperti di batu mana pun.

Di sampingnya, di atas dua palang kayu, sudah menunggu sebuah peti.

Peti itu indah. Bulir-bulir gandum diukir di keempat sisinya, setiap sekamnya terlihat, dan kayunya diminyaki sampai berkilau. Tutupnya disandarkan. Bagian dalamnya kosong dan dialasi kain putih yang disetrika. Isaura melihat bahwa petinya sedikit terlalu panjang. Mereka tentu harus menebak. Seseorang telah meraut, mengampelas, meniup debunya, berbulan-bulan lamanya, dan kalau hukum ini tidak pernah dipanggil, peti itu akan tetap di gudang biara, menunggu ukuran yang lain.

“Kamu tidak perlu berbaring dulu,” kata Cassian. “Kalau mau berdiri sebentar.”

Ia memakai jubah lengkap. Dalam cahaya sepucat itu sulamannya tampak hitam. Sabit di tangan kanannya. Pipinya sudah basah dari tadi, dan ia tidak menyekanya.

Isaura memandang ke lembah. Dari sini Wend terlihat, benang perak yang tipis, menuju ke selatan, ke kota yang tidak tampak. Pagi ini Oswin sedang duduk di mejanya. Nell Arden sedang menyalakan tungku untuk memanggang kulit kayu.

Joss berdiri dekat tebing, di tempat ia disuruh berdiri. Ia tidak lagi tersenyum dengan cara apa pun. Isaura ingin mengatakan sesuatu yang lucu kepadanya, mencarinya, dan untuk pertama kali sejak mereka saling kenal tidak menemukan apa-apa. Ia mengangkat dua jari dari sisi roknya. Joss mengangkat dua jari juga.

“Tidak usah,” kata Isaura kepada Cassian. “Nanti aku malah kedinginan.”

* * *

Isaura naik sendiri. Dalam semua gambar di buku-buku, para penguasa itu diikat, atau dipegangi, dan ia sudah memutuskan lama sekali bahwa tidak seorang pun akan perlu memegangi dirinya. Batu itu begitu dingin sampai punggungnya melengkung. Ia memaksanya turun, ruas demi ruas. Mahkota gandum bergeser dan sebutir menggelinding ke telinganya.

Dari sini hanya ada langit, dan wajah Cassian yang terbalik.

Doanya sudah dimulai. Beberapa imam bersuara rendah, bergantian, dengan kata-kata yang ia kenal. *Yang datang meminjam. Yang makan dari tangan.* Ia mencari sesuatu untuk dipikirkan, dan yang ditemukannya Dust, anjing yang telinganya sobek itu. Oswin berkata tidak. Tetapi Oswin menuliskannya. Apa pun yang ditulis Oswin akan dikerjakan.

“Isaura Velmere,” kata Cassian. Suaranya pecah dan ia mengulanginya, lebih keras, supaya terdengar sampai ke bawah. “Isaura Velmere, yang memiliki segala yang bernapas, dan dimiliki tanah. Kamu datang dengan rela?”

Isaura sudah melatih jawaban ini. Ia melatihnya di depan cermin, di dalam bak mandi, sekali tanpa sengaja di tengah rapat tentang atap. Yang ia takutkan bukan pisaunya. Ia takut suaranya akan mengecil di saat terakhir, dan orang-orang yang sudah berjalan berhari-hari itu akan pulang membawa ingatan tentang seorang ratu yang bersuara seperti anak kecil.

“Dengan rela.”

Orang-orang di bawah mendengarnya. Ia mendengar mereka mendengarnya, satu embusan napas panjang seperti angin di ladang gandum.

Cassian membungkuk. Air matanya menetes ke tulang selangka Isaura, hangat, satu, lalu satu lagi. Dengan tangan kirinya ia membuka ikatan di bahu gaun itu sejauh dua jari. Isaura memejamkan mata. Lalu ia membukanya lagi, karena ia sudah berjanji kepada dirinya sendiri untuk melihat, dan karena sesudah ini tidak akan ada lagi yang bisa dilihat.

Pisau itu menyentuh pangkal lehernya. Dingin, lalu tidak dingin. Ia merasakan kulitnya terbuka sepanjang seruas jari, begitu tajam sehingga tidak sakit, hanya aneh. *Bagus, Paman*, pikirnya. *Sudah cukup tajam.* Jantungnya memukul-mukul tulang dadanya dari dalam.

*Dia pasti takut, dan dia tetap naik.*

Sabit itu mulai bergerak. Isaura memalingkan wajahnya, sedikit saja, sekadar supaya bilah itu punya tempat.

Dan ia melihat baskomnya.

Yang satu ia sudah tahu. Baskom perak, dipegang seorang imam di sebelah kiri batu, untuk menampung. Itu ada di gambar-gambar juga. Yang ia lihat sekarang adalah yang satunya, di belakang deretan jubah, di atas bangku rendah. Perak juga, bentuknya sama, dengan tepi bulir gandum yang sama. Di sebelahnya terlipat selembar kain putih.

Baskom itu lebih kecil.

Orang yang membuatnya menakar dengan teliti. Untuk orang dewasa sekian. Untuk yang ini, sekian. Isaura melihatnya, dan mengerti ukurannya, dan belum mengerti artinya.

* * *

Mula-mula Isaura hanya merasa heran, sebagaimana orang heran melihat meja makan ditata untuk satu orang lebih banyak. Lalu salah seorang imam menggeser kakinya, dan di antara dua jubah kelihatan Wren.

Anak itu berdiri di dekat bangku dengan Buku Nama didekap di dada. Rambutnya sudah disisir. Seseorang telah memandikannya; ujung rambutnya masih basah. Ia memakai gaun putih tanpa jahitan di bahu, hanya diikat, dan ujungnya terlalu panjang sehingga ia harus menginjaknya. Ia melihat Isaura melihatnya, dan wajahnya menjadi cerah karena akhirnya ada orang yang bisa ditanyai.

“Kak,” bisiknya, cukup keras. “Bajunya boleh dibawa pulang tidak?”

Tidak ada yang menjawab. Imam yang memegang baskom menunduk.

Isaura tahu. Ia tahu seluruhnya pada saat itu juga, dalam satu gumpalan yang belum punya kata. Tetapi ada bagian dirinya yang sangat keras kepala dan sangat terpelajar, yang selama empat tahun duduk membaca pasal-pasal, dan bagian itu berkata pasti ada penjelasannya.

“Paman,” katanya. Bilah itu masih menempel di lehernya, dan ia merasakan kata itu bergerak di bawahnya. “Kenapa dia di sini?”

Cassian tidak menatapnya. Ia bicara sangat pelan, supaya yang di bawah tidak mendengar, dan sangat cepat. Ia pasti sudah berkali-kali mengucapkannya sendirian.

“Ada baris kedua. Hukumnya. Yang dibacakan cuma satu, dari dulu cuma satu, tapi ada baris kedua. *Mahkota dan tunasnya.*” Tangannya bergetar, dan getarannya sampai ke kulit Isaura. “Penguasa dan pewaris terdekatnya. Aku sudah melepas hakku waktu menerima Sabit. Tinggal dia, Isa. Kalau ada orang lain, aku bersumpah, kalau ada satu orang lain saja di seluruh—”

“Itu Wren.”

“Aku tahu siapa itu.”

“Itu *anakmu*.”

Bibir Cassian bergerak tanpa bunyi. Di bawah batu, seseorang di kerumunan mulai bertanya-tanya kenapa begitu lama; Isaura mendengar bisik itu merambat di antara mereka. Tidak seorang pun di sana tahu. Mereka hanya bisa melihat punggung para imam. Empat ratus tahun orang datang ke tempat ini untuk melihat, dan empat ratus tahun para imam berdiri di titik yang sama, rapat, bahu bertemu bahu, dan orang mengira itu khidmat.

“Tahun 318?” tanya Isaura. “Yang sebelumnya juga?”

“Demam,” kata Cassian. “Dicatat sebagai demam.”

“Berapa umurnya?”

“Isa, jangan.”

“Berapa?”

“Dua,” kata Cassian, dan yang ia maksud bukan umur. Wajahnya basah dan runtuh dan, yang paling mengerikan, masuk akal. “Dua, dan semua yang lain hidup. Tiga ribu orang mati musim dingin ini. Kamu sendiri yang mencatat angkanya. Aku sudah menghitungnya dengan segala cara. Dia tidak akan merasa apa-apa. Aku memberinya madu dengan sesuatu di dalamnya. Dia akan mengantuk. Aku akan memeganginya. Aku sendiri yang akan—”

Wren menguap.

Ia menguap lebar-lebar, dengan seluruh wajahnya, tanpa menutup mulut karena tangannya penuh buku. Lalu ia menggosok mata dengan bahu dan bergoyang sedikit, dan imam di belakangnya, tanpa berpikir, mengulurkan tangan untuk menahan punggungnya supaya tidak jatuh. Tangan itu besar dan lembut. Kemudian si imam melihat tangannya sendiri, dan menariknya kembali.

Seumur hidupnya Isaura selalu mengira bahwa ia akan mengenali saat itu kalau tiba, saat ketika seseorang menolak. Ia mengira akan ada kemarahan, atau keberanian, sesuatu yang rasanya besar. Ternyata yang ada hanya sebuah penjumlahan. Ia bersedia menjadi satu. Ia tidak bersedia menjadi salah satu dari dua. Sesudah itu tangannya sudah bergerak.

Ia memukul pergelangan Cassian ke atas dengan pangkal telapaknya dan berguling.

Kalau saja pamannya melepaskan pisaunya. Tetapi Cassian Velmere tidak pernah menjatuhkan apa pun yang dipercayakan kepadanya; jarinya justru mengencang, dan ketika tubuh Isaura berputar turun dari batu, bilah itu masuk di bawah rusuk kirinya dan merobek sampai hampir ke pinggul. Rasanya dingin sekali, sepanjang garis itu. Lalu ia sudah di tanah, di atas kedua lutut dan satu tangan, dan mendengar seseorang berseru. Mahkota gandumnya entah bagaimana masih menempel di kepalanya.

“Isa! *Tidak*. Isa, dengar. Kalau tidak keduanya, semua ini—”

Isaura berdiri. Ia tidak akan ingat bagaimana. Baskom besar menggelinding dan berdentang di batu, sekali, dua kali, dan bunyinya turun ke lereng. Imam-imam itu orang yang terlatih berdoa, dan selama dua tarikan napas tidak seorang pun tahu harus berbuat apa dengan seorang ratu yang berjalan ke arah mereka sambil memegangi sisi tubuhnya. Dua tarikan napas cukup. Ia menerobos di antara jubah dan menangkap tangan Wren.

“Lari,” katanya.

“Kakak berdarah.”

“Iya. Lari.”

* * *

Ada empat belas imam di atas batu itu, dan hanya satu jalan turun, dan jalan itu penuh.

Isaura menarik Wren ke arah sebaliknya, ke tebing di belakang altar, tempat semak kering menutupi sesuatu yang barangkali dulu pernah menjadi tangga. Kakinya yang telanjang menginjak es. Separuh tubuhnya sudah basah dan panas, separuh lagi beku, dan di antara keduanya ada sebaris rasa sakit yang baru mulai memperkenalkan diri.

Di belakangnya seseorang akhirnya berteriak *tahan mereka*, dan teriakan itu membangunkan yang lain. Bunyi sandal di kerikil. Seorang imam muda bertubuh besar menyambar gaunnya dan mendapatkan ikatan di bahu, yang memang dibuat supaya mudah lepas; Isaura menyentak, kainnya robek, dan laki-laki itu terduduk dengan segenggam benang.

Yang kedua lebih cepat. Tangannya sudah di rambut Wren ketika sesuatu menghantam kepala imam itu dari samping.

“Permisi,” kata Joss Arden.

Ia memukul imam itu dengan baskom. Yang kecil. Ia memandang benda itu sesaat, dan apa pun yang selama ini membuat satu alisnya lebih tinggi hilang sama sekali dari wajahnya. Lalu ia melemparkannya jauh-jauh ke jurang dan mencabut pedang.

“Naik,” katanya kepada Isaura. “Ke atas, di balik semak itu. Aku melihatnya kemarin sore. Mereka tidak pernah ke sana. Waktu aku tanya kenapa, mereka pura-pura tidak dengar.”

“Ikut.”

“Jalannya sempit. Bagus sekali buat satu orang yang mau menyebalkan.” Ia sudah membelakangi Isaura, kaki terbuka, di celah antara altar dan tebing. “Sana.”

“Joss—”

“Isa,” kata Joss. Seumur hidup ia belum pernah memakai nama itu. Isaura bahkan tidak tahu bahwa Joss mengetahuinya. “Anak itu cuma pakai baju tidur. Tolong, ya. Sekali ini saja jangan membantah.”

Isaura tidak membantah.

Di balik semak itu memang ada celah, selebar bahu. Isaura mendorong Wren masuk lebih dulu. Duri-duri mengambil bagiannya masing-masing dari gaun putih itu.

Mereka memanjat. Tangganya memang ada, dipahat di batu, licin dan setengah hancur, dan seutas tali tua dengan pita-pita pudar terentang di bawahnya, tali larangan yang dipasang para imam. Isaura melangkahinya. Di belakangnya besi bertemu besi; rupanya tidak semua imam hanya membawa buku. Ia mendengar Joss mengatakan sesuatu, seseorang mengumpat, lalu suara Joss lagi, terengah, *satu-satu dong, antre*. Lalu bunyi yang bukan besi. Lalu Joss tidak berkata apa-apa, dan pedangnya masih terdengar.

Ada tujuh puluh dua anak tangga, atau tujuh puluh tiga; satu di antaranya barangkali hanya batu. Yang hilang harus dilompati, dan setiap lompatan membuat dunia menjadi putih di pinggirnya.

Isaura tidak menoleh. Kalau ia menoleh, ia akan turun. Ia tahu itu sejelas ia tahu namanya sendiri, dan karena itu ia memandang tumit Wren di depannya, dua tumit kecil yang memerah oleh dingin, dan hanya memikirkan anak tangga yang berikutnya.

“Kak Joss bagaimana?” tanya Wren.

“Nanti dia menyusul.”

“Ayah bagaimana?”

Di bawah sana, di antara semua bunyi itu, ada satu suara yang memanggil. Suara itu bagus, suara yang bisa membuat orang berhenti menangis di pemakaman, dan yang dipanggilnya nama putrinya, berulang-ulang, seperti seorang ayah memanggil anak yang bermain terlalu jauh dari rumah saat makan malam sudah siap.

Suara itu sudah membangunkan Isaura dari mimpi buruk selama dua puluh tahun. Kakinya sendiri hendak menjawab. Ia harus memikirkan baskom itu, yang kecil, dan betapa pas ukurannya, supaya kakinya tetap naik, satu anak tangga, lalu satu lagi.

Langkah Wren melambat.

Isaura meletakkan tangan di punggungnya. Tangan itu basah, dan meninggalkan bekas lengkap, lima jari, di gaun yang tidak jadi dibawa pulang.

“Terus,” katanya. “Jangan berhenti dulu.”

Mereka tiba di sebuah tonjolan batu, di atas altar, tempat tangga itu berbelok ke balik gunung. Di sana Isaura harus bersandar. Ia menekan lukanya dengan gumpalan kain gaunnya sendiri. Darah merembes di sela jari dan turun ke paha, dan setiap kali bernapas ada sesuatu yang bergeser di dalam sana.

Matahari sudah terbit. Lembah itu terbentang seluruhnya sekarang, cokelat, retak, bersabar, dengan benang sungai di tengahnya. Tiga tahun. Ia baru saja mengambil roti dari mulut setiap orang di dalamnya.

Barangkali benar begitu. Barangkali pamannya sudah menghitung dengan segala cara, dan hitungannya betul. Ned kecil. Harl Brint. Seratus empat puluh halaman, dan ia baru saja memutuskan bahwa halaman berikutnya akan panjang.

Wren masih mendekap buku itu. Ia tidak menjatuhkannya di tangga, atau di es, atau ketika rambutnya ditarik. “Kakak bilang jangan dibaca,” katanya, melihat Isaura melihat. “Aku tidak baca.”

“Bagus.”

“Aku ngantuk.”

“Aku tahu. Sebentar lagi.” Ia tidak tahu apa yang ada di dalam madu itu dan berapa banyak yang sudah tertelan. Ia mengguncang bahu Wren, lebih kasar daripada yang ia mau. “Cerita sesuatu padaku. Apa yang ada di sakumu?”

“Bajunya tidak ada sakunya,” kata Wren, dan matanya mendadak penuh air. “Kancingku ketinggalan semua.”

Isaura memandang ke bawah sekali lagi, ke batu datar yang sekarang sekecil talam, dan ke deretan jubah yang empat ratus tahun lamanya berdiri di titik yang sama supaya tidak ada yang bisa melihat ke belakang mereka. Pamannya bisa menghitung sampai mati. Hukum yang dihitungnya itu sudah berbohong tentang satu baris. Isaura berdiri di sana, membungkuk, dengan tangan di pinggang, dan sebuah pikiran yang sangat dingin dan sangat jernih masuk ke kepalanya, seperti air masuk ke perahu. Kalau yang satu itu disembunyikan, apa lagi?

*Satu*, pikirnya. *Kalian boleh ambil satu. Sudah kuberikan, tadi, kalian semua melihatnya.*

Dari bawah naik suara kerumunan.

Ia sudah bersiap untuk itu. Ia menunggu teriakan, kutukan, batu. Ia bahkan menunggu dengan sedikit harapan, karena orang yang marah kepadanya akan lebih mudah ditinggalkan.

Mereka tidak marah. Tidak seorang pun meneriakkan namanya. Bunyi itu rendah dan tidak berbentuk, ratusan orang sekaligus, laki-laki, perempuan, anak kembar itu barangkali, nenek yang merajut angin itu. Mereka menangis. Mereka menangis pelan-pelan, tanpa menuntut apa-apa, seperti orang yang sejak semula sudah tahu bahwa roti itu tidak akan datang.

Isaura berdiri mendengarkannya sampai Wren menarik tangannya.

“Kak,” kata Wren. “Ayo.”`
},
{
  id: "b04", label: "Bab 4", title: "Draughmar",
  scene: "assets/images/scenes/s04.webp", mood: "cave", ambient: ["cave", "drip"], music: "theme",
  text: `*Bram Tallow, pembuat lilin. Memadamkan api dengan jari, dan selalu pura-pura kaget.*

Jalan itu tua, tidak dirawat siapa pun, dan karena itulah mereka masih hidup.

Sudah dua kali Isaura mendengar suara di bawah, imam-imam yang saling memanggil di antara batu, dan dua kali suara itu berhenti pada ketinggian yang sama, seolah-olah ada pagar di sana. Tidak ada pagar. Hanya tali dengan pita-pita pudar tadi, dan sebuah larangan yang begitu lama dipatuhi sehingga orang sudah lupa membuatnya masuk akal. Itu akan memberi waktu beberapa jam. Lalu seseorang akan memutuskan bahwa menangkap ratu lebih penting daripada menaati tali.

“Kenapa gunungnya tidak ada pohonnya?” tanya Wren.

“Terlalu tinggi.”

“Pohon tidak suka tinggi?”

“Pohon suka tanah. Di sini tinggal batunya.”

“Kalau di atas gunung sekali ada apa?”

“Salju.”

“Terus di balik saljunya?”

“Skarne,” kata Isaura. “Orang Skarne. Domba. Pegang rokku, jangan tanganku.”

Tangannya licin. Ia sudah merobek bagian bawah gaunnya dan mengikatkannya melingkari pinggang, seerat yang sanggup ia tahan, dan sejak itu darahnya tidak lagi mengalir, hanya merembes, telaten, seperti air dari kendi yang retak. Ia berjalan membungkuk ke kiri. Kalau ia tegak, sesuatu di sana terbuka. Matahari sudah di atas kepala, tetapi tidak memberi panas, dan di tempat-tempat teduh salju masih menumpuk dalam warna biru. Kaki Wren ia bungkus dengan sisa kain. Kakinya sendiri sudah tidak ia rasakan sejak tikungan ketiga, dan menurutnya itu lebih praktis.

“Orang-orang itu mau apa sama bajuku?” tanya Wren kemudian.

“Bajumu?”

“Yang tadi menarik. Dia mau bajunya, ya? Aku sudah bilang ke Ayah kalau tidak boleh dibawa pulang tidak apa-apa.”

Isaura menginjak batu yang goyah dan harus menunggu sampai penglihatannya kembali dari pinggir ke tengah.

“Mereka salah hitung,” katanya. “Mereka kira perlu dua orang untuk upacaranya. Padahal cukup satu.”

“Ayah yang salah hitung?”

“Iya.”

“Ayah tidak pernah salah hitung.” Wren melangkahi sebuah celah dengan dua kaki sekaligus. Obat dalam madu itu sudah hampir habis kerjanya, dan yang tertinggal adalah kecerewetan yang sedikit melantur. “Kak, kalau Kak Joss menyusul, dia tahu jalannya tidak? Kita harus taruh tanda. Di cerita, anak-anak menaruh roti. Kita tidak punya roti. Kita bisa menaruh … Kak. Kak, itu di batunya apa?”

Isaura menoleh.

Di sepanjang jalan yang baru mereka lewati, pada batu-batu yang tadi ia pegangi untuk bertahan, ada bekas tangan. Cokelat kemerahan, semakin ke atas semakin jelas. Tidak akan ada seorang imam pun yang perlu mencari jejak.

Wren memandanginya. Ia memandangi rok Isaura, lalu kain di pinggangnya, yang pada pagi hari putih. Mulutnya sudah terbuka untuk bertanya. Isaura melihat pertanyaan itu sampai ke bibirnya dan berhenti di sana, dan melihat anak itu menelannya kembali, dengan susah payah.

Sesudah itu Wren tidak bertanya apa-apa lagi. Ia pindah ke sebelah kiri Isaura, ke sisi yang bengkok, menyelipkan bahunya yang kecil di bawah lengan Isaura, dan ikut menanggung beratnya.

* * *

Mereka tidak menemukan gua itu; jalan itu memang menuju ke sana dan tidak ke mana-mana lagi.

Hari sudah sore sekali. Sudah lama Isaura tidak mendengar suara para imam; yang ada hanya angin, dan kerikil yang lepas di bawah kaki, dan napas Wren yang pendek-pendek di bawah lengannya.

Dua kali mereka berhenti supaya Wren bisa makan salju. Genggaman yang pertama selalu ia sodorkan kepada Isaura, dan anak itu tidak mau makan sebelum melihat Isaura menelan. Rasanya seperti batu. Isaura bilang enak, dan Wren mengangguk; ia sudah menduganya. Sekali lagi mereka berhenti supaya Isaura bisa muntah, membelakangi anak itu, dengan sopan, ke balik batu.

Awan turun dari puncak dan membawa butiran es yang halus, dan Isaura sudah beberapa lama berjalan dengan pikiran yang datang dan pergi. Oswin ada di sana. Ia menjelaskan sesuatu tentang atap. *Kalau kamu duduk*, kata Oswin, *itu keputusan yang tidak bisa dibatalkan, Yang Mulia*, dan karena itu Isaura tidak duduk.

Lalu jalan itu rata, angin berhenti, dan di depan mereka batu gunung terbuka, setinggi dua orang, gelap di dalam.

“Ada rumahnya,” kata Wren.

Mulut gua itu pernah dirapikan. Ambangnya aus di tengah. Beberapa langkah ke dalam, udara berubah; tidak hangat, tetapi diam, dan ada bau yang sangat samar, manis dan pahit sekaligus, yang membuat perut Isaura mengingat sesuatu sebelum kepalanya sempat. Cahaya sore masuk rendah dari belakang mereka dan memanjang di lantai.

“Sebentar saja,” kata Isaura. “Kita istirahat sebentar saja.”

Ia berpegangan pada dinding, dan jarinya masuk ke sebuah alur.

Ada goresan di batu itu. Isaura memiringkan kepala supaya cahaya jatuh ke sana. Garis tegak, dalam, dibuat dengan sesuatu yang tajam oleh seseorang yang sabar, setinggi pinggang. Lalu satu lagi, sejengkal dari yang pertama. Lalu satu lagi. Garis-garis itu sama panjang dan sama jaraknya, berbaris menuju ke dalam. Isaura mengikutinya dengan telapak tangan karena berjalan sambil menyentuh dinding lebih mudah. *Tiga. Empat.* Menghitung juga membuatnya tetap terjaga. *Tujuh.*

Di bawah setiap garis ada noda.

Yang pertama kecil, tidak lebih besar daripada sebutir gandum. Seseorang telah menempelkan ujung jarinya di sana, barangkali. Yang kedua sebesar dua butir. Yang kelima sebesar uang logam. Noda-noda itu cokelat tua dan sudah lama kering. Pada garis kesepuluh noda itu sudah selebar telur, dan pada garis kedua belas sudah mengalir ke bawah sebelum mengering. Isaura kenal warna itu. Ia sedang meninggalkan warna yang sama di sebelahnya.

*Lima belas.* Yang kelima belas selebar telapak tangan, tepinya tidak rata. Orang itu menempelkan tangannya di sini, lalu tidak kuat berdiri.

Di bawah deretan itu, agak terpisah, ada satu goresan lagi. Bentuknya lain, lebih dangkal dan miring, dibuat oleh tangan yang berbeda. Tidak ada noda di bawahnya. Orang yang membuatnya telah mencoretnya dengan dua garis menyilang, begitu keras sampai batunya rompal.

Ada orang yang datang ke sini. Bertahun-tahun. Ke gua yang tidak boleh didatangi siapa pun. Pikiran itu seharusnya menakutkan, tetapi Isaura terlalu lelah untuk mengangkatnya, dan membiarkannya jatuh.

“Kak—” Wren membekap mulutnya sendiri dengan kedua tangan. Matanya membesar di atas jari-jarinya. Lalu ia berjinjit dan berbisik dekat sekali di telinga Isaura, “Kak, kita tidak boleh sebut nama di sini, ya? Ini rumah orang.”

“Pintar,” bisik Isaura. Itu pelajaran pertama yang diterima semua anak di Nythoria, bahkan sebelum pelajaran tentang api, bahwa nama yang dipakai di rumah tidak dibawa ke rumah orang. Kenapa, tidak ada yang bisa menjelaskan. *Nanti diambil*, kata para nenek, dan tidak pernah berkata oleh siapa.

“Ada sepatunya,” bisik Wren.

* * *

Sepatu itu berdiri di lantai, di tengah gua. Sepatu perempuan dari kulit yang bagus, bertumit rendah, modelnya sudah lama tidak dipakai orang. Tumitnya rapat, ujungnya menghadap ke mulut gua, tepat ke arah mereka, dengan kerapian orang yang tidak mau membangunkan siapa pun. Debu di atasnya setebal bulu. Tidak ada jejak kaki di debu lantai di sekitarnya, kecuali satu jalur yang ramai dari dinding bergores itu sampai ke dekat situ, lalu kembali.

Siapa pun yang berjalan di jalur itu selalu berhenti di tempat yang sama. Ia tidak pernah menggeser sepatunya.

Dan di belakang sepatu itu ada peti.

Sesaat Isaura mengira pikirannya telah pergi lagi. Ia melihat bulir-bulir gandum di keempat sisinya, setiap sekamnya terlihat, kayu tua yang diminyaki. Tadi pagi ia berjalan melewati peti ini. Peti ini terbuka, dialasi kain, sedikit terlalu panjang. Seseorang telah membawa peti itu mendahuluinya, naik lewat jalan lain, dan menaruhnya di sini. *Tentu*, pikirnya dengan tenang. *Tentu saja. Mereka tahu aku akan datang juga.*

Lalu Wren berlari-lari kecil ke sana dan berkata, “Yang ini ada isinya,” dan pikiran Isaura kembali.

Kayunya lebih gelap daripada yang di altar. Peti ini jauh lebih tua. Isaura mencari tempat tutupnya bertemu dengan dinding peti, dan tidak menemukannya. Bulir-bulir di bagian atas menyambung begitu saja ke tangkainya di bagian samping, tanpa garis, tanpa paku, tanpa celah untuk kuku, seolah seluruhnya tumbuh dari satu batang pohon. Tidak ada tukang yang bisa membuat itu.

Wren mendorongnya dengan bahu, sekali, untuk mencoba, dan rasanya tentu seperti mendorong gunung. Tetapi dari ujung kepala sampai ke tengah kayu itu retak, dan retakan itu melebar menjadi celah yang bisa dimasuki dua jari. Tepi-tepinya mencuat ke atas.

Isaura memandanginya cukup lama sebelum bisa menamai apa yang salah. Kayu yang ditimpa sesuatu akan pecah ke dalam. Yang ini pecah ke luar.

“Jangan disentuh lagi,” katanya.

“Aku tidak menyentuh. Aku mengintip.” Wren sudah berlutut dengan satu mata menempel di celah itu. Cahaya terakhir masuk dari mulut gua hampir mendatar, merah, dan jatuh tepat ke sana. “Dia tidur,” bisiknya. “Kak, lihat. Rambutnya bagus.”

Isaura berlutut, karena itu lebih mudah daripada tetap berdiri, dan mendekatkan wajahnya.

Yang pertama sampai kepadanya adalah baunya. Damar, cengkih, akar pahit. Bau kamar ayahnya empat tahun lalu, bau semua rumah duka di negeri ini. Bau itu tajam dan penuh, seakan botolnya baru ditutup kemarin.

Lalu matanya menyesuaikan diri.

Seorang gadis terbaring di dalam, telentang, sedikit ke satu sisi, dengan ruang kosong di sebelahnya. Kain pemakaman putih membungkusnya sampai dada. Bahu kirinya rapat pada ukiran di dinding peti.

Tangannya dilipat, kanan di bawah, kiri di atas, dan kuku-kukunya bersih. Di lekuk siku dan di pergelangan, garam mengering menjadi garis-garis putih yang halus. Orang yang memandikannya tidak menghemat garam. Ada segaris abu di dahinya dan sesuatu yang mengilap di bibirnya.

Rambutnya hitam, dikepang satu, begitu rapi, dengan pita di ujungnya. Wajahnya tidak ditutup. Isaura mencari kain penutup itu, dan melihatnya terlipat di bawah dagu gadis itu seperti selimut.

Di dekat bahunya ada sebatang lilin yang diganjal supaya tidak menggelinding. Sumbunya putih.

Gadis itu tidak mungkin lebih tua daripada sembilan belas tahun.

Orang mengurus jenazah dengan banyak cara. Dalam empat tahun ini Isaura sudah melihat hampir semuanya, yang tergesa, takut, jijik, kebas. Ia pernah melihat seorang ayah mengikat tangan anaknya yang mati dengan tali karung karena tidak ada yang lain. Ia belum pernah melihat kepangan seperti itu. Seseorang telah mengurai setiap simpulnya. Seseorang duduk di sini, di lantai batu yang dingin, dan tidak terburu-buru.

Isaura memikirkan peti lain di altar pagi ini, kosong, disetrika. Siapa yang akan mengepang rambutnya di sana? Perempuan-perempuan dari desa itu, barangkali. Yang tertua, yang menggosok punggungnya. Ayah sudah tidak ada, Ibu mati karena duka sebelum Isaura cukup besar untuk mengingat wajahnya, dan kakaknya tinggal cat di atas kanvas. Tiba-tiba saja, dengan rasa yang konyol dan tajam, ia iri kepada orang mati ini.

“Ada yang sayang sekali sama kamu,” kata Isaura kepada gadis itu.

“Dia mati?” tanya Wren.

“Iya.”

“Kasihan.” Wren berpikir. “Kok ditinggal di sini?”

Isaura tidak tahu. Ia hendak berkata begitu. Ia mengulurkan tangan ke tepi peti untuk mendorong dirinya berdiri, karena mereka tidak boleh duduk, Oswin sudah menjelaskan soal itu, dan tangan itu tidak mendorong apa-apa. Lantai naik dengan lembut di sebelah kirinya.

* * *

Isaura tidak jatuh. Peti itu menahannya. Ia bersandar pada tutupnya dengan sisi tubuhnya yang terluka menempel di kayu, dan pipinya di atas ukiran gandum, dan rasanya sangat enak.

“Kak,” kata Wren. “Kakak. Kak, bangun. Katanya sebentar.”

“Iya.”

“Kakak bilang sebentar.”

“Ini sebentar.”

Ikatan di pinggangnya bergeser sewaktu ia merosot tadi. Ia merasakannya, hangat, tiba-tiba banyak, hampir menyenangkan di atas kulit yang sebeku itu. Kainnya sudah tidak bisa menampung lagi. Seharusnya ia menekannya. Ia memikirkannya dengan jernih, langkah demi langkah, bagaimana orang menekan luka. Tangannya tergeletak di atas tutup peti seperti sarung tangan yang ditinggal orang, dan ia menyuruhnya bergerak, dan jari kelingkingnya bergerak.

Di luar salju mulai turun sungguhan. Sisa cahaya sudah menyusut sampai ke ambang gua.

Kalau ia tidur di sini, para imam akan menemukannya. Mereka akan kecewa, barangkali. Barangkali yang begini tidak dihitung. Tetapi barangkali juga dihitung, darah ratu, di atas batu di kaki Skarne, siapa yang tahu seberapa teliti tanah membaca. Dan ia tidak perlu berjalan lagi. Pikiran itu begitu masuk akal dan begitu ramah. *Isaura Velmere, ratu. Suka duduk di anak tangga.* Tinggal tanggalnya.

Tangan kecil menepuk pipinya. Menepuk lagi, lebih keras. Lalu sebuah tubuh yang menggigil menjejalkan diri di bawah lengannya, dengan buku yang keras sudutnya, dan Wren mulai bicara sangat cepat ke dalam lehernya.

“Kakak tidak boleh tidur, nanti dingin. Kita hitung saja. Kata Kakak kalau tidak bisa apa-apa, dihitung. Ayo. Satu. Kakak dua.”

“Dua,” kata Isaura.

“Tiga.”

“Empat.”

Darah itu menemukan ukiran di tutup peti. Darah mengisi alur di antara bulir-bulir, menyusuri tangkai, bercabang di daun, dengan pelan dan teliti sekali, sampai ke tepi retakan. Di sana setetes menggembung sebentar. Lalu tetes itu jatuh ke dalam.

Isaura mendengar tetesnya.

Ia mendengarnya karena gua itu mendadak sangat sunyi, dan baru oleh kesunyian itu ia mengerti bahwa sebelumnya tidak sunyi. Ada suara lain di situ sejak mereka masuk. Begitu pelan, begitu rata, begitu tidak putus-putus, sehingga ia menganggapnya bunyi gua itu sendiri. Ternyata itu suara seorang perempuan yang sedang menghitung. Isaura tidak menangkap angkanya. Angkanya besar sekali. Suara itu menyebutnya satu demi satu dengan kelelahan yang tidak bisa dibayangkan dan dengan kesabaran yang lebih mengerikan lagi.

Sekarang suara itu berhenti di tengah sebuah bilangan.

“Lima,” bisik Wren. “Kak. Lima. Giliran Kakak.”

Tetes kedua. Ketiga.

Kayu di bawah pipi Isaura menjadi hangat.

Mula-mula ia mengira itu pipinya sendiri. Lalu ukiran gandum itu bergerak di bawah telapaknya, sedikit saja. Dari dalam kayu terdengar bunyi kecil-kecil yang cepat, seperti jahitan putus satu demi satu. Bunyi itu berjalan mengelilingi peti, dari ujung kepala ke ujung kaki dan kembali lagi, dan di belakangnya, di tempat yang tadi mulus, muncul sebuah garis. Garis itu lurus dan hitam, dan membelah bulir dari tangkainya. Ketika kedua ujungnya bertemu, tutup itu turun setebal kertas, dengan bunyi *tuk* yang pelan, dan menjadi tutup.

Pada saat itu juga sesuatu melewati tubuh Isaura. Ia akan mencoba menceritakannya di kemudian hari dan tidak pernah berhasil. Yang paling dekat, rasanya seperti sewaktu menuruni tangga dalam gelap dan mengira masih ada satu anak tangga lagi. Kakinya melangkah ke tempat yang kosong, dan di tempat yang kosong itu, pada saat yang sama, ada kaki orang lain.

Sakit di sisi tubuhnya terbelah dua. Separuhnya pergi entah ke mana.

Isaura membuka mata. Celah di tutup peti itu hanya sejengkal dari wajahnya. Langit di luar gua tinggal segaris abu-abu kemerahan, dan segaris itu cukup.

Di dalam celah itu tampak kepangan hitam, abu di dahi, dan bibir yang mengilap oleh madu. Dada di bawah kain putih itu terangkat. Terangkat tinggi, melengkung, dengan bunyi seperti pintu yang belasan tahun tidak dibuka, dan turun, dan terangkat lagi.

“Kak,” kata Wren, dan suaranya hilang.

Gadis itu membuka mata.

Orang bilang makhluk dari bawah, dari tempat yang lebih dalam daripada kubur, bisa dikenali dari satu hal saja. Mereka bisa memakai kulit manusia, suara manusia, dan menangis seperti manusia. Mereka tidak bisa menyembunyikan warna matanya. Isaura mendengar itu dari pengasuh dan dari imam, dan tidak pernah memercayainya, seperti orang terpelajar tidak memercayai hal-hal semacam itu.

Mata itu merah. Bukan merah orang yang habis menangis. Merahnya dari dalam, bulat dan jernih, seperti anggur yang diangkat ke depan lilin.

Mata itu memandang ke atas, ke tutup peti, ke gelap, dan belum menemukan siapa-siapa. Bibir bermadu itu terbuka, melekat, terbuka lagi. Suara yang keluar serak sekali, bingung, jengkel, dan di bawah jengkelnya ada sesuatu yang jauh lebih muda daripada sembilan belas tahun.

“Siapa,” katanya, “yang mematikan lampunya?”`
},
{
  id: "b05", label: "Bab 5", title: "Yang Bangun",
  scene: "assets/images/scenes/s05.webp", mood: "dread", ambient: ["cave", "drip"], music: "dread",
  text: `*Cecily Garrow, tukang cuci. Hafal pemilik setiap kemeja dari baunya, dan sopan sekali soal itu.*

Yang menyelamatkan mereka berdua malam itu, kalau dipikir-pikir, adalah bahwa Wren tidak tahan mendengar pertanyaan yang tidak dijawab.

“Tidak ada yang mematikan,” katanya kepada peti itu, dengan suara tipis. “Memang tidak ada lampunya. Mataharinya habis.”

Sunyi. Lalu dari dalam kayu itu terdengar orang bernapas cepat, terlalu cepat, dengan gigi terkatup.

“Kalau begitu,” kata suara serak itu, satu-satu, “*nyalakan*.”

Itu perintah. Orang yang mengucapkannya terkurung di dalam kayu dan tidak bisa bernapas, dan sama sekali tidak terlintas olehnya bahwa ia mungkin tidak dituruti.

Gua sudah hampir gelap. Isaura tidak bisa bangkit. Ia mendengar tangan Wren meraba-raba dinding, mendengar sesuatu jatuh, mendengar anak itu bergumam sendiri; dan ternyata orang yang bertahun-tahun datang ke sini meninggalkan bukan hanya goresan. Di sebuah lubang di dinding ada obor, tua tetapi masih berminyak, dan di bawahnya batu api yang dibungkus kain. Pada percobaan kelima, percikannya menggigit.

Nyala itu berdiri, lalu condong. Isaura melihatnya jelas dari tempat ia tergeletak. Tidak ada angin, tetapi api itu merunduk, dan arahnya ke peti.

Tutup peti mulai bergeser.

Bunyinya panjang dan rendah. Dari celah yang melebar itu muncul jari-jari, bersih dan pucat, lalu sebuah siku, lalu kepala. Tutup itu miring, bertahan sesaat di tepi, dan terbalik ke lantai. Tepinya pucat dan mentah; sampai beberapa saat yang lalu memang tidak ada tepi di sana.

Di sisi dalamnya, di kayu yang selama ini menghadap ke bawah, terlihat dua bekas telapak tangan yang menghitam, seperti hangus. Telapak itu lebar, dengan jari-jari yang panjang. Tangan yang sekarang mencengkeram tepi peti jauh lebih kecil.

Di luar gua angin sudah berhenti sama sekali, dan salju jatuh lurus.

Gadis itu keluar. Ia melakukannya dengan sangat buruk. Lututnya tidak mau menurut, kain putih membelit betisnya, dan satu kakinya menyenggol lilin sampai berguling, dan sepanjang itu wajahnya tetap wajah orang yang turun dari kereta kerajaan. Ketika akhirnya ia berdiri di lantai, bertumpu pada peti, gemetar dari rahang sampai pergelangan kaki, ia mengangkat dagunya. Matanya mencari obor lebih dulu, dan tinggal di sana beberapa saat. Napasnya melambat. Baru kemudian ia menunduk dan melihat dirinya sendiri.

“Siapa yang mendandaniku seperti orang mati?”

Suaranya rendah. Ia menunggu sambil memandang mereka bergantian, dan Isaura mengenali cara menunggu itu. Ayahnya menunggu begitu, di ujung meja Dewan. Orang yang menunggu dengan cara itu tidak sedang bertanya. Ia sedang memberi waktu kepada yang bersalah untuk maju.

Tidak ada yang maju. Maka gadis itu memeriksanya sendiri.

Ia mulai dari lengan. Ada kerak putih di lipatan sikunya, sehalus embun beku, dan ketika ia menggosoknya dengan ibu jari, kerak itu rontok. Ia menjilat ibu jarinya. “Garam,” katanya.

Ia mencium pundaknya. Kulit di sana, di lehernya, di cekungan tulang selangkanya, masih licin dan mengilap. Setiap kali ia bergerak bau itu lepas darinya, cengkih, damar, akar pahit, begitu segar sampai mata Isaura berair. “Minyak. Tidak dihemat.”

Ia membuka kedua tangannya di depan obor dan membaliknya. Telapaknya bersih. Kukunya bersih, sampai ke sudut-sudutnya, dan di bawah kuku telunjuknya ada bekas goresan kecil, tempat orang mengorek sesuatu yang tidak mau lepas. Ia memandangi goresan itu lebih lama daripada yang lain.

Isaura mengenal urutannya. Setiap orang di Nythoria mengenalnya. Garam, minyak, abu, madu, rambut. Subuh tadi empat perempuan sudah mengerjakan separuh daftar itu pada tubuhnya sendiri. Gadis itu sedang membaca pemakamannya baris demi baris, seperti orang membaca surat yang dibuka tanpa izinnya.

Kain itu melorot dari bahu kirinya. Di kulit di bawahnya, dari tulang belikat sampai ke lengan, tercetak bulir-bulir gandum, merah dan dalam, setiap sekamnya terlihat. Ukiran peti itu. Gadis itu berbaring miring menempel padanya, selama entah berapa lama, dan tidak pernah bisa bergeser barang sejari pun.

Ibu jarinya sampai ke dahi. Garis abu itu tidak terhapus. Ia menggosoknya dua kali, dan yang berubah hanya warna ibu jarinya. Lalu tangannya naik ke rambut, menemukan kepangan itu, dan berhenti.

Ia tidak menariknya ke depan untuk melihat. Ia merabanya saja, dari tengkuk ke bawah, silang demi silang, sampai ke pita di ujungnya, dan jari-jarinya memeriksa simpul pita itu. Sekali. Sesuatu yang tadinya hanya kejengkelan berhenti bergerak di wajahnya.

“Rapi sekali,” katanya, kepada tidak seorang pun.

Lalu ia menemukan sesuatu yang tidak ada dalam daftar. Di kain putih itu, tepat di atas dada, ada tiga titik merah. Masih basah. Ia menempelkan ujung jarinya di sana dan menciumnya, dan pandangannya naik sebentar ke tutup yang tergeletak di lantai.

“Akhirnya menurut juga,” katanya kepada kayu itu.

Kemudian ia menyentuh bibirnya, melihat madu di ujung jarinya, dan dengan sangat hati-hati ia memasukkan jari itu ke dalam mulut dan meraba ke bawah lidah.

Ia merabanya dua kali. Kemudian ia mengeluarkan jarinya dan memandanginya. Tidak ada apa-apa di sana. Semua yang lain sudah dikerjakan, dengan lengkap dan dengan tangan yang sabar, dan bayaran yang terakhir tidak ada.

Isaura tidak akan bisa menjelaskan kenapa ia merasa telah melihat sesuatu yang seharusnya tidak ia lihat. Itu hanya sekejap. Gadis itu menyeka jarinya ke kain, memalingkan wajah, dan melihat sepatu di lantai. Tumit rapat, ujung ke arah pintu. Ia melihatnya selama satu tarikan napas penuh. Lalu ia melangkah memutarinya, lebar-lebar.

Peti yang ditinggalkannya menganga di belakangnya. Kain alasnya menyimpan bentuk tubuh yang baru bangun dari sana, dan di sebelahnya, rapat, ada satu lekukan lagi. Lebih panjang. Kosong, dan sudah lama dingin. Isaura melihatnya, dan darahnya sudah terlalu banyak yang di luar untuk memikirkannya.

Dan mata merah itu sampai kepada Isaura.

Mata itu naik dari kaki telanjang yang biru, ke gaun yang robek, ke tangan yang menekan sia-sia di pinggang. Di sana mata itu tinggal agak lama. Gadis itu melihat darah Isaura, lalu ujung jarinya sendiri, dan warnanya sama. Baru sesudah itu matanya berhenti di puncak kepala Isaura. Mahkota gandum itu masih di sana. Miring, kehilangan separuh bulirnya.

Gadis itu tertawa. Tawanya kering, sekali saja, dan jelas sudah lama tidak dipakai.

“Kamu?” katanya. “*Ratu?* Siapa yang mati sampai mereka memilih kamu?”

“Semua orang,” kata Isaura.

“Oh, kasihan. Sampai habis?” Ia berjalan mengitari Isaura, bertumpu pada peti dengan satu tangan, tanpa mengalihkan mata dari mahkota itu. Isaura pernah melihat orang memandangi kuda seperti itu, kuda milik sendiri yang dicuri dan ditemukan lagi di kandang orang. Gadis itu memiringkan kepala. “Biar kutebak. Sepupunya sepupu. Punya kebun apel di suatu tempat. Lalu suatu hari ada orang datang naik kuda dan bilang, selamat.”

Pandangannya turun ke darah, ke ikatan gaun, ke butir gandum di rambut Isaura. Senyumnya melebar pelan-pelan. “Itu baju panen. Kamu *kabur*. Selama itu aku dibaringkan di peti, dan yang membangunkanku ratu yang kabur dari pemakamannya sendiri.”

Ia mengulurkan tangan dan meluruskan mahkota gandum itu di kepala Isaura, dengan satu jari.

“Pakai yang benar,” katanya, “atau berikan kepada yang bisa.”

Dalam empat tahun di atas takhta, tidak ada orang yang pernah bicara begitu kepada Isaura Velmere. Barangkali itu yang menolongnya. Ia menemukan tepi peti dengan satu tangan. Ia menemukan lututnya. Ada bunyi mendesis yang ternyata berasal dari giginya sendiri, dan dinding gua melakukan sesuatu yang tidak lazim, tetapi ketika semua itu selesai ia berdiri, tegak, tanpa membungkuk ke kiri, dan harus menunduk sedikit untuk menatap mata gadis itu.

“Aku ratu di negeri ini,” katanya, “dan kamu sedang berdiri di tanahku.”

Obor berdetak. Gadis itu tidak lagi tersenyum.

“Tanahmu,” ulangnya. Ia menggeser telapak kakinya di atas batu itu, sedikit, seakan memeriksa. Di sekitar mereka gua menjadi lebih dingin, dan nyala obor merunduk, dan untuk sesaat Isaura merasa, tanpa bisa menjelaskan kenapa, bahwa batu itu belum memutuskan. “Kita lihat nanti. Punya nama, ratu di negeri ini?”

“Punya.”

“Dan?”

“Kamu dulu.”

Isaura sengaja. Orang yang memberikan namanya kepada sesuatu yang bangun dari peti adalah orang yang tidak pernah punya pengasuh. Di sebelahnya, Wren mengatupkan bibirnya kuat-kuat dan memandang langit-langit.

“Ada juga yang mendidikmu.” Gadis itu menyampirkan ujung kain pemakaman ke bahunya. Kain itu jatuh dengan benar pada kali pertama. “Baiklah. Ysolde.”

Ia menunggu.

Ia menunggu dengan dagu terangkat dan mata separuh terpejam, dan pandangannya turun ke lantai di depan kakinya, ke tempat orang seharusnya berlutut. Nama itu bagus, kuno, dan tidak berarti apa-apa bagi Isaura. Ia mengangguk sopan. Wren menggaruk betisnya dengan kaki yang lain.

“Ysolde,” kata gadis itu sekali lagi, lebih pelan.

“Kami dengar,” kata Isaura.

Lantai di depan kaki gadis itu tetap kosong.

Untuk beberapa saat, yang bangun dari peti itu tidak berkata apa-apa. Ia melihat dari yang seorang ke yang lain. Ia melihat ke goresan-goresan di dinding, sebaris, lima belas, dan bibirnya bergerak sedikit, dan apa pun yang ia hitung di sana tampaknya cocok.

“Lima belas,” gumamnya. “Kukira cuma perasaanku.”

“Apanya?”

“Aku tidak bicara denganmu.” Ia sudah berpaling kepada Wren. Ia menjentikkan jari, sekali, dan Wren maju selangkah sebelum sempat memutuskan mau maju atau tidak. “Kamu yang menyalakan obor?”

“Iya.”

“Lima kali baru jadi. Lain kali batunya dimiringkan.” Ia memandangi anak itu dari atas ke bawah. “Tetapi kamu disuruh, dan kamu kerjakan. Kamu boleh tinggal. Yang itu belum kuputuskan.”

Isaura memerlukan waktu sebentar untuk mengerti bahwa *yang itu* adalah dirinya.

“Aku sembilan tahun,” kata Wren. Lalu, karena rupanya ia sudah menahan diri selama ia mampu, “Kenapa mata Kakak merah?”

“Mataku tidak merah.”

“Merah.”

“Kamu masih kecil dan ini gelap,” kata Ysolde. “Jangan membantahku dua kali.”

“Tidak salah. Merah sekali. Kakak namanya siapa tadi?”

Sesuatu di wajah gadis itu menjadi sangat diam. “Baru saja kusebut.”

“Aku lupa,” kata Wren, dan ia kelihatan heran sendiri, karena ia bukan anak yang suka lupa. Ia mencari di wajah gadis itu dan tidak menemukan apa-apa yang bisa dipegang selain yang satu itu. “Kak Merah saja, ya?”

“Kak Merah,” ulang gadis itu. Ia mengucapkannya seperti orang mengangkat bangkai tikus dengan ekornya. Tetapi ia tidak melarangnya. Ia menoleh kepada Isaura. “Anak ini selalu begini?”

“Selalu,” kata Isaura. Lidahnya terasa besar. Ia mengunci lututnya, memandang lurus ke depan, dan menghitung berapa lama lagi ia sanggup berdiri. Angkanya kecil. Darahnya sudah membuat genangan yang rapi di sekitar tumit kirinya. Gadis itu melihatnya, lalu mengangkat alis dengan rasa ingin tahu yang sopan.

“Kamu bocor,” katanya.

“Aku tahu.”

“Sebelum tengah malam kamu sudah kosong.” Ia menyebutkannya seperti tukang menyebutkan harga. “Mahkotanya taruh di peti saja kalau sudah tidak dipakai. Jangan sampai kena—”

Bunyi di mulut gua itu terdengar oleh ketiganya sekaligus. Batu diketuk, dua kali.

“Yang Mulia?” Suara laki-laki, muda, tidak yakin. “Yang Mulia, kami lihat ada api. Kami tidak akan menyakiti Yang Mulia. Bapa Pemegang Sabit bilang harus ….”

Dua imam. Salju menempel di jubah mereka. Yang muda memegang lentera; yang lebih tua, bertubuh besar, memegang tongkat dengan bilah pendek di ujungnya, dan Isaura mengenali hidungnya, bengkak dan berdarah, dan memar berbentuk lengkung yang pas sekali dengan tepi baskom. Mereka masuk sambil menunduk karena langit-langitnya rendah. Lalu mereka mengangkat kepala dan melihat Ysolde.

Lentera itu berkelontang ke lantai. Apinya tidak padam. Api itu merunduk dan menjilat ke satu arah.

“*Jangan tagih aku,*” kata yang muda. Ia sudah berlutut. Kata-katanya bertumpuk, doa yang dihafal anak-anak sebelum tahu artinya. “*Aku membayar dengan tanganku, aku membayar dengan piringku. Lewatlah, Penagih, lewatlah. Zerakh, lewatlah, pintu ini sudah lunas*—”

Yang lebih tua menampar tengkuk temannya. “Jangan sebut! Kamu mau dia *menoleh?*”

“Matanya. Lihat *matanya*.”

“Dahinya,” kata yang lebih tua. Suaranya habis di tengah kata itu. Tangannya penuh tanah lama di garis-garisnya; tangan orang yang menggali, dan yang tentu sudah menggali untuk banyak dahi bergaris abu seperti itu. “Dia sudah didoakan. Dia sudah dimandikan. Itu kain … kita yang menenun kain itu.”

Tidak ada yang memberi tahu para imam apa yang harus dilakukan kalau seseorang yang sudah selesai diurus berdiri dan mengibaskan garam dari lengannya.

*Zerakh*. Isaura belum pernah mendengar nama itu. Ia hanya sempat melihat bahwa Ysolde pernah. Gadis itu berdiri sangat tenang, dan tangannya naik perlahan ke wajahnya sendiri dan menyentuh tepi kelopak matanya. *Mataku tidak merah*, katanya tadi. Ia tidak berbohong. Ia baru mengetahuinya sekarang, dari dua orang yang gemetar.

“Oh,” kata Ysolde, kepada tidak seorang pun. “Jadi begitu.”

Ia menurunkan tangannya. Ia melihat laki-laki muda yang berlutut itu, dahinya di lantai, tepat di tempat yang tadi kosong, dan bahunya turun sedikit, seperti orang yang akhirnya duduk di kursinya sendiri.

“Nah,” katanya lembut. “Yang ini tahu caranya.”

Ia maju. Ia tidak memakai alas kaki, dan ujung kain putih itu terseret di belakangnya, dan yang lebih tua, yang memegang tongkat, mundur selangkah tanpa tampak menyadarinya. Di depan yang muda ia berhenti dan mengangkat dagu anak itu dengan satu jari.

“Dari Sicklemere?”

“I-iya.”

“Kepala dapurnya dulu membuat kue dengan kulit jeruk. Setiap akhir musim gugur. Masih?”

“Saya … beliau sudah meninggal, Nona. Sudah lama.”

“Sayang.” Jari itu berpindah dari dagu ke lehernya, ke tempat darah berdenyut, dan diam di situ. Bibir Ysolde bergerak. Ia sedang menghitung, mengikuti denyut itu, satu, dua, tiga, sampai bibirnya dan urat itu bergerak bersama-sama dan tidak bisa lagi dikatakan siapa yang mengikuti siapa. “Dari semua yang pernah kumakan, itu yang paling sering—”

Bibirnya berhenti.

Yang muda jatuh. Tidak ada bunyi, tidak ada darah. Tubuhnya rebah ke samping dengan pipi di batu, dan matanya masih memandang ke atas dengan sopan.

“—kuingat,” kata Ysolde. “Kulit jeruk.”

Pada saat itulah Isaura mendengar nyanyian.

Datangnya dari belakang, atau dari dalam batu, atau dari dalam telinganya sendiri. Anak-anak. Beberapa anak, jauh sekali, seperti dari halaman rumah tetangga pada sore hari, dan satu di antaranya terlambat sedikit. Lagunya hampir bisa ia kenali. Udara berbau madu dan abu. Semua api di gua itu, obor dan lentera, terbaring rata menunjuk ke gadis berkain kafan itu, dan di dinding di belakangnya, besar dan hitam, bayangan Ysolde menurunkan dagunya.

Ysolde sudah menurunkan dagunya sekejap yang lalu.

*Aku kehabisan darah*, pikir Isaura. *Orang yang kehabisan darah melihat macam-macam.*

“Dingin sekali lantainya,” kata Ysolde. Ia duduk di tepi peti, menjulurkan kaki, dan memandang Isaura, lalu Wren, lalu imam yang tersisa, dan tampaknya sampai pada kesimpulan bahwa di ruangan ini tidak ada pelayan. Ia menghela napas. Ia berjongkok sendiri di dekat imam yang mati itu dan membuka ikatan tali sepatunya.

Tiga langkah dari situ ada sepatu perempuan, kulitnya halus, hampir pasti pas untuk kakinya. Ia tidak meliriknya sekali pun.

* * *

Api kembali tegak, sebagian. Bau madu itu menipis. Kalau ada yang masuk pada saat itu, mereka hanya akan melihat lima orang di dalam gua, satu di antaranya tidur.

Yang lebih tua tidak lari. Ia memandang temannya yang rebah. Bibirnya membentuk sebuah nama, dan jakunnya naik turun. Isaura kelak menuliskan itu di Buku Nama, setelah ia tahu namanya. Laki-laki itu seorang tukang kebun biara yang diberi tongkat dan disuruh naik ke gunung. Temannya baru saja mati tanpa sebab, dan ia tidak lari. Ia menunggu sampai Ysolde menunduk pada simpul tali sepatu yang kedua. Lalu ia menebas.

Ysolde menoleh pada saat terakhir. Bilah itu mestinya mengenai lehernya; kena lengannya, dari siku ke pergelangan, panjang dan dalam.

Isaura menjerit.

Ia memegangi lengannya sendiri. Kulit di sana, yang tadi utuh, sudah terbuka dari siku ke pergelangan, panjang dan dalam, dan darah segar menyembur di antara jarinya. Tidak ada yang menyentuhnya. Tukang kebun itu berdiri lima langkah jauhnya dengan tongkat di tangan, dan mulutnya menganga.

Ysolde memandang lengannya. Ia memandang lengan Isaura.

Dari semua yang terjadi malam itu, wajah itulah yang paling diingat Isaura. Semua yang lain di wajah Ysolde bisa saja cuma perhiasan, dagunya, dinginnya, tawanya yang sekali itu. Yang ini tidak. Darah surut dari pipinya, dan ia mendadak tampak persis seperti umurnya. Ia mengerti sesuatu, dan mengertinya dengan sangat cepat, seperti orang yang mengenali tulisan tangannya sendiri di surat utang.

“Tidak,” katanya, sangat pelan. Ia menempelkan dua jari ke lehernya sendiri, mencari denyut, dan melihat ke leher Isaura. Bibirnya menghitung. Isaura melihatnya sampai pada jumlah yang sama, dan mengulanginya, dan sampai lagi. “Siapa yang mengizinkan ini? Aku tidak pernah … bukan dengan *kamu*. Kamu sudah hampir mati.”

“Aku tahu,” kata Isaura. Lututnya sudah tidak ada.

“Berhenti. Kularang kamu mati.”

“Aku tidak sengaja.”

“Berapa banyak darahnya? Yang di perut itu, sudah sejak kapan? *Sejak pagi?*” Ysolde sudah ada di dekatnya, tahu-tahu, memegangi muka Isaura dengan kedua tangan, membuka kelopak matanya dengan ibu jari, kasar dan cekatan. Tangannya dingin sekali.

Tukang kebun itu mengangkat tongkatnya lagi. Ysolde tidak menoleh. Ia mencelupkan telunjuk ke darah di lengannya sendiri dan menarik segaris pendek di lantai batu, menyilang bayangan laki-laki itu, dan mengucapkan sesuatu, satu suku kata. Bayangan itu berhenti. Baru sesudahnya orangnya berhenti, dengan tongkat di udara, tidak bisa maju dan tidak bisa mundur, hanya bola matanya yang bergerak.

“Lihat aku, Ratu Kebun Apel. Lihat *aku*. Napasku ada di dalam dadamu. Aku tidak tahu siapa yang menaruhnya di sana, dan orang itu akan menyesal. Tetapi selama begitu, kamu tidak mati sebelum kuizinkan. Mengerti?”

“Orang itu,” kata Isaura.

“Dia? Dia pas.”

Butuh waktu bagi Isaura untuk memahami kata itu. *Pas.* Seperti sepatu.

“Jangan,” katanya.

Ysolde melihat ke arah laki-laki itu. Caranya melihat mengingatkan Isaura pada para ibu rumah tangga di pasar Aurelyth, dahulu, ketika masih ada pasar, yang menekan labu dengan ibu jari.

“Luka tidak bisa dihapus. Luka cuma bisa pindah rumah.” Ia sudah menggulung kain di lengannya. Ia menekan telapaknya ke sisi tubuh Isaura sampai basah, lalu mengangkatnya dan memandangi warna itu. “Ada harganya. Selalu ada. Orang bodoh membayarnya sendiri.” Ia menoleh ke arah orang yang membeku itu. “Dia yang mengangkat tangan kepadaku. Jadi dia yang bayar.”

“Dia tukang … lihat tangannya. Dia tukang kebun.” Lidah Isaura tebal. Ia mencengkeram kain putih itu dan menariknya, dan jarinya meninggalkan bekas di sana. Ia seorang ratu. Pagi tadi sebuah negeri menahan napas ketika ia bicara. “Kularang. Kamu dengar? Aku ratu di … kularang kamu. Tolong. Tolong jangan. Biar aku saja, aku memang sudah harus—”

“Kamu melarangku,” kata Ysolde.

Ia mengulanginya tanpa suara. Di matanya yang merah ada sesuatu yang hampir menyerupai rasa ingin tahu.

“Orang memohon kepadaku supaya *mereka* yang diselamatkan,” katanya. “Selalu. Yang terbalik baru sekali ini.” Ibu jarinya masih di pipi Isaura, dingin, dan mengusap sesuatu di sana, darah atau salju. “Mereka membesarkanmu untuk disembelih, dan kamu berterima kasih. Begini rupanya takhta itu sekarang.” Ia berdiri. Dari bawah, dengan api merunduk di sekelilingnya dan kain kafan jatuh dari bahunya, ia tampak sangat tinggi. “Kalau aku yang duduk di sana, tidak akan ada yang berani mengasah pisau. Tidur. Besok kamu boleh marah.”

“Jangan,” kata Isaura lagi. Ia tidak yakin kata itu sampai ke luar mulutnya.

Yang terakhir dilihat Isaura adalah tangan yang basah oleh darahnya itu diletakkan di dada si tukang kebun, terbuka, hampir sopan, dan bola mata laki-laki itu. Warnanya biru. Sesudah itu langit-langit gua turun dengan lembut, dan nyanyian anak-anak itu mulai lagi, sedikit lebih keras, dan sakitnya diangkat dari sisi tubuhnya dengan hati-hati sekali. Tidak seluruhnya; yang tertinggal hanya sebaris perih. Rasanya nyaman sekali. Ia akan mengingat bahwa rasanya nyaman, dan tidak akan memaafkan dirinya untuk itu.

* * *

Suara-suara. Obor. Sesuatu yang kasar dan hangat diselimutkan ke atasnya, berbau keringat orang lain dan salju. Jubah imam.

“Kakak yang satu lagi juga tidur?” Itu Wren. Suaranya aneh dan datar.

“Dia juga tidur.”

“Bohong.”

“Iya,” kata Ysolde.

Hening. Isaura mencoba membuka mata dan mendapatkan segaris cahaya, dan di dalam segaris itu dua sosok duduk berdampingan di lantai, bersandar pada peti, yang besar dan yang kecil. Yang besar memeluk lututnya sendiri dekat sekali dengan obor. Kakinya yang bersepatu laki-laki tampak konyol. Yang kecil sedang memegang sesuatu, membaliknya di telapak tangan; sebuah kancing, barangkali dari jubah itu.

“Aku lihat semuanya,” kata Wren.

“Seharusnya kamu tutup mata.”

“Kakak tidak menyuruh.”

Jeda. “Tidak,” Ysolde mengakui. “Lain kali kusuruh.” Bunyi hidung disedot; Isaura tidak tahu siapa. “Kamu tidak menangis.”

“Sudah tadi. Waktu Kakak sibuk.” Wren berpikir. “Kakak yang ini bakal bangun, kan? Yang ini tidak bohong?”

“Yang ini kularang mati,” kata Ysolde. “Dia dengar sendiri.”

Kancing itu dibalik, dibalik lagi. Salju berbisik di luar. Di dinding, bayangan yang besar duduk memeluk lutut, dan Isaura memperhatikannya dengan sisa pikirannya yang terakhir, menunggu apakah bayangan itu akan terlambat, dan tertidur sebelum tahu.

“Kak Merah,” kata Wren. “Kakak orang baik, ya?”

Lama sekali tidak ada jawaban. Ysolde sungguh-sungguh memikirkannya; terdengar dari napasnya. Barangkali sudah lama tidak ada yang bertanya kepadanya, dan ia ingin memberi jawaban yang benar.

“Tidak,” katanya. “Tapi aku di pihakmu malam ini.”`
},
{
  id: "b06", label: "Bab 6", title: "Peti yang Kosong",
  scene: "assets/images/scenes/s06.webp", mood: "cave", ambient: ["cave", "drip"], music: "theme",
  text: `*Osk Hallam, tukang kebun biara. Menamai semua labunya, dan tidak pernah mau memakannya.*

Cassian naik sendirian. Ia mengatakan kepada para imam bahwa itu untuk berdoa, dan mereka percaya, sebab wajahnya kelihatan seperti orang yang perlu berdoa.

Jalan itu lebih curam daripada yang ia ingat. Dua puluh tahun lalu ia menempuhnya naik turun tiga kali dalam satu malam, sekali di antaranya sambil menarik gerobak, dan tidak ingat pernah kehabisan napas. Kali terakhir ia ke sini tiga tahun lalu. Waktu itu ia membawa pisau kecil dan sebuah harapan, dan pulang tanpa membawa yang kedua.

Sekarang fajar baru saja menyentuh salju, dan di sepanjang batu di sebelah kanannya ada bekas tangan. Ia tidak menyentuhnya. Ia menghitungnya, karena begitulah ia, dan setiap kali bekas itu lebih rendah daripada yang sebelumnya ia tahu bahwa Isaura jatuh di sana.

*Aku yang membuat itu. Aku mengasahnya dua malam.*

Di dekat puncak, bekas tangan yang kecil muncul di sebelah yang besar.

Ia berhenti cukup lama di situ. Angin menarik-narik jubahnya. Di bawah, Sicklemere sekecil kotak kayu, dan di dalamnya tiga puluh orang laki-laki sedang menunggu Pemegang Sabit turun dan mengatakan apa yang harus mereka lakukan. Mereka selalu menunggunya mengatakan itu. Ia punya suara yang membuat orang merasa segalanya sudah dipikirkan.

Lalu ia melihat bahwa salju di ambang gua terinjak-injak, dan bahwa jejak yang keluar dari sana tidak sama dengan jejak yang masuk.

Tiga pasang. Satu telanjang, dibungkus kain. Satu kecil. Satu lagi sepatu biara, besar, ditarik-tarik seperti orang memakai perahu.

Cassian berpegangan pada batu.

Barangkali selama beberapa saat ia berpikir untuk turun lagi. Ia kelak tidak bisa bersumpah bahwa itu tidak terjadi. Kemudian ia menunduk di bawah ambang yang rendah dan masuk.

Bruder Osk terbaring dekat dinding dengan mata terbuka. Lengannya terbelah dari siku ke pergelangan, dan di bawah rusuk kirinya ada sebuah luka panjang yang dikenal Cassian sampai ke ujung-ujungnya, sebab tangannya sendiri yang membuatnya, kemarin, di tubuh orang lain. Sesobek kain putih tersampir di dadanya; ada yang mencoba menutupinya, dan kainnya terlalu pendek. Tidak ada darah di lantai di bawahnya. Lukanya bersih, seperti dipindahkan dengan sangat rapi dari satu halaman ke halaman lain.

Yang seorang lagi, Bruder Hale, baru dua puluh tahun, berbaring miring seperti sedang tidur. Kaus kakinya berlubang di jempol.

Osk menamai labu-labunya. Yang paling besar tahun lalu bernama Bapa Cassian, dan seluruh dapur menahan tawa selama seminggu.

Cassian menutupkan mata Osk. Ia melakukannya dulu, sebelum melihat yang lain. Itu satu-satunya keberanian yang ia punya pagi itu, menunda.

Baru sesudahnya ia mengangkat lampu.

Tutup peti tergeletak terbalik. Kain pengganjal berserakan. Lilin itu masih di dalam, rebah di sudut, sumbunya masih putih. Bau cengkih naik dari kayu yang kosong itu dan menerjangnya. Dua puluh tahun itu tidak ada; ia berdiri di sini dengan tangan yang baru saja terbakar, memegang buku yang tidak bisa ia baca, dan seseorang sedang mengomeli rambut yang kusut.

Peti itu kosong.

Ia menurunkan lampu ke dalamnya, sebab ia orang yang memeriksa. Kain alas itu masih menyimpan dua lekukan, berdampingan. Yang satu masih segar; kainnya kusut, dan di tepinya ada garam yang rontok, dan sehelai rambut hitam yang panjang. Yang satunya lagi halus seluruhnya. Tidak ada kerut, tidak ada serat baju, tidak ada tulang. Ia menyentuhnya. Kain di situ lebih dingin daripada batunya. Siapa pun yang pernah berbaring di sana tidak pernah keluar, dan juga tidak ada di dalam.

Ia memanggil sebuah nama.

Ia memanggilnya pelan, lalu sekali lagi, lebih keras, ke sudut-sudut gua. Sudah dua puluh tahun ia tidak mengucapkannya. Ia terkejut karena mulutnya masih tahu bentuknya, dan karena nama itu masih begitu pas di lidah. Kebanyakan orang yang ia kenal, kalau nama itu diteriakkan di muka mereka, hanya akan menatapnya dengan sopan. Telapak tangannya berdenyut.

Tidak ada yang keluar dari sudut mana pun. Ia hampir berterima kasih.

* * *

Ia berlutut di samping peti. Lututnya berbunyi. Di depannya, di lantai, sepasang sepatu berdiri dengan tumit rapat. Debu di atasnya tidak terusik, dan itu yang akhirnya mengalahkannya.

“Kakak Ipar,” katanya, “maafkan aku.”

Suaranya terdengar bodoh di ruangan itu. Ia menunggu, dengan kepala miring. Tidak ada jawaban yang bisa ia dengar. Tidak pernah ada. Bertahun-tahun ia bertanya kepada satu-satunya orang lain yang tahu, apakah pernah terdengar sesuatu dari dalam sini, dan jawabannya selalu sama: *tidak ada apa-apa di sana, Cass. Cuma kayu.*

Barangkali memang tinggal kayu. Kayu yang menutup dengan cara yang tidak bisa dilakukan kayu, tetapi tanpa siapa-siapa lagi di dalamnya yang bisa ditanyai. Barangkali yang mereka lakukan malam itu dahulu hanyalah mengubur seorang perempuan hidup-hidup karena ia memintanya dengan begitu tenang.

“Aku tidak tahu apa Kakak masih ada,” katanya kepada bagian dalam peti yang gelap itu. “Aku tidak pernah tahu. Kalau masih ada, Kakak pasti sudah lihat. Dia keluar. Dia sudah keluar dan dia membawa mereka berdua. Aku tidak ….” Ia mengusap wajahnya. “Kakak menyuruhku menjaga. Tidak cuma janji, kata Kakak. Lihat sendiri. Aku melihat, setiap hari. Aku memasak sup. Dia tidak suka wortel. Aku ajari dia membaca rumput. Dua puluh tahun aku melihatnya setiap hari, dan kemarin aku menaruh pisau di lehernya, dan dia bilang padaku tidak apa-apa.”

Ia harus berhenti.

“Dia mengatakannya persis seperti kakaknya,” kata Cassian.

Angin masuk, dan sebutir debu berputar di atas sepatu itu, dan turun lagi. Di dinding, goresan-goresan itu berbaris dengan sabar menuju ujungnya. Ia tidak perlu mendekatkan lampu. Yang paling bawah, yang miring, yang disilang dengan begitu marah sampai batunya rompal, adalah buatannya. Ia memunggunginya.

Ada satu hal yang bisa ia lakukan, tiga tahun lalu. Satu hal kecil. Ia hanya perlu mengetuk satu pintu di Istana Velmarch dan mengucapkan beberapa kalimat, dan orang di balik pintu itu akan bertanya untuk siapa. Dan ia harus menjawab.

Maka ia turun gunung, dan tidak mengetuk, dan menunggu tahun kedua. Lalu tahun ketiga.

Ia selalu mengira kesalahan besar akan terasa besar ketika sedang dilakukan. Kenyataannya yang ini terasa seperti kehati-hatian.

Tutup peti itu masih terbalik di lantai. Cassian berjongkok, menyelipkan jarinya di bawah tepinya, dan membaliknya supaya ukiran gandumnya menghadap ke atas lagi. Berat sekali. Ia tidak tahu kenapa ia melakukannya.

Dua puluh tahun lalu, dari luar, ia melihat sambungan kayu ini menutup sendiri seperti luka yang sembuh terlalu cepat. Kakaknya mencobanya dengan ujung pedang, sekali, untuk memastikan, dan pedang itu tergelincir. Tiga tahun lalu kuku Cassian sendiri masih tidak menemukan tempat untuk masuk. Sekarang tutup itu tutup biasa. Orang bisa mengangkatnya, kalau punggungnya kuat.

Ada darah di ukirannya. Sudah cokelat. Ia mengikuti jalannya dengan mata, dari bulir ke tangkai, dari tangkai ke daun, sampai ke tepi retakan. Ia tahu darah siapa itu. *Bukan begini seharusnya*, pikirnya, dan ia memeriksa pikiran itu dari segala sisi, dan tidak menemukan di mana salahnya.

Di sepanjang kayu itu menganga retakan selebar dua jari, dan tiga tahun lalu, ketika terakhir kali ia melihatnya, retakan itu cuma sehelai rambut.

Ia menaruh kedua sepatu itu di tempatnya. Ia memang tidak pernah memindahkannya; ia hanya memeriksa apakah masih rapat.

* * *

“Ratunya harus dibawa kembali sebelum tanah terjaga sepenuhnya,” kata Bruder Ansgar, dan dua puluh orang menggumamkan persetujuan.

Mereka berkumpul di ruang makan, sebab ruang doa terlalu dingin. Di dinding tergantung satu-satunya hiasan yang dimiliki Sicklemere, sebuah kain sulaman tua yang memperlihatkan Raja Orrin berbaring di atas batu dengan wajah gembira. Cassian duduk di bawahnya.

Dua tubuh yang ia bawa turun sudah dimandikan. Ia berkata mereka terpeleset di tebing dalam gelap. Ia mengatakannya dengan suaranya yang bagus itu, dan melihat Ansgar, yang membantu memandikan Osk dan melihat lukanya, membuka mulut, lalu menutupnya.

Pada saat itulah, pikir Cassian, sesuatu mulai berjalan ke arahnya, dan ia tidak akan bisa menyuruhnya kembali.

“Dibawa hidup-hidup,” katanya.

“Tentu hidup-hidup. Kalau tidak hidup, mana bisa—”

“Keduanya. Hidup, tidak luka, tidak diikat. Mereka dibawa kepadaku, bukan ke Batu.” Ia melihat berkeliling. “Orang ketiga yang bersama mereka jangan didekati. Kalau kalian melihat orang ketiga, kalian mundur.”

“Orang ketiga siapa, Bapa?”

Di ujung meja, Anselm Vey mengangkat kepala dari buku catatan. Jari-jarinya yang bertinta berhenti.

“Penyelundup,” kata Cassian. “Perempuan. Berbahaya. Dia mengenal gunung ini.”

“Seorang penyelundup membunuh dua Bruder kita dengan apa, kalau boleh tahu?” tanya Ansgar.

“Kataku tadi mereka terpeleset.”

“Iya,” kata Ansgar. “Kata Bapa tadi.”

Enam orang mengajukan diri, dan Cassian memandangi mereka, pemburu-pemburu dari dusun di bawah, orang-orang awam yang hidup dari dapur biara, dengan busur di punggung dan pipi yang cekung. Dua di antaranya masih berbau asap halaman istana, dari antrean minggu lalu. Mereka mencintai ratu mereka. Mereka akan memperlakukannya dengan sopan. Ia mencari alasan untuk menahan mereka, alasan apa saja, tetapi semua alasan yang ada berujung pada nama itu, dan pada pertanyaan *sejak kapan Bapa tahu*.

Ia memikirkan apa yang terjadi kalau ia mengatakannya. Tiga puluh laki-laki akan menatapnya. Nama itu akan keluar dari mulutnya dan melayang di ruang makan ini tanpa hinggap pada siapa pun, dan mereka akan mengira ia gila.

Kemudian, pelan-pelan, sebagian dari mereka akan mulai percaya, dan itu lebih buruk. Sebelum matahari terbenam berita itu akan sampai ke setiap desa di lembah, tentang yang bangun, dan dosa siapa, dan sudah berapa lama didiamkan. Orang yang lapar tiga tahun akan ingin tahu kepada siapa harus marah. Mereka akan membakar biara ini, dan tidak salah.

“Hati-hati,” katanya kepada mereka. Suaranya mantap. “Kalau ragu, pulang.”

Salah seorang dari mereka, yang paling muda, tersenyum dan mencium cincin Cassian.

Kemudian ia turun ke ruang bawah untuk melihat tahanannya.

Joss Arden duduk di atas jerami dengan punggung ke dinding dan sebelah kaki terjulur. Seseorang telah membalut pahanya, tidak rapi. Sebelah matanya tertutup oleh bengkak. Ia melihat Cassian masuk, melihat lampunya, lalu mencari-cari di wajahnya. Cassian tahu kapan Joss menemukan apa yang dicarinya, karena bahu anak itu turun.

“Mereka lolos,” kata Joss.

“Mereka lolos.”

“Bagus.” Ia menyandarkan kepalanya ke batu. “Bapa kelihatan parah, kalau boleh saya bilang. Tadinya saya mau meludahi Bapa. Saya sudah mengumpulkan ludahnya dari subuh. Sekarang rasanya kayak meludahi jemuran.”

Cassian menaruh lampu di lantai. Ia mengenal anak ini sejak umur lima belas, dan pernah, bertahun-tahun lalu, menulis surat kepada kepala pengawal supaya tidak memecatnya. Ia ingin berkata sesuatu tentang itu. Yang ia katakan, “Kakimu tidak kena tulang. Bisa dipakai jalan dalam seminggu. Dua minggu kalau mau benar.”

“Kenapa Bapa memberi tahu saya?”

Kunci sel itu besi, sepanjang telapak tangan, dan biasanya digantung di paku di ujung lorong. Cassian memegangnya. Ia berdiri di depan jeruji beberapa lama. Kemudian ia menaruh kunci itu di lantai, di sebelah lampu, sebagaimana orang yang sudah tua dan lelah menaruh sesuatu untuk membetulkan ikat pinggangnya. Ia membetulkan ikat pinggangnya. Ia mengambil lampunya.

“Penjaga malam tidur seperti batu,” katanya kepada dinding. “Selalu begitu. Sudah kutegur.”

Lorong itu gelap sekali sesudah ia pergi membawa cahaya. Dalam gelap terdengar bunyi jerami, dan napas orang yang menahan sakit, dan kemudian suara Joss, tidak keras.

“Dia percaya sama Bapa,” katanya. “Lebih daripada sama saya. Lebih daripada sama siapa pun. Saya cuma mau Bapa tahu.”

Cassian sudah tahu. Ia menaiki tangga itu dengan satu tangan di dinding.

* * *

Kurirnya datang menjelang sore, seorang gadis berpakaian pesisir dengan perak garam di telinganya. Ia tidak mau masuk. Ia tidak berlutut juga. Ia menyerahkan surat itu kepada Cassian di gerbang dan menunggu dengan tangan di belakang punggung, menatap tepat ke arahnya.

“Nyonya Adela ada di penginapan di bawah,” katanya. “Beliau berkuda empat hari. Dua kuda mati. Beliau diberi tahu bahwa anaknya sudah tidak ada sejak kemarin, dan bahwa anaknya lolos, dan bahwa tidak seorang pun di biara ini bisa menjelaskan dari apa.” Jeda. “Beliau tidak mau naik ke sini. Katanya, kalau beliau naik, akan ada yang mati, dan beliau butuh Tuan hidup dulu.”

Adela ada di sana, di bawah, di balik salah satu dari jendela-jendela kecil itu. Cassian memandangi atap penginapan. Dulu mereka menikah pada hari yang berangin seperti ini, topi Cassian terbang, dan Adela yang mengejarnya, dengan gaun terangkat sampai lutut, tertawa keras sekali di depan seluruh keluarga Orsolan.

“Bilang padanya Wren selamat. Bilang aku sudah mengirim orang.”

“Baca suratnya, Tuan.”

Ia mengenal tulisan itu. Dulu tulisan itu mengiriminya daftar belanja, lelucon tentang ipar-iparnya, dan sekali, pada musim dingin sesudah Wren lahir, selembar kertas yang isinya hanya: *Dia punya hidungmu. Aku menuntut ganti rugi.* Adela Orsolan selalu menekan penanya terlalu keras. Di kertas ini penanya sampai tembus.

*Kau menaruh anak kita di altar.*

Tidak ada salam, tidak ada tanda tangan. Cassian membaliknya, sebab orang selalu membalik surat, tetapi di belakangnya hanya ada bekas huruf-huruf itu, menonjol, terbalik, bisa diraba dengan jari.

“Ada jawaban, Tuan?” tanya si kurir.

Ada. Cassian sudah menyusunnya selama tiga tahun, angka demi angka, dan setiap barisnya benar. Ia melihat gadis itu. Anting-antingnya bergoyang ditiup angin.

“Tidak,” kata Cassian.

Ia menunggu sampai malam. Ia pergi ke arsip pada jam ketika Anselm Vey makan, mengunci pintunya, dan tahu persis ke rak mana ia harus berjalan. Buku tamu biara, lima belas jilid. Di dalamnya, setiap tahun, pada hari yang hampir sama, terselip selembar catatan pendek dari kepala biara yang lama: *Baginda datang tanpa iringan. Naik sendiri. Turun sendiri.* Sejak tahun kesepuluh ditambah: *Harus dipapah.*

Tulisan kepala biara itu bundar dan jujur. Orangnya sudah mati, dan mati tanpa pernah bertanya untuk apa seorang raja berjalan sendirian ke gua yang tidak punya nama di peta. Ordo ini penuh orang yang tidak bertanya. Dulu Cassian menganggapnya kebajikan.

Cassian mencabut kelima belas lembar itu. Ia melihat bahwa debu di rak itu sudah terganggu, dan bahwa seseorang telah mengembalikan buku-bukunya dalam urutan yang terlalu rapi. Ia memikirkannya sebentar. Ia terlalu lelah untuk memikirkannya lama.

Tungku di kamarnya kecil. Kertas-kertas itu terbakar dengan baik.

Yang terakhir di tangannya bukan catatan. Selembar surat, tebal, dilipat empat, segelnya sudah rusak. Ia menemukannya di bawah bantal kakaknya pada pagi sesudah Halvard mati, dan membukanya sebelum tubuh itu dingin, sebab ia takut akan isinya, dan isinya persis seperti yang ia takutkan. Di luarnya tertulis satu nama, dan bukan namanya. Empat tahun surat itu menemaninya. Ada malam-malam ketika ia sudah sampai di depan pintu kamar pemiliknya, dengan surat itu di dalam lengan baju dan semangkuk sup di tangan. Ia selalu menyerahkan supnya.

Ia memegangnya di atas api sampai tepinya mulai menghangat.

Lalu ia menariknya kembali, menyimpannya di balik jubah, dan membuka jendela supaya asapnya keluar. Malam itu cerah. Asap itu naik lurus dan putih di atas atap Sicklemere, tanpa angin, tinggi sekali, dan siapa pun yang malam itu sedang berada di Celah Orrin, dan menoleh, tentu bisa melihatnya.`
},
{
  id: "b07", label: "Bab 7", title: "Kepangan",
  scene: "assets/images/scenes/s07.webp", mood: "snow", ambient: ["wind"], music: "theme",
  text: `*Hale Dunn, imam muda. Sebelum masuk ke gua, ia mengetuk batu dua kali, seperti orang bertamu.*

“Ini salahmu,” kata Ysolde.

“Saljunya?”

“Negerinya.” Ia berhenti untuk menarik kakinya keluar dari salju, dan kakinya keluar tanpa sepatu. Ia memandangi lubang itu, lalu memandangi Isaura, dan menunggu. “Di bawah orang yang tahu caranya, musim semi itu musim semi. Ambilkan.”

“Ambil sendiri.”

Keheningan yang mengikuti jawaban itu begitu tulus sampai Wren menoleh. Ysolde tidak marah. Ia tampak seperti orang yang menarik lonceng untuk memanggil pelayan dan mendengar tali itu putus.

Pada akhirnya Isaura memungut sepatu itu juga, karena mereka tidak punya waktu sampai sore, dan mengetukkannya ke batu. Sepatu itu bisa memuat dua kaki Ysolde sekaligus. Mereka sudah menyumpalnya dengan sobekan kain pemakaman, dan sejak pagi sobekan itu keluar sedikit demi sedikit lewat tumit, sehingga di belakang mereka, selain tiga jalur jejak yang bisa dibaca orang buta, tertinggal juga serpih-serpih putih.

“Ada sepatu lain di gua itu,” kata Isaura. “Ukuranmu.”

Ysolde sedang menggosok lengannya dengan segenggam salju. Ia melakukannya sejak kemarin, setiap kali mereka berhenti. Garam itu masih keluar juga, dari lipatan siku, dari belakang telinga, dari kerutan di pergelangan, dan membuat kulitnya merah dan gatal. Siku Isaura ikut gatal. Garis abu di dahi Ysolde sudah pudar sedikit, tetapi belum hilang. Di belakangnya, kalau angin berbalik, tercium bau rumah duka.

“Yang itu bukan untukku.”

“Lalu untuk siapa?”

“Berikan,” kata Ysolde. Ia mengulurkan kakinya, bukan tangannya. Ketika Isaura hanya memandanginya, ia mengambil sepatu itu dan memakainya sendiri, dengan wajah orang yang mencatat sebuah pelanggaran untuk dibicarakan nanti.

Celah Orrin bukan jalan. Tempat itu hanya sebuah kelalaian di antara dua gunung, yang bisa dilewati angin dan domba. Kata orang, Raja Orrin pernah melintasinya sendirian untuk mendengarkan tanah. Kalau benar begitu, pikir Isaura, dia pasti pakai baju yang lebih tebal.

Isaura mengenakan jubah imam yang lebih tua itu, dan sewaktu memakainya ia tidak melihat ke bagian lengannya. Di bawah jubah itu, di sisi kirinya, tempat luka yang seharusnya sudah membunuhnya, ada garis merah jambu yang mengencang setiap kali ia menarik napas dalam. Lengannya juga begitu. Ia sudah memeriksanya semalam, dalam gelap, dengan ujung jari. Bagian tubuh itu sembuh. Ia tahu ke mana lukanya pergi, dan ia memakai baju orang itu.

Ini hari kedua. Kemarin mereka tidak banyak bicara. Kemarin, sebelum terang, Isaura terbangun di lantai gua dengan jubah berbau orang asing di atasnya, melihat dua tubuh yang sudah ditutupi seadanya oleh Wren dengan sisa kain, dan berkata, “Kita pergi,” dan Ysolde berkata, “Akhirnya ada yang masuk akal.” Hanya itu. Isaura tidak mengucapkan terima kasih. Ia sudah memikirkannya sepanjang hari, sebagaimana orang memikirkan kerikil di dalam sepatu, apakah orang boleh berutang nyawa pada sesuatu yang tidak ia minta.

“Aku lapar,” kata Wren. Ia berjalan di tengah dengan Buku Nama terikat di punggung memakai tali pinggang imam, tenggelam sampai ke mata kaki di dalam mantel Bruder yang besar. Di atas kepalanya bertengger sebuah topi rajut yang terlalu besar juga. “Kakak lapar tidak? Kak Merah lapar tidak? Kalau di dalam peti makannya apa?”

“Nama,” kata Ysolde. “Aku mengingat nama-nama orang yang menutup peti itu. Satu-satu. Dari yang paling dulu mati.”

“Itu kenyang?”

“Belum.”

“Kak Merah tidak ingat namaku, ya? Aku juga tidak ingat nama Kakak. Jadi kita impas. Tadi pagi aku ingat, terus hilang lagi. Kayak mimpi. Bisa ya, kayak gitu?”

Ysolde berjalan beberapa langkah tanpa menjawab. “Bisa,” katanya. Lalu, dengan nada yang dipakai orang untuk memberikan sebidang tanah, “Kamu Tikus. Kamu mengumpulkan sampah dan mencicit terus. Kalau ada yang bertanya kamu milik siapa, bilang milikku.”

Wren menimbang nama itu, dan Isaura melihat dari cara topinya bergerak bahwa ia sangat senang.

Isaura sendiri mendapati sesuatu yang aneh pagi itu. Ia bisa menyebutkan nama gadis itu kapan saja. Ysolde. Tidak sulit sama sekali. Barangkali Wren memang terlalu lelah.

“Ratu Kebun Apel,” kata Ysolde dari depan. “Kamu melambat.”

“Aku menutup jejak.”

“Aku tidak menyuruhmu.”

“Memang tidak. Kamu tidak perhatikan, karena dari tadi kamu di depan dan memberi perintah kepada gunung.” Isaura menyeret ujung jubah itu sekali lagi melintasi salju, dan meluruskan punggungnya. “Dan negeri ini diurus dengan benar. Tiga tahun panen gagal, dan tidak ada satu kota pun yang membakar lumbungnya. Tahun kedua, waktu Hesper Lorne menimbun, aku yang datang ke rumahnya dan duduk di depan pintunya sampai dia malu. Empat jam. Di bawah matahari. Jadi kalau kamu mau menghina cuaca, silakan. Kalau mau menghina pekerjaanku, belajar dulu.”

Ysolde menoleh. Rambutnya sudah lepas dari kepangannya sejak kemarin; pita itu terikat di pergelangan tangannya, dan ia tidak pernah berkata kenapa ia menyimpannya. Alisnya naik.

“Empat jam di depan pintunya,” ulangnya. “Aku akan masuk, duduk di kursinya, dan menyuruhnya menghitung karung-karung itu keras-keras di depan anak-anaknya. Sepuluh menit. Dan dia tidak akan menimbun lagi seumur hidupnya.”

“Karena takut.”

“Karena tahu siapa yang memerintah.”

“Aku pulang membawa delapan ratus karung,” kata Isaura, “dan dia masih mengirimiku apel setiap tahun. Awas, di depanmu lubang.”

“Jangan mengalihkan—”

Ysolde lenyap sampai ke pinggang.

Ia tidak menjerit. Dari dalam salju itu, dengan kedua lengan terentang di permukaan dan kerah jubah naik sampai ke telinga, ia memandang lurus ke depan. Tidak ada yang berubah di wajahnya. Seseorang bisa saja melukisnya begitu dan menggantungnya di Balai.

“Lubang,” kata Isaura kepada Wren, menunjuk. “Itu contohnya.”

Wren tertawa sampai harus duduk.

“Kalau sudah selesai,” kata Ysolde kepada cakrawala, “kalian boleh mengangkatku.”

* * *

Menjelang sore tidak ada yang tertawa.

Mereka berjalan di lereng yang terbuka, dan angin datang dari samping dengan butiran es di dalamnya. Dari biara sampai ke sini mereka hanya makan dua potong keju dari saku Bruder yang muda dan segenggam jelai mentah. Kaki Isaura sudah tahu cara berjalan tanpa dia. Itu bahaya yang lain, karena pikirannya jadi punya waktu.

Ia terus mendengar suara itu. Bukan nyanyian anak-anak; yang itu tidak kembali. Tangisan di bawah batu. Ratusan orang yang sudah memaafkan sebelum diminta. Berapa hari lagi gandum di Lumbung Agung? Pagi itu ia seharusnya sudah mati, dan musim semi seharusnya mulai dari dadanya, dan yang terjadi adalah ia berjalan kaki menjauhi mereka sambil kenyang oleh keju milik orang yang mati demi menyuruhnya pulang.

“Kalau mereka tidak panen,” katanya, tidak kepada siapa-siapa, “itu karena aku.”

“Kalau siapa?”

“Mereka semua. Kamu tidak mendengarnya. Kamu masih di dalam peti. Mereka datang dari seluruh lembah. Mereka menangis waktu aku pergi.”

“Tentu saja mereka menangis,” kata Ysolde. “Menangis itu murah.”

Angin mengisi jeda di antara mereka. Ysolde berjalan dengan dagu masuk ke kerah dan kedua tangan di ketiak, bicara kepada salju di depan kakinya.

“Coba pikir. Berapa orang di sana? Lima ratus? Berapa yang bilang ‘berhenti’?”

Isaura tidak menjawab.

“Tidak ada satu pun. Mereka datang pagi-pagi, dapat tempat yang bagus, dan menonton. Tanganmu diciumi dulu, pasti.” Suaranya datar. Ia tidak sedang mengejek, dan itu lebih buruk. “Mereka mencintaimu. Aku percaya. Orang juga mencintai sapinya. Diberi nama, dikalungi bunga, dituntun baik-baik ke belakang rumah.”

“Mereka lapar.”

“Aku pernah melihat orang lapar. Mereka merangkak, mereka mencuri, mereka menggigit. Mereka tidak antre.” Ysolde menendang bongkah es dari jalannya. “Yang antre itu orang yang sudah tahu bukan giliran mereka. Dan kamu membiarkannya. Kamu punya penjaga, punya tembok, punya empat ratus tahun nama di belakangmu, dan kamu berbaring. Tahu berapa orang yang mau membunuh untuk duduk di kursimu?”

“Berapa?”

Ysolde tidak menjawab yang itu.

“Kamu tidak kenal mereka,” kata Isaura. Suaranya naik, dan angin mengambilnya. “Kamu tidak tahu apa-apa. Ada ibu yang meminta maaf padaku. Dia berlutut dan minta maaf karena dia *berharap*, dan anaknya sudah mati, dan dia tidak menginginkan apa-apa lagi buat dirinya sendiri. Kamu tahu rasanya jadi orang yang—”

“Dan sesudah minta maaf,” kata Ysolde, “dia pulang?”

Ya. Ibu itu mencium tangannya di buku jari kedua, mengangguk berkali-kali, lalu pulang.

Isaura berjalan terus. Ia mencari jawaban, dan menemukan beberapa, semuanya bagus, semuanya pernah ia ucapkan di depan Dewan. Kata-kata itu menyakitkan bukan karena bohong. Ia sudah terbiasa dengan kebohongan. Ia hanya ingat malam-malam ketika ia duduk menunggu seseorang datang dan berkata *jangan*. Gadis yang bangun dari peti ini, yang tidak punya hati nurani dan memakai sepatu orang mati, telah menemukannya dalam dua hari dan menekannya dengan ibu jari.

“Kamu mengatakannya supaya aku berhenti merasa bersalah,” kata Isaura kemudian. “Atau supaya sakit?”

Ysolde sungguh memikirkannya.

“Dua-duanya bisa, kan?” katanya.

Mereka melewati sebuah tiang batu yang separuh terkubur, tanda batas tua, dengan ukiran yang sudah dimakan angin. Isaura menepuknya sekali sewaktu lewat, seperti yang diajarkan ayahnya. Ayah melakukannya pada setiap tiang batas, tanpa pernah menjelaskan kenapa. Di belakangnya ia mendengar tepukan kedua, ringan, di batu yang sama. Ketika ia menoleh, Ysolde sedang melihat ke arah lain.

* * *

Malam itu mereka menemukan ceruk di bawah batu yang menjorok, cukup dalam untuk tiga orang kalau tidak ada yang bernapas terlalu lebar. Ada bekas perapian gembala, dan setumpuk kecil kayu yang ditinggalkan entah siapa untuk entah siapa. Orang Skarne selalu meninggalkan kayu, kata Isaura. Ysolde berkata itu kebodohan yang menguntungkan. Wren sudah tertidur sebelum nyala pertama jadi, terbungkus mantel itu seperti roti, dengan tangan masih menggenggam kancing.

Isaura memeriksa kakinya sebentar. Jempolnya sudah berwarna lagi. Ia menarik topi Wren ke bawah menutupi telinga.

Sup mereka malam itu adalah salju cair dengan segenggam jelai. Isaura membaginya ke dalam tiga mangkuk kulit. Yang paling banyak untuk Wren, disisihkan, supaya ada saat ia bangun. Ysolde mengambil bagiannya dan meminumnya dalam tiga teguk, lalu duduk sedekat mungkin dengan api, begitu dekat sampai ujung jubahnya berasap.

“Rambutmu menjijikkan,” katanya tiba-tiba.

Isaura meraba kepalanya. Mahkota gandum sudah lama ia lepaskan dan ia simpan di dalam kantong. Tetapi di belakang telinga dan di tengkuk, tempat darah merembes ketika ia berbaring di atas peti, rambutnya sudah membatu.

“Terima kasih.”

“Aku harus melihatnya terus dari belakang. Bergerak-gerak seperti papan.” Ysolde menepuk tanah di depan lututnya. “Sini.”

“Untuk apa?”

“Kalau aku mau mencekikmu, aku yang mati. Kamu pakai otak sedikit. *Sini*.”

Isaura terlalu lelah untuk mencari alasan. Ia bergeser dan duduk membelakangi gadis itu, menghadap ke api. Tangan yang dingin itu mendarat di kepalanya tanpa permisi. Ia menegang. Ia memikirkan bola mata biru, dan seseorang yang jatuh di tengah kalimat tentang kue. Lalu tangan itu mencelup ke sisa air hangat dan mulai bekerja.

“Ada rantingnya. Kamu memakai mahkota di atas *ini*.” Jari-jari itu memisahkan helai dari helai, meremas, membilas. “Siapa yang mengurus rambutmu di istana? Sebutkan namanya. Orang itu akan kusuruh mencabuti rambutnya sendiri, satu-satu, dan menghitungnya. Diam. Jangan gerak-gerak.”

“Kamu yang menarik.”

“Aku tidak menarik, kepalamu yang bergerak.” Sebuah simpul. Ysolde berdecak, dan berhenti menarik, dan mengurainya dengan ujung kuku. Ia sabar sekali untuk seseorang yang mengumpat sebanyak itu. “Rambut begini memang susah. Halus, licin, dan ujungnya cepat kusut. Kalau disisir dari atas putus. Harus dari ujung dulu. Terus pelan-pelan naik.”

Hangat api sampai ke wajah Isaura. Bau cengkih itu dekat sekali sekarang, naik dari pergelangan yang bekerja di dekat pipinya. Seumur hidupnya bau itu berarti seseorang sudah tidak ada. Aneh rasanya mencium bau itu pada tangan yang bergerak, dan yang menjambak.

Di belakangnya suara itu terus berjalan, rendah dan tidak terputus, menjatuhkan hukuman kepada ranting, kepada darah, kepada semua pelayan yang pernah membiarkan seorang ratu keluar pintu dengan rambut begini. Tidak ada satu pun kata yang ramah. Bahu Isaura turun. Ia merasakannya turun, dan sebuah suara kecil yang sangat waras berkata bahwa ia sedang duduk membelakangi sesuatu yang membunuh dua orang kemarin dulu.

Tetapi sudah lama, sudah begitu lama tidak ada orang yang mengurus rambutnya tanpa memanggilnya Yang Mulia. Pelayannya selalu bekerja dalam diam. Mereka takut menarik.

Barangkali pernah ada ibu yang mengomel begini. Isaura mencobanya, sebentar saja, seperti mencoba topi orang lain di depan cermin toko, lalu meletakkannya kembali.

Jari-jari itu mulai membagi rambutnya. Tiga bagian. Kiri, kanan, tarik, rapikan. Letaknya tinggi, di atas, hampir di ubun-ubun, dan Isaura setengah tersenyum karena sudah bertahun-tahun ia tidak dikepang setinggi itu; itu cara mengepang anak-anak, supaya rambutnya tidak masuk ke dalam sup. Ia hendak mengatakannya. Ternyata menyenangkan juga untuk tidak mengatakannya.

Di dalam mantelnya, Wren menggeliat. Dahinya berkerut. Matanya tidak terbuka.

“Kak Isa,” gumamnya. “Dingin.”

Tangan di rambut Isaura berhenti.

Isaura mengulurkan kakinya untuk menarik ujung mantel menutupi bahu Wren. Anak itu mendesah dan tenggelam lagi. Sebatang kayu patah di dalam api. Baru sesudah itu Isaura menyadari bahwa tangan itu belum bergerak, bahwa ketiga bagian rambutnya masih digenggam, tidak ditarik dan tidak dilepas, di titik yang persis sama.

“Kenapa?” tanyanya.

“Berapa umurmu?”

Suaranya biasa saja. Justru itu yang membuat Isaura hendak menoleh, tetapi tangan itu menahan kepalanya tetap menghadap ke depan.

“Dua puluh lima.”

“Kapan?”

“Kapan apanya?”

“Lahirnya.”

“Musim dingin,” kata Isaura. “Awal tahun. Kata orang waktu itu saljunya sampai ke jendela. Kenapa?”

Tidak ada jawaban. Api memakan kayu itu dari tengah ke ujung. Angin bersiul melewati mulut ceruk. Isaura menunggu ejekan berikutnya, sesuatu tentang usia dan uban, dan ejekan itu tidak datang. Yang ia dengar hanya napas. Napas itu tidak beres. Seseorang sedang menariknya lewat mulut, pelan, menahannya, lalu mengeluarkannya sedikit-sedikit.

Lama sekali.

“Kamu lelah,” kata Isaura akhirnya. “Sudah saja. Besok bisa diteruskan.”

“Kepangannya jelek,” kata Ysolde.

Suaranya serak. Barangkali karena asap. Jari-jarinya membuka kepangan itu dari ujung sampai ke pangkal, satu silang demi satu silang, dan meratakan rambutnya dengan telapak tangan. Telapak itu berhenti di ubun-ubun Isaura dan tinggal di situ, ringan sekali, cukup lama untuk mengukur tinggi seorang anak. Kemudian Ysolde mulai lagi dari awal.

Kali ini ia tidak mengomel sama sekali. Ia mengepangnya begitu lambat sampai Isaura tertidur sambil duduk.

* * *

Isaura terbangun karena gelap.

Bukan gelapnya; bunyi di dalamnya. Apinya mati. Salju pasti telah jatuh dari bibir batu tepat ke atasnya, sebab ada bau arang basah, dan tidak ada secercah pun yang tersisa. Dan di sebelahnya ada orang yang tidak bisa bernapas.

Bunyinya pendek-pendek dan kering. Tersangkut di pangkal kerongkongan. Kuku menggaruk batu. Bukan mencari pegangan; menggaruk ke atas, ke langit-langit ceruk yang rendah, berkali-kali di tempat yang sama. Isaura mengulurkan tangan dan menemukan sebuah pergelangan, dingin dan basah. Urat di situ berdetak begitu cepat sampai tidak bisa dihitung. Pada saat yang sama jantungnya sendiri mulai berlari. Ia tidak takut. Itu bukan takutnya. Rasa takut itu masuk dari luar, lewat tangan yang ia genggam, dan duduk di dadanya seperti tamu.

“Hei,” katanya. “Hei. Ini cuma malam.”

Pergelangan itu menyentak. Tidak ada kata-kata. Bunyi garukan itu berlanjut.

“Wren. Batu apinya!”

“Aku cari. Aku cari.” Suara kecil, kental oleh tidur, tetapi tangannya sudah bergerak di antara barang-barang, cepat dan terampil, tangan seorang kolektor. “Ini kancing. Ini siput. Ini … ini dia.”

Cetik. Cetik. Dalam percikan yang ketiga Isaura melihat sekejap wajah Ysolde, putih, dengan mulut terbuka dan mata yang tidak melihat ke mana-mana. Dalam percikan yang kelima lumut kering itu menangkap. Wren melindunginya dengan kedua tangan dan meniup, seperti yang sudah diajarkan Joss kepadanya pada suatu musim panas untuk memanggang ikan. Segaris oranye. Lalu lidah api. Lidah api itu condong ke sebelah kiri, dengan patuh, dan garukan itu berhenti.

Ysolde menarik napas seperti orang yang muncul dari dasar sungai.

Ia duduk tegak dengan punggung menempel ke batu dan kedua tangan di atas lutut. Kuku telunjuknya robek. Isaura merasakan perih yang sama di jarinya sendiri, dan ketika menunduk, ia melihat setitik darah di sana.

Selama beberapa saat tidak seorang pun bergerak. Wren melihat ke Ysolde, lalu ke Isaura, dan Isaura menggeleng kecil. Wren mengangguk. Ia menambahkan sebatang kayu, dan satu lagi, dua kali lebih banyak daripada yang mereka sanggup boroskan, lalu merangkak kembali ke dalam mantelnya. Tetapi kali ini ia berbaring di sisi yang lain, dengan punggung menempel di kaki Ysolde.

“Apinya mati,” kata Ysolde setelah lama. Suaranya sudah rata lagi, suara yang dipakai untuk memarahi juru masak. “Jangan terjadi lagi.”

“Tidak akan,” kata Isaura. “Sudah menyala lagi.”

Mereka tidak membicarakannya lagi, malam itu maupun sesudahnya.

Isaura berbaring dan menarik kerahnya sampai ke hidung. Kepangannya ada di bawah pipi, rapat, licin, tanpa satu helai pun yang keluar. Ia bermimpi tentang sebuah kamar yang tidak ia kenal, dan ia kecil sekali di dalamnya. Pintunya tertutup, tetapi di celah bawahnya ada cahaya kuning, dan sepasang bayangan kaki, dan ia tahu selama kaki itu ada di situ tidak ada yang bisa masuk.

Paginya bagian sup yang disisihkan untuk Wren masih ada, dan mangkuk Isaura sendiri penuh sampai ke tepi, dengan hampir semua jelainya. Mangkuk Ysolde kosong dan kering. Ysolde sedang duduk membelakangi mereka, menyumpal sepatunya.

“Habiskan,” katanya tanpa menoleh. “Aku tidak mau mati karena kamu kurus.”

Isaura baru mengangkat mangkuk itu ketika Wren, yang pergi ke balik batu untuk kencing sambil menyanyikan sesuatu, berhenti bernyanyi.

“Kak,” panggilnya. “Di belakang ada asap.”`
},
{
  id: "b08", label: "Bab 8", title: "Enam Kuburan",
  scene: "assets/images/scenes/s08.webp", mood: "grave", ambient: ["wind"], music: "grief",
  text: `*Willa Stane, pengumpul kayu bakar. Meninggalkan ikatan yang paling kering untuk orang yang datang sesudahnya.*

Mereka hampir berhasil.

Sehari penuh asap di belakang mereka tidak bertambah dekat, dan pada pagi berikutnya hilang sama sekali. Isaura memutuskan untuk menganggapnya kabar baik. Ysolde berkata bahwa orang yang pandai mengejar akan mematikan apinya. Mereka berdebat tentang itu selama hampir satu jam, sambil menggigil, dan yang mengganggu Isaura adalah bahwa pada akhir jam itu ia merasa lebih hangat.

Hari keempat, tengah hari, di sisi jauh Celah Orrin. Lereng sudah mulai turun. Salju menipis, dan di sela-selanya tampak rumput tahun lalu. Di bawah sana, untuk pertama kali, ada sesuatu yang berwarna selain putih, yaitu hutan pinus, dan sebuah lembah sempit dengan benang air di dasarnya. Isaura baru saja mengizinkan dirinya berpikir bahwa mereka selamat ketika sebuah anak panah berdiri di tanah, dua langkah di depan Wren, bergetar.

“Itu supaya Yang Mulia berhenti,” seru seseorang. Suaranya minta maaf. “Kami tidak akan memanah Yang Mulia.”

Enam orang. Mereka keluar dari balik batu-batu di kanan dan kiri jalan dengan hati-hati, dalam setengah lingkaran, selangkah demi selangkah. Bukan imam. Pemburu, dengan mantel kulit domba yang sudah botak di siku, dan wajah yang tulangnya terlihat semua. Pasti mereka berjalan dua malam tanpa tidur. Salah seorang dari mereka, melihat Wren, dengan malu-malu menurunkan kerudungnya, seperti orang masuk ke rumah yang ada anak kecilnya.

“Berdiri di belakangku,” kata Isaura kepada Wren.

Lalu ia membuka kedua tangannya, supaya mereka lihat bahwa tangan itu kosong, dan berjalan maju.

“Aku kenal kamu,” katanya kepada yang paling tua. “Kamu yang datang dari hulu Wend. Tiga hari jalan. Kutanya sudah makan atau belum, dan kamu tidak menjawab.”

Laki-laki tua itu menelan ludah. “Sudah, Yang Mulia. Sesudah itu. Supnya enak.”

“Supnya air.”

“Iya,” katanya. “Tapi hangat.” Matanya sudah berpindah ke belakang Isaura, ke gadis berambut kusut yang berdiri agak jauh, dan ke dahinya. Garis itu sudah pudar setelah empat hari digosok salju. Orang yang seumur itu sudah terlalu sering melihatnya untuk salah mengenali. Tangannya bergerak ke mulutnya sendiri. “Itu abu,” katanya, hampir tanpa suara. “Yang Mulia. Itu abu jenazah.”

Isaura tidak menoleh. Kalau ia menoleh, mereka semua akan melihat ke sana. “Kamu juga kukenal,” katanya kepada yang di sebelahnya, orang yang lebih muda dengan luka di dagu. “Kamu antre di belakang gadis yang giginya hitam. Kamu bilang padaku, *semoga ringan*.”

“Yang Mulia harus ikut kami.” Pemuda itu tidak bisa menatapnya. “Bapa Cassian bilang hidup-hidup. Beliau janji. Yang Mulia tidak akan dibawa ke Batu. Cuma ikut. Tolong. Anak saya ….” Ia berhenti. Mungkin ia sadar ia sedang menyebutkan alasan kepada orang yang sudah hafal semua alasannya.

“Anakmu kenapa?” tanya Isaura.

“Tidak apa-apa, Yang Mulia. Masih hidup. Dua-duanya. Cuma, kalau panennya gagal lagi ….”

“Aku tahu,” kata Isaura. Ia memang tahu. Ia bisa menyebutkan harga jelai di desa pemuda itu.

Ia sudah cukup dekat untuk melihat bekas hangus di pipi mereka karena tidur terlalu rapat dengan api unggun. Ia berhenti pada jarak empat langkah.

“Anak ini,” katanya, dan tangannya menunjuk ke belakang tanpa menoleh, “sembilan tahun. Kalian melihat bajunya waktu kami lari dari batu itu, sebagian dari kalian. Mungkin kalian mengira dia pengiring. Dia bukan pengiring. Ada baskom kedua. Aku melihatnya. Hukumnya meminta dua orang, dan dari dulu begitu, dan tidak ada yang pernah memberi tahu kalian.”

Mereka tidak bergerak. Angin memutar bulu di ekor anak panah mereka.

“Aku berbaring di batu itu tanpa diikat,” kata Isaura. “Kalian tahu itu. Aku akan berbaring lagi besok kalau aku yakin yang diminta cuma aku. Tapi kalau kalian membawaku pulang, dia ikut. Jadi aku bertanya. Aku tidak memerintah. Siapa di antara kalian yang mau memegangi kakinya?”

Yang tua itu memejamkan mata. Pemuda berluka dagu melihat ke arah Wren, yang mengintip dari balik jubah Isaura dengan topi miring dan hidung meler. Busur di tangannya turun. Tidak seluruhnya; sejengkal. Lalu sejengkal lagi.

“Yang Mulia,” katanya, “saya tidak—”

Bau madu.

Isaura menoleh begitu cepat sampai lehernya berbunyi. “Jangan,” katanya. “Jangan! Mereka mendengarkan. *Lihat*, mereka sedang—”

* * *

Orang yang pertama melipat ke depan, dan yang kedua ke samping.

Hanya itu yang bisa dikatakan. Isaura melihatnya semua, dan kelak, ketika ia mencoba menuliskan bagaimana, tidak ada kata yang cukup besar yang juga cukup benar. Tidak ada jeritan.

Ysolde berdiri di tengah jalan dengan jubah yang kepanjangan dan rambut yang belum disisir. Ia mengangkat satu tangan setinggi dada, telapak ke atas, seperti orang meminta sesuatu dikembalikan. Ia menekuk kelingkingnya. Lalu jari manisnya. Setiap jari yang turun, satu orang selesai. Ia mengerjakannya dengan rapi.

Isaura pernah melihat para perempuan di ruang cuci melipat seprai, ujung bertemu ujung, tekan, taruh di tumpukan, ambil yang berikut. Wajah mereka persis seperti itu, tenang dan sedikit bosan, memikirkan hal lain.

Tiga. Yang keempat sempat menarik tali busurnya. Anak panahnya terlepas ke langit dan jatuh lama kemudian, entah di mana. Yang tua dari hulu Wend sedang mengucapkan sesuatu, dan yang kelima itu dia.

Anak-anak bernyanyi di dalam angin. Rumput tahun lalu rebah semua ke satu arah.

Wren tidak bersuara. Isaura merasakan tangan kecil itu mencengkeram bagian belakang jubahnya, dan menyadari bahwa anak itu, kali ini, sudah menutup mata. Seseorang telah mengajarinya.

Lalu sepi, dan yang masih berdiri hanya pemuda berluka dagu itu, dengan busur menggantung di ujung jarinya.

Ysolde memandangnya. Kepalanya miring.

Kelima jarinya sudah turun. Tangan yang satu lagi masih tergantung di sisi jubahnya, dan kelingkingnya bergerak.

“Kamu menurunkan busur,” katanya.

“Saya ….”

“Sebelum disuruh. Aku melihatnya.” Ia menimbang pemuda itu. Ada sesuatu yang sangat tua dalam cara ia berdiri, dengan kaki bersepatu orang lain di atas rumput mati; begitulah barangkali para ratu di potret-potret itu berdiri, pada zaman ketika mereka masih boleh memutuskan siapa yang pulang. “Kuberi ampun. Pergi.”

Pemuda itu tidak mengerti. Ia memandang kawan-kawannya di tanah, lalu Isaura. Isaura menangkap lengannya, mendorongnya, dan mendengar suaranya sendiri berkata pergi, pergi, cepat, jangan menoleh. Orang itu mulai menangis. Ia mundur, membungkuk, mundur lagi. “Terima kasih,” katanya kepada Ysolde. “Terima kasih, Nona. Terima kasih.” Ia membungkuk kepada Isaura juga. Lalu ia berbalik dan berlari, tersandung-sandung, dengan air mata yang ia usap memakai punggung tangan, menyusuri jalan yang tadi mereka lalui.

Isaura melihatnya mengecil. Lututnya gemetar. Lima, pikirnya. Lima, ya, tetapi satu orang pulang, satu orang akan pulang kepada anaknya, dan gadis ini bisa diajak bicara, gadis ini *bisa*—

Ysolde mengawasi juga. Ia menaungi matanya dengan tangan. Jalan itu berbelok di balik sebuah batu besar. Pemuda itu sudah hampir sampai di sana, dan pada langkah terakhir sebelum tikungan ia melambat dan mengangkat sebelah tangan, setengah melambai.

Ia jatuh dengan tangan masih terangkat.

“Dia sopan sekali,” kata Ysolde. “Sayang.”

* * *

Isaura menamparnya.

Ia tidak memutuskan untuk melakukannya. Tangannya terbuka, dan bunyinya keras sekali di udara sedingin itu, dan pipinya sendiri terbakar. Ia merasakan bekas lima jari muncul di kulitnya. Mereka berdiri berhadapan dengan pipi yang sama merahnya.

Ysolde menyentuh wajahnya. Ia tampak lebih heran daripada marah.

“Untuk apa itu?”

“Dia sudah pergi! Kamu menyuruhnya pergi!”

“Dia sudah melihat wajahku. Dia akan turun dan bercerita, lalu datang dua puluh orang.” Tidak ada nada membela diri di sana. “Aku bisa dua puluh. Kamu mau menonton dua puluh?”

“Kalau begitu kenapa,” kata Isaura, dan harus mulai lagi, “kenapa kamu *biarkan dia berterima kasih dulu?*”

Ysolde membuka mulut. Untuk satu tarikan napas ia sungguh-sungguh mencari jawabannya. Kemudian sudut bibirnya naik sedikit, sekilas. Ia sedang mengingat sesuatu yang rasanya enak. Ia tidak sempat menyembunyikannya, atau tidak merasa perlu.

Isaura melihatnya.

Dua malam lalu mulut itu mengomeli simpul di rambutnya. Isaura tidak bisa membagi keduanya. Ia mencobanya, berdiri di jalan itu, mencoba membelah gadis ini menjadi yang mengepang dan yang ini, dan keduanya terus memakai tangan yang sama.

“Kamu senang,” katanya. Ia hampir tidak mengeluarkan suara.

“Ayahku memberi ampun kepada orang macam itu setiap minggu,” kata Ysolde. Ia mengucapkannya kepada jalan yang kosong. “Mereka mencium tangannya. Lalu mereka kembali, membawa teman.” Wajahnya tertutup lagi. “Kita jalan. Sebelum gelap.”

Ia sungguh-sungguh hendak berjalan. Ia sudah membetulkan jubahnya dan menendang salju dari sepatu, dan melangkahi laki-laki tua dari hulu Wend itu tanpa melihat ke bawah, sebagaimana orang melangkahi genangan.

Isaura berbalik. Ia mengambil pisau berburu dari sabuk orang yang pertama, berlutut di tempat yang saljunya paling tipis, dan mulai menusuk tanah.

“Apa yang kamu lakukan?”

Tanah itu beku. Pisau itu masuk sedalam satu ruas jari dan berhenti. Ia mencungkil, dan segumpal tanah sebesar telur terlepas, dan ia menaruhnya di samping.

“Kamu tidak akan menggali kuburan,” kata Ysolde. “Dengan *itu*?”

Segumpal lagi.

“Untuk enam orang?”

“Aku tidak jalan sebelum mereka dikubur,” kata Isaura.

“Kita dikejar.”

“Kalau begitu kita akan tertangkap.”

“Mereka datang untuk menyeretmu ke batu itu. Aku yang membereskannya. Orang biasanya bilang terima kasih.”

“Iya. Dan mereka punya nama.” Ia tidak mengangkat kepala. Tusuk, cungkil. “Kamu boleh pergi duluan.”

Isaura tahu Ysolde tidak bisa. Ia merasakan gadis itu mengetahuinya juga. Kalau ratu yang keras kepala ini mati beku di lereng gunung dengan pisau berburu di tangan, Ysolde akan ikut mati, sejauh apa pun ia sudah berjalan.

“Berdiri,” kata Ysolde.

Tusuk, cungkil.

“Aku tidak mengulang perintah.”

“Bagus,” kata Isaura. “Jadi aku tidak perlu mendengarnya lagi.”

Terdengar tarikan napas panjang lewat hidung. Lalu langkah kaki, menjauh, berhenti, kembali. Ysolde naik ke atas batu, melipat lengan, dan duduk di sana seperti hakim di pengadilan.

“Aku punya bibi seperti kamu,” kata Ysolde. “Keras kepala. Semua orang membencinya.”

Tusuk, cungkil.

“Dia mati sendirian.”

Tusuk.

“Kuburnya *sangat dangkal*.”

Ysolde menjatuhkan vonis kepada tanah. Kepada pisau itu. Kepada orang yang membuang-buang waktu untuk daging. Sidang itu berlangsung sepanjang siang, sementara Wren mengumpulkan batu tanpa disuruh, dan tanah itu selapis demi selapis menyerah. Pada kubur kedua telapak tangan Isaura pecah, dan suara di atas batu itu berhenti sejenak, karena telapak tangan Ysolde pecah juga. Sesudah itu ada kain disobek, dan sepotong kain kafan putih dilemparkan ke kepala Isaura. “Balut. Punyaku perih.”

Wren membawa batu-batu itu di dalam topinya, sepuluh-sepuluh, dan menyusunnya menurut besarnya. Ia belum bicara sejak siang. Pada kubur ketiga ia datang kepada Isaura, dan berdiri di sana dengan topi penuh batu.

“Yang terakhir tadi melambai,” katanya. “Aku buka mata waktu dia lari. Dia melambai sama aku.”

Isaura meletakkan pisaunya. Ia memegang wajah anak itu dengan tangannya yang penuh tanah, dan tidak menemukan apa pun untuk dikatakan yang tidak bohong.

“Kamu melambai balik?”

Wren mengangguk.

“Kalau begitu dia melihatnya,” kata Isaura.

Di atas batunya, Ysolde diam saja. Ketika Isaura mendongak, gadis itu sedang mengamati Wren dengan kerutan kecil di antara alis.

Kuburan itu dangkal. Isaura memilih tempat yang rendah, di mana air salju sudah melunakkan tanah, dan membuatnya berjajar. Ia menyeret mereka satu-satu. Laki-laki tua itu ringan sekali. Sebelum menutup mereka, ia mengeluarkan mahkota gandum dari kantongnya. Sudah hampir gundul. Ia mencabut enam butir yang masih utuh, membuka mulut orang yang pertama, dan menaruh sebutir di bawah lidahnya.

“Itu untuk apa?” tanya Ysolde. Ia sudah berdiri di dekat situ, entah sejak kapan.

“Supaya tanah menerimanya.”

Isaura pindah kepada yang kedua, yang ketiga. Ia tidak melihat bagaimana Ysolde memandangi jarinya, masuk dan keluar dari mulut orang-orang mati itu, dengan wajah yang sama sekali tertutup.

“Setiap orang dapat?” kata Ysolde.

“Setiap orang.”

Ketika Isaura berlutut pada yang keenam, pemuda yang harus ia gotong dari tikungan, ia melihat Ysolde berjongkok di ujung barisan, menekan dagu orang yang pertama dan menengok ke dalam mulutnya, lalu yang kedua.

“Jangan ganggu mereka,” kata Isaura.

“Aku cuma memeriksa. Kalau gandumnya jatuh, kamu akan mulai lagi dari awal, dan aku tidak sanggup.”

Ysolde menyeka tangannya ke jubah, lalu memasukkan tangan itu ke saku.

Hari sudah gelap waktu itu. Ujung pisau sudah patah. Isaura menggali kubur yang terakhir dengan meraba, dan keringatnya membeku di punggung, dan beberapa kali ia menusuk jarinya sendiri. Lalu tanah di depannya kelihatan. Kuning, bergoyang. Ia mendongak. Ysolde berdiri di atasnya memegang obor, dengan lengan terjulur dan wajah dipalingkan jauh-jauh, seperti orang yang disuruh memegangi ikan busuk.

Wren tertidur di dekat situ, di atas sisa batunya, dengan jubah Ysolde di atas badannya. Isaura tidak melihat kapan jubah itu berpindah. Ysolde sendiri menggigil dengan kain kafan dan kemeja imam, dan karena ia menggigil, Isaura juga.

“Supaya cepat selesai,” kata Ysolde.

* * *

Isaura menulis di bawah cahaya itu, dengan buku di atas lutut dan tinta yang harus dihangatkan di ketiak.

Empat nama mudah. Mereka saling memanggil tadi, sebelum keluar dari balik batu, atau ia ingat dari halaman istana.

Untuk dua yang lain ia menggeledah saku mereka, dan meminta maaf. Yang satu membawa surat. *Untuk Kakak Fenn, jangan lupa beli jarum kalau ada, tidak usah kalau mahal.* Maka ia menulis *Fenn*, dan tidak tahu apakah Fenn itu nama atau hanya panggilan.

Yang satu lagi pemuda berluka dagu itu. Di sakunya ada selembar kulit kayu yang digambari arang, empat orang bergandengan tangan, dua yang di tengah kecil sekali, dan di bawah yang paling besar tertulis PAK DELL.

*Dell. Pemburu. Menurunkan busurnya sebelum yang lain, dan mengucapkan terima kasih.*

Ia meniup tintanya. Ia ingin menambahkan sesuatu yang disukai orang itu. Ia hanya bisa menebak. Setelah berpikir ia menulis: *menyimpan gambar.*

“Untuk siapa kamu menulis itu?” tanya Ysolde dari seberang api.

“Untuk mereka.”

“Mereka tidak bisa membacanya.”

“Untukku, kalau begitu. Supaya aku tidak bisa bilang aku tidak tahu.”

“Berapa halaman itu?”

“Seratus lima puluh dua.”

“Semuanya orang mati?”

“Semuanya orang,” kata Isaura.

Ysolde menatap buku itu sebentar, dengan ekspresi yang tidak bisa dibaca Isaura. Kemudian ia mengangkat bahu dan berbaring dengan wajah menghadap api.

Paginya, ketika mereka sudah hampir mencapai barisan pinus, seorang laki-laki berdiri di tengah jalan dengan kedua tangan terangkat setinggi bahu dan senyum yang gugup.

“Saya tidak membawa apa-apa,” katanya. “Saya cuma lewat. Saya sering lewat. Nama saya Corwin Pike.”

Umurnya mendekati empat puluh, kurus dan luwes, dan ia membawa keranjang di punggung berisi benang, jarum, dan garam sekepal-sekepal. Penunjuk jalan, katanya. Dulu mengantar para saudagar wol. Sekarang tidak ada wol, jadi mengantar siapa saja. Ia melihat jubah biara mereka, darah di jubah itu, lalu mata Ysolde, dan setiap kali melihat sesuatu ia buru-buru melihat yang lain. Tetapi ia tidak lari. Orang yang benar-benar lapar jarang lari.

“Ada tempat di dekat Skerrin,” katanya. “Pondok gembala. Kosong. Yang punya mati dua tahun lalu. Atapnya masih ada, sebagian. Saya bisa antar. Tidak ada yang akan ke sana sebelum domba naik.” Ia menjilat bibir. “Kalau Nyonya-Nyonya ada … saya punya tiga anak.”

Isaura sudah melepas cincinnya. Cincin itu kecil, emas dengan batu *amber* gelap, yang tidak jadi diambil para perempuan yang memandikannya, karena tidak mau lepas dari jarinya yang bengkak oleh dingin. Sekarang jari itu sudah cukup kurus. Ia menaruhnya di telapak tangan Corwin Pike.

Corwin memandanginya. Ada ukiran bulir gandum di sisi dalam lingkarannya. Ia memandangi ukiran itu terlalu lama. Kemudian ia menutup telapaknya dan tersenyum lagi, dan berkata jalannya lewat sini.

Mereka berjalan di belakangnya. Wren melompat-lompat di depan, menanyai Corwin tentang harga jarum. Isaura memperlambat langkahnya sampai Ysolde ada di sebelahnya.

“Aku mau sesuatu yang jelas,” katanya. “Kita tidak bisa saling meninggalkan. Baik. Aku tidak akan lari, dan tidak akan melakukan sesuatu yang membuat kita berdua mati. Sebagai gantinya kamu menjaga dia.” Ia mengangguk ke arah topi yang melompat-lompat itu. “Bukan aku. Dia. Apa pun yang terjadi.”

“Dan yang lain-lain?”

“Yang lain-lain aku akan melarangmu setiap kali.”

“Dan aku tidak akan mendengarkan setiap kali.”

“Kita lihat saja.”

Ysolde berjalan beberapa saat. Salju meleleh di dahan-dahan, dan menetes. Ia melihat pipi Isaura, yang masih menyimpan bekas samar lima jari, dan menyentuh pipinya sendiri.

“Tamparanmu payah,” katanya. “Pergelangannya terlalu kaku.” Lalu, “Baik. Tikus kujaga. Kamu tidak lari.”

“Dan aku tidak menyetujui sepatumu,” kata Isaura.

“Itu tidak ada dalam perjanjian.”

Tidak ada yang mengulurkan tangan. Rasanya tidak perlu, atau justru terlalu perlu.

Corwin bercerita sepanjang jalan, barangkali karena diam membuatnya takut. Orang Skarne tidak punya kata untuk *milik*, katanya, kalau bicara tentang tanah; mereka bilang *menumpang*. Mereka tidak menutup pintu, tetapi kalau orang masuk tanpa mengetuk lantai, tidak ada yang akan bicara dengannya sampai musim berikutnya. Mereka menghitung kekayaan dengan domba, dan domba dengan kerikil di dalam kantong, dan kalau ada yang mati kerikilnya dikembalikan ke sungai. Tiga tahun ini banyak sekali kerikil di sungai.

Wren mencatat semuanya dengan kepala mengangguk-angguk. Ysolde mendengarkan juga, meskipun ia berjalan dengan wajah orang yang tidak mendengarkan, dan pada bagian tentang mengetuk lantai ia melirik ke tanah.

“Siapa yang memerintah mereka?” tanyanya. Itu satu-satunya pertanyaannya.

“Tidak ada, Nona. Yang tua-tua saja, kalau ada yang bertengkar.”

“Tidak ada,” ulang Ysolde. Ia melihat ke lembah sempit itu, ke asap tipis dari dua puluh atap, seperti melihat pintu yang dibiarkan tidak terkunci.

Lewat tengah hari hutan pinus itu terbuka, dan di ujung padang yang miring, bersandar pada sebuah bukit seperti orang mabuk pada temannya, berdirilah sebuah pondok batu. Separuh atapnya lumut. Jendelanya satu, pintunya bengkok, dan cerobongnya miring begitu jauh ke kiri sampai kelihatan sedang mendengarkan sesuatu di bawah tanah.

Mereka bertiga berhenti untuk memandanginya.

“Aku pernah melihat kandang anjing yang lebih baik,” kata Ysolde.

Dan ia berjalan ke sana, dengan sepatu kebesaran itu berdecap di lumpur, lebih cepat daripada siapa pun.`
},
{
  id: "b09", label: "Bab 9", title: "Roti Gosong",
  scene: "assets/images/scenes/s09.webp", mood: "hearth", ambient: ["fire"], music: "theme",
  text: `*Fenn, pemburu. Berjanji membelikan jarum untuk adiknya, kalau ada, tidak usah kalau mahal.*

Pondok Fernhallow sudah dua tahun ditinggalkan pemiliknya, dan selama dua tahun itu ditinggali oleh semua yang lain.

Ada burung layang-layang di balok atap. Ada keluarga tikus di dalam kasur jerami. Di lantai dapur ada genangan yang sudah cukup lama berada di situ untuk memiliki kataknya sendiri, dan di dalam tungku, ketika Isaura menengok ke atas cerobong, seekor burung hantu menengok ke bawah.

“Yang itu tidak boleh diusir,” kata Wren. “Dia duluan.”

“Dia melihatku tanpa menunduk,” kata Ysolde.

“Dia burung.”

“Aku tahu dia apa.”

Ysolde dan burung hantu itu saling memandang untuk waktu yang cukup lama. Tidak ada yang mengalah. Pada akhirnya burung itu menarik kepalanya ke dalam gelap, dan Ysolde tampak puas, dan sejak itu tidak ada lagi pembicaraan tentang mengusirnya.

Ia sedang berdiri di atas satu-satunya kursi yang berkaki lengkap, di tengah dapur, dengan sapu di tangan. Sapu itu tidak ia pakai untuk menyapu. Ia memakainya untuk menunjuk. “Tikus, jeraminya dibakar semua. Di luar. Ratu, lantai. Ember ada di belakang, di sumur, sumurnya ada tutupnya, tutupnya berat. Terus jendelanya. Terus itu, yang di pojok itu, apa pun itu.”

“Dan kamu?”

“Aku memerintah,” kata Ysolde. “Seseorang harus.”

“Kamu memerintah sejak pagi,” kata Isaura. Ia sudah memindahkan rak yang disuruh Ysolde ditaruh di dinding utara ke dinding selatan, karena dinding utara basah. Ia sudah membongkar tumpukan kayu yang disusun Ysolde, karena yang basah di bawah dan yang kering di atas. Sekarang ia mengambil palu dari tangan Wren dan mencabut empat paku dari engsel pintu, dan memasangnya lagi dengan arah yang benar. “Pintu ini dibuka ke dalam. Kamu memasangnya supaya dibuka ke luar.”

“Supaya kalau ada yang mendobrak, tidak bisa.”

“Kalau salju turun, *kita* yang tidak bisa.”

Ysolde memandang pintu itu.

“Balik pintunya,” perintahnya.

“Sudah.”

“Bagus,” kata Ysolde, seolah sejak semula memang itu yang ia inginkan. Ia turun dari kursi, duduk di atasnya, dan menyilangkan kaki. Kursi itu satu-satunya di pondok yang punya sandaran. Tidak pernah ada pembicaraan tentang siapa yang memilikinya.

Hari ketiga mereka punya rumah. Bentuknya satu dapur yang juga ruang makan yang juga tempat duduk, dengan tungku besar yang menghabiskan separuh dinding; satu bilik di sebelahnya, cukup untuk tiga alas tidur; satu tangga ke loteng yang anak tangga keempatnya tidak ada. Meja dari pintu bekas. Di bingkai jendela ada bekas pisau, pemilik lama rupanya memotong kejunya di situ sambil melihat ke luar.

Sebelum malam yang pertama, Ysolde berjalan mengelilingi rumah itu dengan segenggam abu. Ia menaburkannya di ambang, di bawah jendela, di setiap sudut, dengan bibir bergerak, dan di tiap tempat ia berhenti sebentar sampai lilin di tangan Wren merunduk. Di sudut yang keempat ia lama sekali. “Ada yang mati di sini,” katanya. “Laki-laki. Tidak marah.”

Isaura bertanya untuk apa abu itu. “Supaya aku tahu kalau ada yang masuk,” kata Ysolde, “sebelum dia tahu aku tahu.” Wren tidur nyenyak sesudah itu. Isaura tidak.

Di loteng Wren menemukan sebuah kerincing domba, dua kancing, dan sepotong kayu yang diraut menyerupai anjing, atau kuda, dan mereka bertiga membicarakan kemungkinan-kemungkinannya selama makan siang.

Isaura menggosok lantai batu itu dengan pasir sampai warnanya keluar, abu-abu kebiruan, lalu duduk di atas tumitnya dan merasa luar biasa bangga, kemudian malu.

Pada jam ini seharusnya ia sudah tujuh hari mati. Seseorang di Aurelyth sedang mengantre sup yang tidak ada. Ia mempunyai lantai.

“Katanya katak membawa untung,” kata Wren, berjongkok di dekat ember yang berisi penghuni genangan itu.

“Siapa yang bilang?”

“Aku.”

Sorenya Isaura merebus air di halaman, di atas tiga batu. Butuh sebelas ember dan hampir semua kayu mereka, dan bak itu sebenarnya palungan domba yang mereka seret masuk ke dapur. Wren mandi lebih dulu dan keluar dalam warna yang berbeda. Ketika giliran Ysolde, gadis itu berdiri di samping palungan dengan sisa kain pemakaman terlilit di badan dan memandangi permukaan air.

“Hangat?” tanyanya.

“Tentu saja hangat.”

Ysolde mencelupkan satu jari. Ia membiarkannya di sana beberapa lama. Kemudian ia masuk dan duduk, dan air itu menjadi keruh di sekelilingnya. Garam lepas dari kulitnya dalam benang-benang putih, di atasnya minyak naik berkilat-kilat, dan bau cengkih memenuhi dapur sampai burung hantu di dalam cerobong bersin.

Pita di pergelangannya ia lepaskan lebih dulu. Ia mencucinya sendiri, dengan dua jari, memerasnya, dan menaruhnya di tepi palungan di tempat yang bisa ia lihat. Ketika Wren mengulurkan tangan untuk membantu menjemurnya, Ysolde hanya memandang tangan itu, dan tangan itu ditarik kembali.

“Punggung,” kata Ysolde.

Itu perintah. Isaura mempertimbangkan untuk menolaknya, lalu mengambil kain. Orang yang mengurus gadis ini sudah mengerjakannya dengan sangat teliti. Garam masih tertinggal di antara tulang punggungnya, di setiap ruas, dan di belakang telinga, tempat yang selalu dilupakan orang. Di bahu kirinya cetakan bulir gandum itu masih ada, sudah pudar menjadi merah jambu. Di tumit kirinya, ketika kaki itu muncul di tepi palungan, ada bekas luka tua berbentuk sabit.

“Kena apa?”

“Mangkuk pecah. Aku tidak suka pakai sepatu di dalam rumah.” Jeda. “Aku disuruh.”

Dengan sudut kain Isaura menggosok garis abu di dahi itu. Abu itu melawan. Ia harus memegangi dagu Ysolde dan menggosok pelan-pelan, berkali-kali. Ysolde menatap langit-langit dan tidak berkata apa-apa. Akhirnya garis itu lepas. Kulit di bawahnya lebih pucat, segaris, selebar ibu jari orang dewasa.

“Sudah,” kata Isaura. “Kamu resmi belum mati.”

Ia hanya bermaksud bergurau. Ysolde menyentuh dahinya yang bersih, memejamkan mata, dan turun ke dalam air sampai ke dagu.

Sisa kain putih itu tidak pernah ia pakai lagi. Isaura menjadikannya saringan sup. Sebelumnya ia merebusnya dua kali, dan kain itu kembali putih, kecuali tiga titik cokelat di tengahnya. Itu darahnya sendiri, dari malam peti itu terbuka. Ia menggosoknya dengan pasir, dengan abu, dengan garam. Titik-titik itu tidak menjadi lebih muda sedikit pun. Baunya tidak pernah benar-benar hilang, dari kain itu maupun dari Ysolde; pada malam-malam lembap cengkih itu masih tercium sedikit dari kulitnya.

Malam itu mereka makan sup dari jelai yang terakhir. Corwin Pike masih tinggal sehari untuk membetulkan atap, dan pergi dengan janji akan membawa garam pada bulan depan. Ketika tungku pertama kali dinyalakan, asapnya tidak mau naik, dan burung hantu itu keluar dengan sangat tersinggung, dan mereka semua lari ke halaman sambil batuk-batuk. Ysolde berdiri menghadap ke pondok dengan punggung lurus dan air mata mengalir di pipinya yang hitam oleh jelaga.

“Cerobong itu,” katanya, “menentangku.”

“Cerobongnya miring,” kata Isaura.

“Luruskan.”

“Yang mana yang mau kamu luruskan, cerobongnya atau gunungnya?”

Ysolde mempertimbangkannya. Yang menakutkan adalah bahwa ia benar-benar mempertimbangkannya.

* * *

Tepung harus dibeli.

Untuk membeli diperlukan uang, dan keping takar dalam saku jubah imam itu tidak laku di mana pun, apalagi di sini. Yang tersisa pada Isaura adalah sebuah jepit rambut perak, dari masa ketika rambutnya ditata orang. Jepit itu tertinggal di rambutnya sejak malam di biara, dan entah bagaimana melewati altar, tangga batu, dan gunung bersamanya; Ysolde yang menemukannya, di Celah Orrin, di bawah gumpalan darah, dan menyangkanya ranting.

Isaura turun ke Skerrin sendirian. Ysolde tidak bisa ikut, karena matanya. Isaura mengatakannya di ambang pintu, bersiap menghadapi pertengkaran, dan Ysolde hanya berkata, “Aku tidak ingin melihat domba,” dan menutup pintu.

Jalannya setengah jam menurun, melewati padang yang mestinya sudah hijau. Tanah di sini pun retak, tetapi orang Skarne tampaknya tidak menyerah kepadanya dengan cara yang sama; di setiap celah yang terlindung angin ada sepetak kecil jelai, dipagari batu, disiram dengan tangan.

Desa itu terdiri atas dua puluh rumah batu yang merunduk membelakangi angin. Pintu-pintunya rendah. Di dekat sumur beberapa perempuan sedang memintal sambil berdiri, dan mereka berhenti bicara ketika Isaura lewat. Tidak ada yang tidak sopan. Orang lembah tidak pernah berjalan kaki sampai ke sini, itu saja, dan kalau sampai, biasanya ingin menghitung domba.

“Tepung?” ulang laki-laki pertama yang ditanyainya, seolah kata itu lucu. Ia menunjuk dengan dagu ke rumah paling ujung. “Una.”

Una Brannoch sedang memotong roti. Ia tidak menyuruh Isaura duduk, tetapi mendorong sebuah bangku dengan kakinya. Umurnya entah berapa di atas tujuh puluh; mukanya cokelat dan berlipat-lipat, dengan mata abu-abu yang sangat terang di dalamnya, dan rambut putihnya dikepang dua seperti anak perempuan. Roti di depannya bulat, gelap, masih mengepul. Isaura belum pernah merasa selapar itu seumur hidupnya.

Perempuan tua itu mengambil jarum dari kerah bajunya. Ia menusuk ujung jarinya, tanpa melihat. Setitik darah muncul. Ia menempelkannya pada batu ambang tungku, pada sebuah tempat yang sudah hitam mengilap, dan baru sesudah itu mengambil pisau.

“Kenapa begitu?” tanya Isaura.

“Apanya?”

“Darahnya.”

“Oh. Roti pertama.” Una mengiris. “Supaya Tetangga tahu kita tidak mencuri.”

“Tetangga?”

Una mengetuk lantai dengan ujung sepatunya, dua kali. Lantai itu tanah yang dipadatkan. “Yang punya rumah di bawah. Kau tinggal di atas atap orang, makan dari kebunnya. Paling tidak kau ketuk dulu.” Ia melihat wajah Isaura dan sudut matanya semakin berlipat. “Orang lembah punya cara lain, aku tahu. Lebih mahal.”

Isaura tidak menjawab. Setitik saja. Tangannya sendiri, ia sadari, memegangi sisi kiri tubuhnya.

Ia meletakkan jepit itu di atas meja. Mereka tawar-menawar. Una menggigit perak itu, menimbangnya di telapak, memperhatikan ukirannya, dan berkata itu cukup untuk setengah karung tepung. Yang mereka perlukan bertiga sampai musim panas satu karung, dan sedikit garam, dan ragi.

“Aku akan membayar sisanya,” kata Isaura. “Sebelum musim dingin. Aku berjanji.”

“Siapa yang berjanji?”

“Tamsin,” kata Isaura. Itu nama pertama yang datang. “Tamsin Oake.” Ia sudah mengucapkannya ketika teringat dari halaman berapa nama itu berasal.

Una meletakkan pisau rotinya. Ia menggeleng. Ia tidak kelihatan marah.

“Bukan begitu caranya di sini,” katanya. “Di sini janji cuma mengikat kalau semua namanya benar. Yang berjanji, dan yang jadi saksi. Kalau salah satunya palsu, janjimu itu angin. Besok kau bisa datang dan memungutnya lagi, dan aku tidak bisa apa-apa.” Ia meletakkan telapak tangannya di atas roti itu. “Saksinya ini. Roti. Namanya memang roti. Sekarang kau. Siapa namamu?”

Api di tungku itu berbunyi pelan. Di luar, seekor domba mengeluh. Orang Skarne membayar pajak kepada mahkota setiap musim gugur dan mengirimkannya dengan kurir, supaya tidak perlu membungkuk kepada siapa-siapa. Ayahnya pernah berkata bahwa mereka tidak pernah memberontak karena mereka tidak pernah merasa ditaklukkan.

Isaura memikirkan enam kubur yang dangkal, dan pemburu yang akan datang sesudah mereka. Satu kata dari perempuan ini di pasar mana pun akan cukup. Barangkali ia seharusnya pergi. Yang membuatnya tidak pergi adalah sesuatu yang memalukan. Ia tidak ingin nama Tamsin, yang menyimpan pita-pitanya, dipakai untuk berutang.

Ia menaruh tangannya di atas roti, di sebelah tangan Una.

“Isaura Velmere,” katanya.

Mata abu-abu itu tidak bergerak. Lama sekali.

“Hm,” kata Una Brannoch. Ia melihat tangan mereka berdua di atas kerak roti itu. “Lebih kurus daripada di uang.”

Hanya itu. Ia bangkit, menyeret sekarung tepung dari balik tirai, melemparkan sekantong garam di atasnya, dan sebuah stoples kecil yang berbau asam. Ketika Isaura sudah di pintu dengan karung di punggung, perempuan tua itu memanggilnya kembali dan menyelipkan sepotong roti ke tangannya.

“Kalau ada yang bertanya,” katanya, “kau Tamsin. Aku tidak menjual nama orang. Sisanya sebelum musim dingin.”

* * *

“Aku yang memanggang,” kata Ysolde.

Ia berdiri di depan karung tepung dengan lengan jubah tergulung. Rambutnya diikat dengan pita tua itu. Ada sesuatu di wajahnya yang membuat Isaura curiga, dan sesudah beberapa saat ia mengenalinya sebagai kegembiraan.

“Kamu pernah memanggang?”

“Aku pernah membuat orang mati bicara,” kata Ysolde. “Aku pernah menghentikan sungai. Sebentar, tetapi berhenti.” Ia sudah membuka karung itu dan menuang. “Ini tepung.”

“Jadi belum pernah.”

“Aku suka duduk di dapur kalau malam. Apinya besar. Aku melihat caranya.” Ia menunjuk mangkuk itu, seakan memperkenalkan diri. “Tepung, air, ragi. Diremas. Didiamkan. Ini bukan ilmu yang dalam.”

“Garamnya?”

“Garam sesudahnya.”

“Garam *sebelum*—”

“Kamu mau mengatur negeri atau mengatur roti?”

Isaura mengangkat kedua tangannya dan pergi duduk di dekat jendela dengan Wren. Wren mengambil arang dari tungku dan menggambar kisi-kisi untuk bermain, lalu mereka bermain. Dari sudut matanya Isaura mengawasi. Ia seharusnya membantu. Tetapi lama-lama hal itu menjadi tidak mungkin, sebagaimana tidak mungkin memalingkan wajah dari orang yang berjalan di atas pagar.

Pertama, adonan itu terlalu cair, dan Ysolde menambahkan tepung. Lalu terlalu keras, dan ia menambahkan air. Lalu terlalu cair. Pada suatu saat adonan itu menjadi sebesar anak domba. Ia meninjunya. Adonan itu menangkap tinjunya dan tidak mau melepaskannya.

“Lepaskan,” kata Ysolde kepada adonan itu, rendah.

Nyala tungku merunduk sedikit. Di suatu tempat, jauh sekali, ada bau madu.

“*Jangan* kamu apa-apakan tepung itu,” kata Isaura.

Bau itu hilang. Ysolde menarik dengan cara biasa. Meja itu ikut. Dengan wajah yang tidak berubah sedikit pun ia menginjak kaki meja, mencondongkan badan ke belakang, dan menarik sekali lagi. Adonan itu lepas. Ysolde terduduk di lantai, dan segumpal adonan mendarat di dahinya dengan bunyi basah. Ia tidak menyekanya. Ia memandang lurus ke depan sampai semua orang di ruangan itu mengerti bahwa hal itu tidak terjadi.

Wren membuat suara seperti ketel.

“Tikus,” kata Ysolde.

“Aku tidak ketawa.”

“Aku tahu di mana kamu tidur.”

Adonan itu didiamkan. Adonan itu tidak mengembang. Ysolde memberinya waktu sampai hitungan seratus. Ia membentuknya menjadi sesuatu yang bulat dan memasukkannya ke dalam tungku dengan kedua tangan, menutup pintunya, lalu berdiri di sana, dengan tepung sampai ke alis, seperti penjaga di pintu harta.

Setengah jam kemudian asap keluar dari tungku. Kali ini cerobong tidak bersalah.

Yang dikeluarkan Ysolde dari sana hitam. Hitamnya tidak hanya di luar. Ia menaruhnya di atas meja, dan benda itu berdenting. Mereka bertiga memandanginya. Isaura mengambil pisau dan mencoba memotongnya; pisaunya meleset dengan bunyi melengking dan menancap di meja.

“Apinya tidak menurut,” kata Ysolde.

Isaura mengetuk roti itu dengan gagang pisau. *Tok, tok.*

“Masuk,” kata Wren.

Dan sesuatu di dalam dada Isaura, yang sejak pagi di atas batu itu digulung rapat-rapat dan diikat, terlepas. Yang keluar mula-mula hanya bunyi kecil lewat hidung. Ia menutup mulutnya. Tidak menolong.

Ia melihat wajah Ysolde, penuh tepung, dengan mata semerah saga dan segumpal adonan kering di atas alis kiri, luar biasa tersinggung, dan ia tertawa. Ia tertawa sampai membungkuk. Ia tertawa sampai garis merah jambu di sisinya menusuk dan ia harus memeganginya dan berkata aduh, aduh, berhenti, dan tidak bisa berhenti. Wren tertawa karena Isaura tertawa, dan Isaura merosot dari bangku ke lantai dengan air mata membasahi pipi.

“Hentikan,” kata Ysolde. “Nanti lukamu terbuka. Itu sakit *di aku juga*. Aku bilang hentikan.”

“Rotinya,” kata Isaura, “rotinya bisa … bisa kita pakai mengganjal pintu ….”

“Pintunya,” kata Ysolde dengan dingin, “dibuka ke dalam. Kamu sendiri yang membaliknya.”

Itu memperburuk keadaan.

Ysolde mengangkat roti itu dan meletakkannya di depan dirinya, melipat tangan di atasnya, dan menunggu rakyatnya selesai.

Lama kemudian, ketika Isaura sudah bisa bernapas dan hanya sesekali disergap sisa-sisanya, ia menyeka mata dengan ujung jubah dan melihat bahwa Ysolde tidak lagi berpura-pura marah. Gadis itu duduk di tepi meja, memegangi roti batunya di pangkuan, dan memandangi Isaura. Wajahnya aneh. Seakan-akan ia baru saja menarik sebuah tuas tua di dinding, tanpa berharap apa-apa, dan di suatu tempat di dalam rumah, sebuah roda besar yang dikira orang sudah mati mulai berputar.

* * *

Keesokan paginya Isaura bangun sebelum terang.

Ia tidur dengan nyenyak, dan itu yang pertama kali ia sadari, dengan rasa bersalah yang sudah seperti teman sebilik. Alas tidur di sebelah kanannya kosong. Dari dapur, di balik pintu yang tidak tertutup rapat, terlihat cahaya, dan tercium sesuatu yang tidak ia percayai.

Bau roti. Yang sesungguhnya. Ragi, dan kulit yang mulai cokelat, dan rasa manis yang hangat di pangkal hidung, bau dapur Nell Arden pada pagi musim gugur waktu ia berumur tiga belas dan menyelinap keluar istana. Matanya langsung pedas.

Ia berjalan ke pintu tanpa alas kaki dan mengintip lewat celahnya.

Ysolde berdiri di depan tungku. Ia sendirian, dan karena mengira tidak ada yang melihat, ia tidak memasang wajah apa pun. Pintu tungku terbuka sedikit. Di dalamnya tampak roti itu, bulat, mengembang, warnanya seperti kulit kuda yang bagus. Sempurna. Siapa pun akan mengeluarkannya sekarang.

Bibir Ysolde bergerak. Ia menghitung.

Ia tidak kelihatan terburu-buru. Ia melirik ke arah bilik, dan Isaura mundur setapak; lalu ia kembali menatap roti itu, dan menunggu, dengan sabar, dengan ketelitian seorang tabib yang menakar obat. Warna cokelat menjadi cokelat tua. Tepinya menghitam. Tipis asap mulai merayap keluar. Ysolde mencondongkan kepala, menimbang, dan membiarkannya sepuluh hitungan lagi.

Kemudian ia mengeluarkan roti itu dan menjatuhkannya ke meja, dari ketinggian yang agak lebih dari perlu, supaya bunyinya sampai ke bilik. “Gosong,” katanya kepada dapur yang kosong, keras dan jelas. “Lagi.”

Ia mendengarkan ke arah bilik.

Isaura berdiri di balik pintu dengan punggung menempel di dinding batu yang dingin dan tangan menutup mulutnya. Semalam ia berbaring lama memikirkan berapa takaran tepung yang terbuang, dan berjanji kepada diri sendiri bahwa besok ia yang akan memanggang. Sekarang ia memandangi roti yang mestinya bisa memberi makan tiga orang dengan pantas, dan yang dirusak dengan sengaja, dan yang ia rasakan sama sekali bukan soal tepung.

Kali ini ia tidak tertawa. Ia tidak tahu harus menaruh di mana apa yang baru saja ia lihat. Orang di dapur itu menghentikan jantung enam laki-laki dengan menekuk jari. Orang di dapur itu bangun sebelum terang, belajar sendiri entah sejak jam berapa, berhasil, lalu merusaknya, karena kemarin seseorang tertawa sampai menangis dan ia ingin mendengarnya sekali lagi.

Dan ada sesuatu yang lebih buruk lagi. Isaura ingin memberikannya. Ia ingin sekali.

Di Aurelyth, dulu, orang memberinya hadiah, kuda, peta, sebuah jam dari Vessaly yang berbunyi seperti burung. Semuanya diserahkan dengan pidato. Tidak ada yang pernah bangun sebelum terang untuk itu, dan tidak ada yang akan marah besar kalau ketahuan.

Ia menghitung sampai dua puluh, mengacak rambutnya, menguap keras-keras, dan masuk.

“*Lagi?*” katanya.

Sudut bibir Ysolde bergerak, dan langsung ditertibkan. “Tungkunya membangkang,” katanya.

“Boleh kulihat?” Isaura mengambil roti itu, membaliknya, dan mengetuk bagian bawahnya. Wren muncul dari bilik sambil menyeret selimut dan bertanya apakah ada kebakaran. “Di dalamnya sepertinya masih bisa dimakan,” kata Isaura. “Agak. Kalau berani.”

“Tidak ada yang menyuruhmu memakannya.”

Isaura sudah duduk. Ia membelah roti itu. Di balik kulitnya yang hangus, bagian tengahnya putih, lembut, dan mengepul. Sejenak ia teringat jarum di kerah perempuan tua itu. Kemudian ia menggigit, dengan hitam-hitamnya sekalian, pahit, manis, berpasir di gigi, mengunyah, lalu menggigit lagi.

Ia menghabiskannya sampai remah yang terakhir. Ia menekan remah itu dengan ujung jari dan menjilatnya.

Di seberang meja, dengan dagu di atas kedua tangan dan lupa mengejek siapa pun, Ysolde menonton. Wajahnya wajah orang yang baru memenangkan sesuatu.`
},
{
  id: "b10", label: "Bab 10", title: "Lampu untuk yang Hidup",
  scene: "assets/images/scenes/s10.webp", mood: "night", ambient: ["night", "fire"], music: "theme",
  text: `*Hob Tern, gembala. Pemilik pondok kami. Memotong keju di bingkai jendela supaya bisa sambil melihat dombanya.*

“Kamu sedang apa?”

“Mengawasi domba,” kata Ysolde.

Saat itu tengah malam. Tidak ada domba. Domba-domba Skerrin masih di kandang mereka di dasar lembah, dan di padang di depan pondok hanya ada rumput basah, bintang, dan Ysolde yang duduk di tangga batu dengan selimut melilit bahu dan lutut di bawah dagu. Udara berbau tanah yang baru dibuka. Jauh di bawah, desa itu masih punya beberapa jendela yang menyala. Orang di sana sedang menunggui sesuatu yang sakit atau sesuatu yang lahir. Isaura menghitung empat titik kuning.

Ini malam yang ketiga ia memergokinya. Dua malam sebelumnya ia hanya berbaring diam, mendengar pintu dibuka pelan, dan pelan ditutup lagi menjelang pagi. Pondok itu gelap sekali kalau tungku sudah mati. Mereka harus menghemat kayu.

Ia duduk di anak tangga yang sama. Batu itu dingin menembus roknya.

“Dombanya bagus?”

“Tidak ada yang melapor,” kata Ysolde.

Mereka mengawasi domba-domba itu bersama-sama. Sudah lima minggu, barangkali enam. Air di sungai kecil di belakang pondok tidak lagi sedingin pisau. Isaura mempunyai kapalan baru di telapak tangannya, rok wol Skarne, dan dua ekor ayam yang dititipkan Una dengan alasan yang tidak dijelaskan. Roti gosong setiap pagi. Pernah sekali, minggu lalu, rotinya keluar tanpa gosong sedikit pun, karena Wren terjatuh dari loteng dan Ysolde berlari meninggalkan dapur, dan tidak seorang pun membahasnya.

Kebiasaan-kebiasaan sudah tumbuh, seperti lumut, tanpa ada yang menanamnya. Wren memberi makan ayam dan menceritakan mimpinya kepada mereka. Isaura mencuci, menambal, menghitung persediaan pada hari pertama setiap minggu, dan menulis nama kalau ada kabar dari bawah.

Ysolde memerintah. Setiap pagi ia membagikan pekerjaan dari kursi yang bersandaran itu, dan setiap pagi Isaura mengerjakan yang masuk akal dan membatalkan sisanya. Ysolde memeriksa hasilnya pada sore hari dengan tangan di belakang punggung. Ia menolak menyebutnya rumah. Ia menyebutnya *tempat ini*, seperti orang yang menunggu istananya selesai diperbaiki.

Siang hari mereka bertengkar tentang cara melipat selimut, menjadi dua lalu tiga, atau menjadi tiga lalu dua, dengan kesungguhan yang di Dewan Lumbung hanya dipakai untuk perang. Isaura tahu sekarang bahwa Ysolde tidak suka bawang mentah, suka duduk menghadap pintu, dan tidak pernah kalah dalam permainan apa pun tanpa menuduh papan permainannya miring.

Dan selama lima minggu itu ada satu hal yang tidak ia tanyakan. Setiap hari hal itu bertambah berat.

“Petimu,” katanya.

Ysolde tidak bergerak.

“Kayunya sama dengan yang disiapkan untukku. Ukirannya sama. Biara menyimpan peti begitu untuk penguasa yang dipanen, tidak untuk orang lain. Dan tutupnya tidak ada sambungannya, sampai darahku masuk. Darah orang yang memakai mahkota.”

Ia bicara kepada titik-titik kuning itu. Lebih mudah. “Hukum Panen dijalankan tiga kali. Yang terakhir tahun 318. Dan aku tahu sekarang bahwa selalu ada dua. Mahkota dan tunasnya. Ada pewaris yang ikut mati waktu itu, dan namanya tidak pernah disebut di mana pun. Kamu pakai bahasa yang agak kuno kadang-kadang. Kamu tahu soal kue di biara. Kamu tidak pernah bilang siapa keluargamu.” Ia menarik napas. “Mereka melakukannya padamu, ya? Yang mereka mau lakukan pada Wren.”

Lama hanya terdengar air.

“Hampir seabad,” kata Isaura. “Aku minta maaf. Aku tahu itu tidak ada gunanya. Tapi aku yang memakai mahkotanya sekarang, jadi harus ada yang mengatakannya.”

Ketika akhirnya Ysolde menoleh, separuh wajahnya kena cahaya bintang dan separuhnya tidak. Mata merahnya, dalam gelap begini, kelihatan hitam biasa. Ia memandang Isaura dengan cara yang tidak bisa ditafsirkan, lama, dan untuk pertama kalinya sejak Isaura mengenalnya, ia seperti sedang memilih di antara beberapa kalimat.

“Kamu pintar menghitung,” katanya.

Hanya itu. Ia menarik selimutnya lebih rapat dan kembali mengawasi domba.

Isaura mengangguk. Ia merasa ada yang longgar di dadanya, dan sekaligus ada satu roda kecil di belakang kepalanya yang tidak masuk ke tempatnya. *Goresan itu.* Kalau peti itu tertutup sejak tahun 318, siapa yang berdiri di sana, lima belas kali, dengan darah yang belum lagi hitam di garis terakhir? Noda setua seabad tidak berwarna begitu. Ia tahu warna noda. Tetapi gadis di sebelahnya duduk dengan bahu yang turun, untuk sekali ini tidak menyindir, dan Isaura sangat lelah menjadi orang yang memeriksa.

“Waktu di dalam sana,” tanyanya hati-hati, “kamu tidur?”

“Tidak.” Ringan sekali. “Badannya beku. Persis seperti orang mati, tidak bernapas, tidak bisa membuka mata. Kepalanya saja yang jalan terus.” Ia mengangkat bahu. “Kaus kakimu bolong.”

Butuh sesaat sebelum kalimat itu sampai seluruhnya. *Kepalanya saja yang jalan terus.* Isaura pernah terkurung di ruang bawah gudang selama satu sore, waktu berumur delapan tahun, dan masih ingat bagaimana suara jantungnya menjadi terlalu besar untuk ruangan itu. Satu sore. Ia mencoba mengalikannya dan angka-angkanya tidak mau berdiri. Ia memikirkan kuku yang menggaruk ke atas, ke langit-langit batu, berkali-kali di tempat yang sama. Ia membuka mulut.

“Dan Zerakh itu siapa?” Ia mendengar dirinya bertanya, karena pertanyaan yang satunya terlalu besar untuk mulutnya. “Yang disebut imam itu. Dia berdoa kepadanya.”

Untuk pertama kali malam itu, bayangan di dinding pondok di belakang mereka lebih gelap daripada malamnya.

“Jangan sebut di luar rumah,” kata Ysolde. Lalu, terlalu ringan, tanpa menoleh, “Dongeng. Untuk menakuti anak kecil supaya tidak mencuri.”

“Imam itu bukan anak kecil.”

“Mereka semua anak kecil kalau sudah gelap.”

Di belakang mereka, dari bilik, terdengar Wren mengigau dengan sangat sopan. Titik kuning di Skerrin tinggal tiga, lalu dua. Isaura melihat bahwa setiap kali satu padam, jari-jari di tepi selimut itu mengencang.

* * *

Malam berikutnya, sebelum tidur, Isaura menyalakan sebatang lilin dan menaruhnya di atas peti kayu di antara alas tidur mereka.

Persediaan mereka sebelas batang, dari lemak domba, dibuat sendiri. Baunya seperti kaki. Ia menaruhnya di mangkuk pecah supaya aman, lalu berbaring, menarik selimut, dan memejamkan mata.

“Kamu lupa mematikan lilinnya,” kata Ysolde.

“Tidak.”

“Kamu mau *membakar lilin sambil tidur?*”

“Aku kadang-kadang bangun malam,” kata Isaura. “Tersandung.”

“Beginilah caranya sebuah kerajaan bangkrut. Satu lilin satu malam. Sebelas malam, habis. Kalau kamu bendaharaku, tanganmu sudah kupotong.” Selimut berdesir; ia berbalik menghadap cahaya itu. “Ratu yang takut tersandung di kamar sebesar lemari.”

“Silakan dimatikan kalau mau.”

Hening. Lemak itu mendesis.

“Aku tidak mengerjakan pekerjaan pelayan,” kata Ysolde, dan suaranya sudah terdengar jauh. “Besok kuberi hukuman yang ….”

Ia tidur. Begitu saja.

Isaura berbaring dan mendengarkan. Tidak ada yang bangun malam itu. Pintu tidak dibuka. Setiap kali ia terjaga, dekat tengah malam, dekat pagi, napas di seberang lilin itu panjang dan bodoh dan sedikit tersumbat. Ia belum pernah melihat Ysolde tidur nyenyak. Wajahnya, tanpa seseorang yang menjalankannya dari dalam, muda sekali. Ada bekas liur di sudut mulutnya.

Ysolde tidur telentang, lurus, dengan kaki rapat. Kedua tangannya terlipat di dada, yang kanan di bawah, yang kiri di atas.

Isaura memandangi tangan-tangan itu lama. Kemudian ia mengulurkan lengannya melintasi peti kayu, dan dengan dua jari, pelan-pelan, seperti memindahkan anak kucing, ia mengambil tangan yang di atas dan menaruhnya di samping, di atas jerami. Ysolde mendengus. Ia tidak bangun. Setelah beberapa saat ia berguling, menarik lututnya, dan meringkuk.

Kata para pengasuh, api hanya untuk yang hidup. Isaura memandangi nyala kecil itu, yang entah kenapa condong sedikit ke seberang, sampai ia pun tertidur.

Paginya Isaura kepanasan. Ada berat yang tidak dikenalnya di atas tubuhnya. Ia membuka mata dan menemukan dua selimut, dan di atas dua selimut itu jubah imam. Ysolde di tempatnya sendiri, meringkuk di balik sehelai kain karung dengan bibir agak biru.

“Selimutmu,” kata Isaura.

“Gigimu berbunyi semalaman.” Satu mata merah terbuka, menuduh. “Kalau kamu mati kedinginan, aku yang repot.”

Sesudah itu lilin dinyalakan setiap malam. Tidak pernah dibicarakan. Setiap malam Ysolde memakinya, dengan perbendaharaan yang terus bertambah, dan setiap pagi selimutnya berada di atas Isaura. Dan ketika lilin tinggal tiga batang, Isaura turun ke Skerrin dan menukarkan dua hari menggunting bulu domba dengan sekantong lemak. Ia pulang berbau kandang dengan gunting yang melepuhkan ibu jarinya. Di meja sudah ada mangkuk air dingin, kain, dan Ysolde yang memandangi ibu jarinya sendiri dengan marah.

“Seorang ratu,” katanya, “menggunting bulu domba untuk upah.”

“Kita perlu lemak.”

“Seorang ratu *punya* domba. Seluruh lembah itu dombamu. Kamu turun ke sana dan bilang, kirimkan lemaknya, dan mereka mengirimkannya, dan berterima kasih karena cuma lemaknya.” Ia meraih pergelangan Isaura dan menekan tangannya ke dalam air, tidak lembut. “Jangan sampai terjadi lagi. Suruh Tikus.”

“Dia sembilan tahun.”

“Aku umur sembilan sudah—” kata Ysolde, dan berhenti. Ia memandangi air di mangkuk itu sampai permukaannya tenang. “Pokoknya jangan kamu.”

Mereka tidak pandai mengucapkan terima kasih, kedua-duanya. Isaura merendam ibu jarinya, dan Ysolde mengembuskan napas lega, dan itu cukup.

* * *

“Goyang!” kata Wren. “Goyang, goyang, *lihat!*”

Gigi itu gigi atas, sebelah kiri. Ia sudah menggoyang-goyangkannya selama seminggu, dan memperlihatkannya kepada Una Brannoch, kepada kedua ayam, dan kepada Corwin Pike yang mampir membawa garam dan memandangi pondok mereka yang sudah rapi dengan senyum yang tidak sampai ke mata. Pada pagi yang cerah itu Wren menggigit kerak roti, berhenti, dan memasukkan jarinya ke mulut. Lalu ia mengangkat jarinya ke cahaya. Sebutir kecil, putih, dengan setitik merah di pangkalnya.

“Aku ompong!” serunya dengan bahagia.

“Boleh kulihat?”

Ysolde sudah meletakkan pisaunya. Ia mengulurkan telapak tangan di atas meja, terbuka, dan Wren, yang memperlihatkan segalanya kepada siapa pun, menjatuhkan gigi itu ke sana. Ysolde membaliknya dengan kuku. Ia menahannya di bawah cahaya jendela, dan memutarnya pelan-pelan.

“Bagus sekali,” katanya. “Utuh. Tidak ada lubangnya.” Suaranya manis. Isaura mengangkat muka dari cucian. “Mau kamu apakan?”

“Kak Isa yang simpan?”

“Berikan padaku saja. Kutukar dengan sesuatu. Kamu mau apa? Kancing?”

“Kakak buat apa giginya?”

“Aku suka benda kecil,” kata Ysolde. “Sama seperti kamu.”

Suaranya terlalu manis. Kelak Isaura berpikir bahwa justru itulah yang janggal, sama sekali bukan kata-katanya. Ysolde menyuruh. Ysolde melarang. Ysolde memberi perintah kepada roti. Dalam enam minggu ia belum pernah *meminta*, dan belum pernah bicara dengan nada seperti madu di bibir orang mati.

Isaura mengeringkan tangannya dan mengambil gigi itu dari telapak Ysolde.

“Gigi susu dibuang ke sungai,” katanya.

“Itu takhayul.”

“Itu adat. Ayo, Wren. Pakai sepatumu.”

Air sungai kecil itu jernih sampai ke batu-batunya, dan matahari bergerak-gerak di dasarnya. Wren berdiri di atas batu dengan gigi itu dalam kepalan.

Semua anak di lembah melakukan ini. Isaura melakukannya, di jembatan istana, dipegangi dari belakang supaya tidak jatuh. Cassian yang memeganginya. Ia bisa merasakan tangan itu di pinggangnya kalau ia memikirkannya, jadi ia tidak memikirkannya.

Ada yang berkata supaya gigi barunya sekeras batu sungai. Ada yang berkata supaya gigi itu sampai ke laut dan melihat dunia. *Jangan pernah ditanam*, kata pengasuhnya; dan ketika Isaura bertanya kenapa, perempuan itu, yang punya jawaban untuk segalanya, berpikir dengan dahi berkerut, lalu berkata bahwa memang begitu.

“Ayah bilang gigi pertamaku sampai ke Tavrin,” kata Wren. Ia menggosok-gosok gigi itu dengan ibu jari. Ia jarang menyebut ayahnya. Kalau menyebutnya, ia selalu menunggu sesudahnya, dengan kepala agak miring, seperti orang yang menjatuhkan batu ke dalam sumur. “Ayah masih marah tidak, ya, kita pergi?”

“Ayahmu tidak marah.”

“Terus kenapa dia tidak datang?”

“Karena dia malu,” kata Isaura. Itu jawaban paling jujur yang bisa ia berikan kepada anak sembilan tahun, dan ia melihat Wren menyimpannya di suatu tempat untuk diperiksa nanti.

“Selamat jalan,” kata Wren, dan melempar. Gigi itu tidak berbunyi. Sesaat kelihatan putih di dalam air, lalu tidak kelihatan.

Ysolde bersandar di ambang pintu pondok ketika mereka kembali. Ia menonton dari sana sejak tadi.

“Sayang sekali,” katanya.

* * *

Gelang itu datang pada malam hari, empat hari kemudian.

Di luar angin ribut. Mereka bertiga di dapur; Isaura menambal rok, Wren menjajarkan isi sakunya di atas meja dan menerangkan asal usul setiap benda kepada katak, yang dinamainya Tuan Untung dan yang kini tinggal di dalam ember dengan status tamu. Koleksi yang lama tertinggal di Sicklemere, bersama bajunya, dan Wren menyebutnya dengan suara direndahkan. Yang baru terdiri atas sebelas benda. Tujuh di antaranya kancing.

Ysolde duduk paling dekat dengan tungku. Di pangkuannya ada seutas benang merah. Isaura tidak ingat mereka punya benang merah; mungkin dari keranjang Corwin. Jari-jari Ysolde bergerak cepat dan kecil, melilit, menyelipkan, menarik. “Itu apa?” tanya Isaura.

“Benang,” kata Ysolde.

“Aku lihat itu benang.”

“Kalau begitu jangan bertanya.”

Ysolde tidak pernah bisa memegang sapu, tetapi untuk hal seperti ini tangannya terampil sekali. Simpul demi simpul terbentuk, rapat, rumit, masing-masing masuk ke yang berikutnya, sampai kelihatan seperti tulang punggung ular yang sangat kecil.

Setiap beberapa simpul ia berhenti, membasahi benang itu dengan ujung lidahnya, dan mendengarkan. Isaura tidak bisa menyebutnya dengan kata lain. Lalu ia tampak ragu, dan melihat ke arah Wren, dan meneruskan.

“Tikus. Tangan.”

Wren mengulurkan kedua tangannya. Ysolde memilih yang kiri. Ia melilitkan benang itu di pergelangan, mengukurnya, dan mengikat ujungnya dengan sebuah gerakan yang tidak bisa diikuti mata.

“Bagusnya!” kata Wren. “Ini buat aku? Kenapa?”

“Supaya Tikus tidak hilang. Yang milikku tidak boleh hilang.” Ia memutar simpul itu ke sisi dalam pergelangan, di atas urat. “Kalau tersesat, pegang ini. Aku akan tahu kamu di mana.”

“Betulan?”

“Aku tidak pernah bergurau soal simpul.”

Wren memutar-mutar pergelangannya di depan api. Kemudian wajahnya menjadi sungguh-sungguh. Ia menghadap ke jajaran di atas meja. Ia berpikir lama, jarinya melayang dari yang satu ke yang lain, dan akhirnya mengambil sebuah kancing tanduk berwarna gelap dengan sebuah guratan putih seperti bulan, jelas-jelas yang terbaik dari tujuh, dan menaruhnya di telapak tangan Ysolde.

“Tukar,” katanya. “Biar adil. Kalau cuma dikasih, nanti Kakak rugi.”

Ysolde melihat kancing itu.

Ada sesuatu yang terjadi di wajahnya, atau ada sesuatu yang berhenti terjadi. Isaura melihatnya dari seberang meja, dengan jarum di udara. Selama sekejap gadis itu tidak tahu harus berbuat apa dengan tangannya sendiri. Bayangannya di dinding, besar dan bungkuk karena api rendah, mengatupkan tangan. Lalu Ysolde mengatupkan tangannya.

Isaura mengerjap. Apinya bergoyang; memang susah melihat apa-apa.

“Upeti,” kata Ysolde akhirnya. Suaranya tidak seperti biasa. “Kecil sekali.” Dan ia memasukkan kancing itu ke dalam saku.

Tangannya tetap berada di dalam saku itu sampai mereka pergi tidur.

Sepanjang esok harinya Wren memamerkan gelang itu. Kepada ayam-ayam. Kepada Una, yang datang membawa bawang. Una memandanginya lebih lama daripada yang diperlukan untuk memandang gelang seorang anak, bertanya siapa yang membuatnya, dan sesudah mendengar jawabannya berkata bahwa ia harus pulang sebelum hujan, padahal tidak ada awan.

“Una kenal simpulnya?” tanya Isaura, mengantarnya sampai ke pagar.

“Tidak,” kata Una. Ia mengunyah bibirnya. “Itu yang tidak kusukai. Aku kenal semua simpul.”

Malamnya, ketika lilin sudah dinyalakan dan sudah dimaki, Wren berbaring dengan lengan terangkat ke atas, mengagumi pergelangannya dalam cahaya.

“Kak Merah,” katanya, mengantuk. “Siapa yang mengajari Kakak bikin simpul begini?”

Tidak langsung ada jawaban. Lemak di lilin mendesis.

“Seseorang yang tidak memakainya dengan benar,” kata Ysolde.

Isaura mendengarnya, hendak bertanya, dan tidak bertanya. Ia semakin mahir. Di luar hujan mulai turun, sungguh-sungguh turun, untuk pertama kali dalam tiga tahun, di seluruh lembah Wend, sampai ke selatan, sampai ke atap-atap Aurelyth yang kering. Di bawah salah satu atap itu, seorang juru arsip yang tidak bisa tidur sedang menghitung halaman sebuah buku, dan mendapati bahwa jumlahnya kurang satu.`
},
{
  id: "b11", label: "Bab 11", title: "Halaman yang Dipotong",
  scene: "assets/images/scenes/s11.webp", mood: "archive", ambient: ["rain"], music: "theme",
  text: `*Perrault Nim, penjilid buku. Mencium setiap buku baru sebelum membacanya, dan menyebut baunya kepada orang yang tidak bertanya.*

Maren Holt menghitung sekali lagi, kali ini dari belakang.

Seratus dua belas, seratus sebelas, seratus sepuluh. Ia membasahi ujung jarinya pada spons, membalik lembar, dan tidak terburu-buru. Buku Silsilah Velmere tebalnya sejengkal. Setiap lembarnya kulit anak sapi, setiap lembarnya bernomor di sudut kiri bawah dengan tulisan juru arsip yang sudah menjadi debu, dan setiap juru arsip Rumah Tinta, pada hari pertama bekerja, disuruh menghitungnya supaya tahu apa artinya bertanggung jawab atas sesuatu. Seratus dua belas lembar. Maren menghitungnya sebelas tahun yang lalu. Ia tidak pernah punya alasan untuk mengulanginya.

Nomor di sudut lembar terakhir seratus dua belas. Ketika hitungannya sampai ke sampul depan, yang ada di mulutnya angka dua.

“Baik,” kata Maren kepada ruangan yang kosong.

Kemarin Kanselir Dray datang sendiri. Ia berdiri di antara rak dengan topi di tangan, memandangi langit-langit yang bocor, dan mengeluh tentang harga genting. Ketika akhirnya ia sampai pada maksudnya, suaranya diturunkan, padahal hanya ada mereka berdua dan seekor kucing. Ratu belum ditemukan. Putri kecil itu juga belum. Sudah hampir dua bulan. Kalau yang terburuk terjadi, takhta harus jatuh kepada seseorang, dan Dewan Lumbung akan menanyakan silsilah.

“Tahun 318 jatuh ke sepupu jauh,” katanya. “Cari yang seperti itu. Sejauh apa pun. Seorang tukang sepatu pun boleh, asal darahnya benar.”

“Tidak ada, Tuan.”

“Kamu belum mencarinya.”

“Saya hafal,” kata Maren. “Cabang sepupu itu yang naik tahun 318. Sejak itu mereka cabang utamanya. Cabang yang lain habis oleh batuk merah dan perang perbatasan. Yang tersisa Yang Mulia, Bapa Cassian yang sudah melepas haknya, dan putrinya.”

Oswin Dray melihat topinya.

“Cari saja,” katanya. “Supaya aku bisa bilang sudah dicari.”

Jadi Maren mencari. Kebanyakan orang mengira pekerjaan juru arsip adalah mengetahui. Sebenarnya pekerjaan itu adalah memeriksa hal-hal yang sudah diketahui, terus-menerus, dan menerima dengan lapang dada bahwa hampir selalu memang begitu. Maren cocok untuk itu. Umurnya tiga puluh empat, rambutnya dijepit dengan dua pena patah, dan ia tidak percaya pada kebetulan, firasat, maupun siapa pun yang memulai kalimat dengan *sudah tentu*.

Ia membuka buku itu lebar-lebar di bawah lampu dan menekan punggungnya sampai jilidannya merekah.

Di halaman seratus delapan tertulis Halvard Velmere, menikah dengan Maelis dari Wangsa Tarne. Di halaman seratus sembilan Lucan, sulung, lahir tahun 370, wafat 392 karena wabah. Lalu halaman berikutnya, Isaura, lahir 387. Di antara keduanya, jauh di dalam lipatan, tempat benang masuk ke punggung buku, berdiri sebilah tepi kulit. Tingginya sama dengan buku itu. Lebarnya tidak sampai setengah kuku.

Maren mengusapnya. Pinggirnya halus sekali. Orang yang merobek halaman karena marah meninggalkan gigi-gigi. Orang ini memakai penggaris dan pisau yang baru diasah, dan memotong dari atas ke bawah satu kali, tanpa berhenti. Kemudian ia mengubah nomor halaman Isaura. *Seratus sepuluh*, kata sudut kiri bawahnya sekarang, dan ketika Maren memiringkan lampu, di bawah angka yang terakhir masih tampak bekas goresan pisau, tempat angka yang lama dikikis.

Sesudah halaman Isaura hanya ada satu lembar lagi, kosong, disediakan untuk anak-anaknya. Nomor di sana tidak diubah. Barangkali orang itu tidak menyangka ada yang akan membaca lembar yang tidak ada tulisannya. Barangkali juga tangannya sudah gemetar.

Maren menahan napas dan mencium lipatan itu, sebab debu seratus tahun dan debu dua puluh tahun berbeda baunya. Potongan itu tidak tua. Orang yang memegang pisaunya bisa jadi masih hidup, masih makan siang, masih menandatangani sesuatu.

Lucan. Seseorang. Isaura.

Kucing itu melompat ke meja dan duduk tepat di atas Halvard. Maren mengangkatnya, menaruhnya di lantai, dan pergi mencari sesuatu yang lebih bisa dipercaya daripada silsilah.

* * *

Buku bisa dipotong. Dapur tidak.

Itu salah satu dari sedikit keyakinan Maren. Orang yang ingin mengubah masa lalu pergi ke silsilah, ke surat-surat, ke prasasti. Mereka tidak akan ingat bahwa di ruang bawah ada empat puluh tahun catatan belanja kepala dapur, terikat tali rami dan berbau bawang, karena mereka tidak tahu bahwa catatan itu ada. Orang seperti itu tidak pernah berpikir tentang siapa yang membeli bawangnya.

Ia menurunkan tahun 380. Ia menurunkan 384, 388, 391. Lampunya ia gantung di paku. Tiga jam kemudian kedua lengannya hitam sampai ke siku dan ia menemukan mentega.

*Untuk kamar anak-anak, sarapan: tiga mangkuk bubur, satu tanpa kismis.*

Tahun 388. Lucan delapan belas tahun, Isaura satu tahun. Bayi satu tahun barangkali bisa makan bubur. Berarti dua mangkuk. Maren mencari hari berikutnya. Tiga mangkuk, satu tanpa kismis. Hari berikutnya lagi. Ia mundur ke 384, sebelum Isaura lahir. Dua mangkuk, satu tanpa kismis. Ia mundur ke 375. Dua.

Bisa saja ada tamu, tentu. Sepupu yang menginap, anak duta besar. Maren memaksa dirinya mencari tamu itu. Ia membaca tiga musim penuh dan tidak menemukan satu pun tamu yang makan bubur di kamar anak-anak setiap pagi selama belasan tahun, juga ketika istana dikarantina, juga pada hari ratu melahirkan.

Tiga anak raja, bukan dua. Salah satunya tidak suka kismis.

Ia menemukan yang lain juga, dengan cepat, sekarang setelah ia tahu bentuk lubangnya. Tiga pasang sarung tangan musim dingin. Tiga lembar selimut. Dan setahun sekali, di awal musim gugur, dengan tulisan kepala dapur yang bulat dan senang: *Kue ulang tahun, besar. Gula dua kali lipat, atas permintaan beliau.*

Lucan lahir di musim panas. Isaura lahir di musim dingin. Kue itu ada setiap tahun dari 374 sampai 392.

Musim gugur 393 tidak ada kue. Kepala dapur itu menuliskan *Kue* di awal barisnya, lalu berhenti. Ada titik tinta besar di situ, tempat pena ditahan lama di atas kertas. Sesudahnya ia menulis *lentil*, biji pipih yang direbus tanpa garam di rumah orang berkabung, dan di bawah kata itu halamannya kosong.

Maren menyelipkan jarinya pada halaman itu dan duduk di atas peti bawang.

Keesokan harinya ia mengunjungi Bet Hollis, yang sudah menjahit untuk istana sebelum Maren lahir, dan sekarang tinggal di kamar di atas tukang lilin yang tutup. Umur Bet delapan puluh satu. Jari-jarinya sudah bengkok, tetapi masih bergerak-gerak di pangkuan sepanjang mereka bicara, melipat sesuatu yang tidak ada.

Bet senang ada tamu. Ia menyuruh Maren mengambilkan kotak kain perca dari bawah ranjang, dan di atas selimut mereka membentangkan istana itu sepotong demi sepotong, tirai kamar raja, seragam penjaga sebelum warnanya diganti, lapisan jubah penobatan. Setiap potongan ada ceritanya. Ingatan Bet lebih baik daripada separuh rak di Rumah Tinta.

“Dan ini?” Maren mengangkat secarik beludru merah tua, tidak lebih besar daripada daun.

“Oh, itu ….” Bet mengambilnya, mengusapnya ke arah bulunya, lalu melawan arahnya. Ia menaruhnya kembali tanpa menjawab. Sebentar kemudian ia sudah bercerita tentang hal lain. “Pangeran Lucan,” katanya dengan sayang. “Tidak pernah bisa diam waktu diukur. Geli, katanya. Selalu robek di siku.” Ia mengangguk-angguk. “Yang kecil juga manis. Isa. Ratu, maksudku. Dia ingin baju yang ada kantongnya.”

“Dan yang satu lagi?”

“Yang satu lagi tidak suka renda.”

Ruangan itu tenang. Bet masih tersenyum. Maren menunggu, dan melihat senyum itu tertinggal di wajah tuanya, tanpa sesuatu di belakangnya yang menahannya di sana, sampai pelan-pelan turun.

“Siapa yang tidak suka renda?” tanya Bet.

“Ibu yang baru saja bilang.”

“Aku menjahit gaun merah.” Suaranya berubah. Ia melihat tangannya. “Beludru. Aku ingat beludru itu, mahal sekali, dari Vessaly, aku takut memotongnya. Lehernya tinggi. Tidak ada rendanya. Aku ingat *kelimnya*, Nak, aku menjahitnya tiga kali karena dia sudah tinggi lagi. Dia berdiri di atas bangku. Di situ. Dan dia bilang ….” Jari-jari itu berhenti bergerak. “Aku tidak tahu dia bilang apa. Kenapa aku menjahit gaun? Ratu Maelis tidak pernah pakai merah.”

“Berapa ukuran pinggangnya?”

“Dua puluh tiga,” kata Bet langsung. Lalu matanya penuh air, dan ia tampak lebih malu daripada sedih. “Aku sudah tua,” katanya. “Kepalaku. Maaf, ya. Kepalaku ini.”

Maren memegang tangannya. Ia bukan orang yang pandai dalam hal-hal seperti itu, jadi ia hanya memegangnya, agak terlalu erat, dan berkata bahwa kepala Ibu tidak apa-apa. Ia mengatakannya dengan kemarahan yang membuat Bet Hollis memandangnya heran.

Sebelum pulang Maren meminta secarik beludru itu. Bet memberikannya dengan senang hati. Ia tidak ingat dari mana asalnya.

* * *

Kamar Maren di lantai paling atas Rumah Tinta cukup untuk satu ranjang dan satu peti. Jendelanya menghadap ke sungai. Dari bawah ranjang ia menarik sebuah map kulit yang tidak ada dalam daftar inventaris mana pun.

Ia punya halaman yang hilang juga. Hanya saja yang ini ada di dalam kepalanya.

Kertas di dalam map itu tinggal satu, disalin berkali-kali selama bertahun-tahun, setiap kali lebih rapi. Tiga belas baris. Mereka semua pelayan. Mereka semua dikirim oleh orang tua yang tidak sanggup memberi makan mereka, sebab di istana paling tidak ada bubur. Umur mereka antara tujuh dan dua belas tahun. Dalam waktu dua tahun, dari akhir 389 sampai 391, satu demi satu, mereka tidak ada di ranjangnya pada pagi hari.

Kabur, kata kepala rumah tangga istana. Anak-anak memang kabur.

*Tilda Wray, 9. Hob Fenner, 10. Nessa Croft, 7. Jory Croft, 9, kakaknya.* Jory hilang sebelas hari sesudah Nessa. Orang berkata ia pergi mencari adiknya. Maren membayangkannya kadang-kadang, kalau sedang tidak hati-hati.

Maren mengenal mereka semua, dengan cara anak-anak saling mengenal. Tilda bisa bersiul lewat lubang giginya. Hob takut pada angsa, dan berjanji akan tumbuh sampai angsa yang takut kepadanya. Nessa tidak bisa tidur tanpa celemek ibunya, yang ia gulung dan ia peluk seperti boneka, dan pada pagi Nessa tidak ada, celemek itu masih di ranjangnya. Maren pernah mengatakannya kepada kepala rumah tangga istana. Anak yang kabur pasti membawa celemeknya, katanya. Maren berumur dua belas. Orang itu memberinya kue dan menyuruhnya kembali bekerja.

Baris yang ketiga belas kosong. Seorang anak perempuan, itu saja yang ia tahu, baru seminggu di dapur, belum sempat dicatat. Seorang tukang cuci ingat ada anak baru yang kecil sekali. Seorang yang lain ingat kepangnya. Tidak ada yang ingat bertanya siapa namanya. Setiap kali Maren menyalin daftar itu, ia menulis angka tiga belas dan sesudahnya membiarkan ruang selebar sebuah nama.

Dan baris yang pertama.

*Pip Holt, 8.*

Maren berumur sebelas tahun waktu itu. Mereka berdua tidur di kamar pelayan di dekat tangga belakang, ranjang susun, ia di atas dan Pip di bawah. Pip selalu bernyanyi sambil menggosok panci. Ia bernyanyi dengan sepenuh hati dan terlambat setengah ketukan, setiap lagu, selalu, sampai para koki menyerah dan ikut terlambat bersamanya. Malam itu Maren terbangun oleh pintu yang dibuka.

Yang ia punya hanya ini. Pintu, setengah terbuka. Lorong di belakangnya gelap, padahal lampu lorong selalu menyala. Seseorang berdiri di ambang, memegang sebuah lampu yang juga tidak menyala. *Aku tidak suka sendirian*, kata orang itu, atau sesuatu yang artinya begitu, dengan suara yang enak didengar. *Siapa yang mau menemaniku?* Lalu bunyi telapak kaki Pip di lantai, dan bisikannya, *tidur lagi, Mar, aku cuma sebentar*, bangga sekali karena dipilih.

Maren mengintip ke bawah dari pinggir ranjang. Ia melihat sepasang sepatu.

Sepatu itu ia ingat sampai ke jahitannya. Kulit abu-abu yang lembut, dengan gesper perak berbentuk daun, dan di gesper yang kiri daunnya patah separuh. Kaki orang kaya. Ujungnya menghadap ke arah mereka. Kemudian ia mendongak, dari sepatu ke rok, dari rok ke tangan yang memegang lampu, naik, naik, seperti yang sudah ribuan kali ia ulangi, dan di tempat seharusnya ada wajah, ia sampai ke tidak ada apa-apa.

Bukan gelap. Ia bisa menerima gelap. Tempat itu kosong dengan cara yang halus, tepinya rata.

Selama dua puluh tiga tahun Maren mengira yang rusak adalah dirinya. Anak umur sebelas, ketakutan, lalu bersalah. Tabib yang pernah ia tanyai berkata bahwa pikiran memang suka menutup-nutupi. Ia menerimanya, sebab itu penjelasan yang masuk akal, dan sebab itu berarti ini salahnya, dan orang lebih mudah hidup dengan kesalahan daripada dengan lubang.

Sekarang ia duduk di tepi ranjang dengan daftar itu di pangkuan. Di benaknya ada sebilah tepi kulit, setengah kuku, dipotong dengan penggaris.

Kue terakhir tahun 392. Anak-anak itu berhenti hilang tahun 391.

*Kebetulan*, kata sebuah suara yang masuk akal.

“Sudah tentu,” kata Maren.

* * *

Imam itu datang sebelum tengah hari, dengan empat penjaga dan surat bersegel Sabit.

Ia sopan. Bruder Colm, katanya, dari Sicklemere, dan ia sungguh menyesal merepotkan. Demi keselamatan catatan negara selama takhta kosong, Bapa Pemegang Sabit memerintahkan Rumah Tinta ditutup. Semua pintu dikunci, semua rak disegel. Para juru arsip boleh tetap tinggal di kamar mereka dan akan tetap dibayar, kalau nanti ada yang bisa dipakai untuk membayar.

“Ditutup sampai kapan?” tanya Maren.

“Sampai dibuka.”

“Itu jawaban yang bagus. Boleh saya tulis?”

Bruder Colm tersenyum dengan mata yang lelah. Ia berjalan menyusuri ruang baca, dan Maren melihat dari cara kepalanya bergerak bahwa ia tidak sedang melihat-lihat. Ia mencari sesuatu, dan ia sudah diberi tahu di mana. Di depan Buku Silsilah yang masih terbuka di atas meja ia berhenti. Ia menutupnya dengan lembut. Diikatnya buku itu dengan pita, disegelnya, lalu diberikannya kepada seorang penjaga.

“Ada yang meminjam ini belakangan?”

“Kanselir minta dicarikan sepupu,” kata Maren.

“Ketemu?”

“Tidak ada, Bruder. Memang sudah habis.”

Orang itu mengangguk, dan ada kelegaan yang tidak sempat disembunyikannya. “Yang sudah habis tidak usah dicari lagi,” katanya. “Kasihan yang mencari.”

Catatan dapur tahun 392 ada di balik rok Maren, terikat di pahanya dengan dua pita dan sepotong tali rami. Tahun 388 di paha yang satunya. Yang lain-lain sudah ia kembalikan ke bawah tumpukan bawang. Sepanjang percakapan itu sudut jilidannya menusuk lututnya. Ketika para penjaga lewat, ia menepi dan menunduk sedikit, seperti yang selalu dilakukan juru arsip, dan tidak seorang pun dari mereka melihatnya. Itu keuntungan pekerjaannya. Sebelas tahun orang memandang ke arahnya dan yang mereka lihat rak.

Pintu besar dikunci dari luar. Bunyinya bergema lama.

Malamnya Maren mengeluarkan kedua buku catatan itu dan menaruhnya di lantai kamar, berdampingan dengan daftarnya. Tiga belas anak. Satu gaun merah tanpa renda. Bubur tanpa kismis. Di atas semuanya ia menaruh carikan beludru itu, yang dalam cahaya lampu hampir hitam. Hujan memukul-mukul atap; sudah lama sekali tidak ada hujan seperti itu, dan di seberang sungai orang keluar ke jalan dan berdiri saja di bawahnya dengan muka tengadah.

Maren mengambil selembar kertas yang bersih. Kertas mahal sekarang, dan ia tidak pernah membuangnya untuk hal yang belum pasti. Ia mencelupkan pena. Di tengah-tengah halaman itu, dengan tulisan resmi, tulisan yang dipakai untuk nama raja-raja, ia menulis satu kata.

*Siapa?*

Tinta itu mengering. Ia memadamkan lampu untuk menghemat minyak dan berbaring menghadap dinding.

Malam itu ia bermimpi seperti biasa, tetapi kali ini kamarnya kamar yang sekarang. Di lorong ada bunyi langkah yang tenang, tidak terburu-buru. Langkah itu mendekat, dan di celah di bawah pintunya, sepasang sepatu abu-abu berhenti.`
},
{
  id: "b12", label: "Bab 12", title: "Tepung di Tangan",
  scene: "assets/images/scenes/s12.webp", mood: "hearth", ambient: ["fire"], music: "theme",
  text: `*Jessamy Rudd, penenun. Selalu menyelipkan satu benang warna salah, supaya kainnya tahu siapa yang membuatnya.*

Adonannya mengembang.

Isaura berdiri di dapur pondok, dan cahaya di jendela berwarna seperti sore di musim gugur, meskipun ia tahu di luar sana seharusnya malam. Itu tidak mengganggunya. Di depannya ada meja dari pintu bekas, dan di atas meja ada adonan yang lembut, hidup, dan kira-kira seberat bayi. Ia menekannya dengan pangkal telapak. Adonan itu mendorong balik.

“Jangan terlalu lama,” kata Ysolde. “Nanti keras.”

Ia duduk di atas karung tepung dengan kaki tersilang dan sedang berusaha mengupas apel. Kupasannya tebal-tebal. Ada yang lain pada dirinya, dan Isaura memandanginya beberapa saat sebelum menemukannya. Tidak ada yang condong ke arahnya. Api di tungku berdiri lurus. Bayangan Ysolde duduk di lantai, melakukan apa yang ia lakukan, pada saat ia melakukannya. Dan ia tidak berbau cengkih. Ia berbau apel, tepung, dan sedikit keringat.

“Coba nyalakan lilin itu dari sini,” kata Isaura.

“Mana bisa. Jauh.” Ysolde mengernyit pada apelnya. “Memangnya aku apa?”

“Tidak tahu,” kata Isaura. “Aku lupa.”

Itu jawaban yang memuaskan mereka berdua. Tidak ada mahkota juga di dapur itu, dan tidak ada yang mencarinya.

Ysolde mencoba juga, sebentar, demi keadilan; ia menunjuk lilin itu dengan pisau apelnya dan berkata, “Nyala.” Lilin itu tidak berbuat apa-apa. Ia mengangkat bahu, turun dari karung, berjalan ke seberang dapur, dan menyalakannya dengan batu api seperti orang lain. Percobaan ketiga baru berhasil.

Ibu jarinya kena. Ia mengumpat dan mengisapnya, dan Isaura memeriksa ibu jarinya sendiri karena kebiasaan. Tidak ada apa-apa di sana. Tidak ada garis merah jambu di sisi tubuhnya. Rasa sakit itu hanya milik Ysolde, kecil, dan sebentar lagi hilang.

“Kenapa ketawa?” tanya Ysolde dengan jari di mulut.

“Tidak apa-apa. Kamu payah sekali.”

“Aku yang menemukan apelnya.”

Isaura membentuk adonan itu menjadi bulat dan menepuknya. Di luar pintu ada seseorang yang sebentar lagi akan masuk; ia tidak tahu siapa, dan tidak cemas, karena sudah ada cukup kursi. Ysolde memotong apelnya menjadi dua, melihat kedua potongannya, dan menyodorkan yang lebih besar.

“Ini,” katanya. “Kamu yang masih tumbuh.”

Isaura mengulurkan tangan.

Isaura terbangun dengan tangan terulur. Kamar itu kelabu oleh subuh. Lilin tinggal sekuku, dan hujan berdetik di atap. Ia berbaring diam dan membiarkan mimpi itu surut, dengan rasa kehilangan yang konyol; ia tidak sempat mencicipi apelnya.

Lalu ia hendak mengusap mata, dan melihat telapaknya.

Putih. Di garis-garis tangannya, di sela jari, di bawah kuku. Ia menggosokkan ibu jari ke telunjuk. Halus, kering. Ada gumpalan kecil adonan, sudah setengah mengeras, di buku jari kelingking.

Ia mendekatkan tangannya ke hidung. Ragi. Dan, samar sekali, apel.

Mereka tidak punya tepung. Tepung yang terakhir habis dua hari yang lalu. Karungnya sendiri sudah ia cuci dan ia jemur untuk dijadikan celemek.

Sesuatu bergerak di seberang peti kayu. Ysolde sudah duduk di atas alas tidurnya, membelakanginya, dan sedang menggosok-gosokkan kedua tangan ke rok. Ia menggosoknya dengan keras, bolak-balik. Serbuk putih melayang di cahaya. Ketika ia merasa sedang dilihat, bahunya berhenti.

“Kamu juga?” kata Isaura.

“Diam.”

“Aku mimpi tentang—”

“Aku tidak bermimpi,” kata Ysolde. “Aku tidak pernah bermimpi. Dan kamu tidak bertanya.” Ia berdiri, menarik jubah imam itu melewati kepalanya, dan pergi menimba air. Ia menimba lama sekali. Dari jendela Isaura melihatnya berdiri di dekat sumur dengan kedua tangan terendam dalam ember, dalam hujan, tidak membasuh apa-apa.

Di atas selimut Ysolde, di tempat gadis itu tadi duduk, tertinggal secuil kulit apel, tipis melingkar. Ketika Isaura mengulurkan tangan untuk memungutnya, di sana hanya ada bayangan lipatan kain.

* * *

Corwin Pike datang pada sore yang cerah, menuntun seekor keledai yang belum pernah mereka lihat.

“Punya sepupu,” katanya tentang keledai itu. Ia menurunkan garam, sekantong jelai, dan jarum untuk Wren yang sedang belajar menjahit kancing. Bulan lalu pipinya masih cekung. Sekarang sudah agak terisi. Sepatunya juga baru, dan ketika Wren memujinya, ia menarik kakinya ke bawah bangku. “Ladang di bawah sana mulai hijau, Nyonya. Di beberapa tempat. Orang-orang tidak mau bicara keras-keras tentang itu, takut tanahnya dengar.”

“Hijau?” Isaura meletakkan cuciannya. “Di mana?”

“Di Wend. Di sana-sini. Tidak ada yang tahu kenapa.”

Isaura harus duduk. Ia duduk di tangga batu, dengan kemeja basah di pangkuan. Sesuatu yang selama dua bulan ia pikul di antara tulang belikatnya bergeser sedikit, belum berani turun. *Aku lari dan tanahnya hijau.* Ia tidak tahu apa artinya. Ysolde, yang bersandar di ambang pintu dengan lengan terlipat, sedang memandang ke arah lembah dengan wajah orang yang diberi tahu bahwa besok hari pasar.

“Kabar lain?” tanya Isaura.

Corwin selalu punya kabar lain. Ia menyampaikannya sambil memeriksa kuku keledai, melirik sesudah setiap kalimat untuk melihat jatuhnya di mana. Nyonya Adela Orsolan sedang mengumpulkan orang di pesisir. Pemburu, pelaut, siapa saja yang mau, dan dibayar perak garam. Katanya untuk mencari anaknya. Katanya juga untuk lebih daripada itu. Orang-orang biara marah pada Bapa Cassian; ada yang sudah berani bilang di depan mukanya. Kota masih dijaga kanselir tua yang tidak pernah tidur itu.

“Dan tahanan mereka kabur,” katanya. “Pengawal Yang … pengawal yang di altar itu. Kakinya luka, tapi dia tetap bisa keluar lewat pintu depan, tengah malam. Arden, ya, namanya. Joss Arden. Ada imbalan buat yang menemukannya.”

“Joss,” kata Isaura.

Kemeja basah itu sudah jatuh ke tanah. Ia menutup wajahnya dengan kedua tangan dan mendengar dirinya tertawa, atau semacamnya. Di Buku Nama, pada halaman seratus empat puluh tiga, ada baris yang ia tulis di Celah Orrin dalam minggu pertama, *Joss Arden?*, dengan tanda tanya, dan setiap malam ia membuka halaman itu dan tidak sanggup mencoretnya atau melengkapinya. “Dia hidup. Wren! *Wren!* Kak Joss hidup!”

Wren muncul dari balik kandang ayam dengan jerami di rambut dan menjerit begitu keras sampai keledai itu mundur. Mereka berdua berputar-putar di halaman. Dia pasti ke sini, kata Wren, dia pasti sedang ke sini, dia akan bawa Buttercup, dan Isaura berkata iya, dan pada putaran ketiga ia melihat Ysolde.

Ysolde tidak bergerak dari ambang pintu. Ia tidak marah. Ia hanya memperhatikan wajah Isaura, dengan cermat, seolah ada tulisan kecil di sana. Lengannya masih terlipat.

“Siapa itu?” tanyanya.

“Sahabatku. Dia yang menahan mereka semua di altar. Aku kira dia ….” Isaura menyeka mata dengan lengan. “Kamu akan suka dia. Tidak. Kalian akan bertengkar setiap hari. Dia tidak bisa berhenti bercanda.”

“Joss Arden,” kata Ysolde, pelan, seperti orang mencoba apakah sebuah kunci masuk ke lubangnya.

“Iya.”

“Dia tinggal di istana?”

“Dari umur lima belas. Ibunya tukang roti di Gang Ragi. Bunda Nell.” Sekali dibuka, ia sulit berhenti. Ia bercerita tentang Joss yang pernah menyelundupkan seekor angsa ke dalam sidang dewan, tentang Joss yang menamai kudanya Buttercup, seperti bunga kuning kecil di tepi parit, supaya tidak ada yang berani menanyakan alasannya. Ia mendengar suaranya sendiri menjadi lebih muda.

Ysolde mendengarkan semuanya. Ia mengajukan pertanyaan di tempat yang tepat, berapa umurnya, tinggi atau tidak, pakai tangan kanan atau kiri. Orang yang tidak mengenalnya akan mengira ia tertarik.

“Dan dia akan ke sini,” kata Ysolde.

“Kalau dia bisa menemukan kita.”

“Terus nanti kamu pulang dengannya?”

Isaura belum memikirkan itu. Ia tertawa sedikit, karena pertanyaan itu begitu telanjang. “Pulang ke mana?” katanya. “Mereka masih mau menaruhku di atas batu.”

Ysolde mengangguk, seolah hal itu menyelesaikan sesuatu, meskipun wajahnya tidak kelihatan selesai.

“Itu nama lengkapnya?”

“Setahuku. Kenapa?”

“Tidak apa-apa,” kata Ysolde. “Nama yang gampang diingat.”

* * *

Corwin diminta tinggal untuk makan malam. Ia menolak dua kali dan menerima yang ketiga.

Ia sedang memberi minum keledainya di belakang ketika Wren masuk ke dapur, berjalan sangat biasa, terlalu biasa, dan berdiri di sebelah Isaura yang sedang memotong bawang.

“Kak,” katanya. “Perak garam itu bentuknya bagaimana?”

“Putih. Segi empat, kecil. Ada gambar kapalnya. Kenapa?”

“Pak Corwin punya banyak.”

Pisau Isaura berhenti.

“Di bawah pelana keledainya ada kantong,” kata Wren. “Aku tidak mencuri. Aku cuma mau lihat keledainya. Dia mengeluarkan kantongnya terus dihitung, dan dia hitung lagi, terus dia menangis sedikit. Ada dua kantong. Yang satu lagi ada gambar ini.” Dengan ujung jarinya yang basah ia menggambar di atas meja, sebuah lengkung, sebuah gagang.

Sabit.

Isaura menatap gambar air itu sampai mulai mengering dari pinggirnya. Seorang penunjuk jalan yang tidak punya pekerjaan. Dua kantong, dari dua pembayar yang berbeda. Pipi yang mulai terisi. Di jendela, langit masih terang; dari belakang rumah terdengar suara Corwin membujuk keledai itu dengan suara yang sabar dan lembut, suara bapak dari tiga anak.

Wren menghapus sisa gambar sabit itu dengan sikunya, sampai tidak ada bekasnya. “Barangkali dia menemukannya,” katanya. “Kantongnya. Di jalan.” Ia sendiri tidak kelihatan percaya. Ia anak yang suka mengumpulkan benda-benda temuan, dan ia tahu bagaimana wajah orang yang menemukan sesuatu.

“Kamu sudah bilang siapa saja?”

“Baru Kakak.” Wren melihat ke lantai. “Dan Kak Merah. Dia di tangga. Dia dengar.”

Ysolde memang ada di tangga ke loteng, duduk di anak tangga kelima, di atas yang hilang. Ia sudah tersenyum.

“Beri aku lima menit,” kata Isaura kepadanya.

“Untuk apa?”

“Aku mau bicara dengannya. Barangkali ada penjelasannya.”

“Penjelasannya ada di dalam kantong.”

“Barangkali anaknya sakit. Barangkali ada yang mengancamnya. Dia yang membawa kita ke sini, dia memperbaiki atap itu, dia membawakan garam waktu tidak ada orang yang membawakan apa-apa.” Isaura menyeka tangannya. Ia berbicara cepat, dan sadar bahwa ia berbicara cepat. “Kalau dia sudah menjual tempat ini, aku mau tahu kenapa.”

“Kenapa?” ulang Ysolde. Ia turun, melompati anak tangga yang tidak ada. Ia tampak benar-benar penasaran. “Apa bedanya nanti? Kalau alasannya bagus, orang yang datang ke sini jadi lebih sedikit?”

“Tidak.”

“Jadi?”

“Jadi aku akan tahu dia siapa,” kata Isaura.

“Kamu mau tahu alasannya,” kata Ysolde. “Aku mau nama-namanya. Berapa orang, bayar berapa, siapa yang menyuruh.” Ia menyingkir dari pintu dan mempersilakan Isaura lewat, dengan telapak terbuka. “Lima menit. Itu hadiah. Jangan dihabiskan untuk menangis.”

Isaura keluar lewat pintu belakang.

Corwin mendengarnya datang. Ia berdiri dengan satu tangan di leher keledai, dan ketika melihat wajah Isaura, ia tidak bertanya ada apa. Itu sudah cukup sebagai jawaban. Umur seseorang bisa datang sekaligus. Bahunya turun, dan mulutnya, yang tak pernah berhenti menjilat bibir, untuk sekali itu diam.

“Mereka mau mengambil rumahnya,” katanya. “Bukan yang di Skerrin. Rumah istri saya, di lembah. Kami berutang jelai pada Dewan. Dua tahun. Mereka bilang kalau tidak lunas sebelum panen, anak-anak ….” Ia menelan. “Yang paling besar tujuh tahun, Yang Mulia. Mereka mau mengirimnya jadi pelayan.”

*Yang Mulia.* Ia sudah tahu sejak cincin itu. Barangkali sejak hari pertama.

Isaura bersandar pada dinding. Batunya masih hangat oleh matahari sore. Keledai itu minum dengan tenang, satu-satunya di sana yang tidak tahu apa-apa.

“Aku bisa menghapus utang itu,” katanya. Suaranya tidak keras. “Dengan satu tanda tangan. Kalau kamu bilang padaku. Kamu duduk di mejaku, Corwin. Kamu makan supku dan kamu cerita tentang garam.”

“Saya tahu.”

“Kenapa tidak bilang?”

“Ratu yang bisa tanda tangan itu sudah tidak ada,” kata Corwin. “Yang ada Nyonya yang sepatunya bolong. Saya tidak enak memintanya.” Ia menyeka hidung dengan punggung tangan. “Cincinnya juga. Mereka minta bukti. Orang Orsolan itu mencocokkan ukirannya di bawah lampu, lama sekali, terus dia bilang ke temannya, *kirim ini ke Nyonya*. Waktu itu saya sudah mau pulang. Saya sudah mau bilang tidak jadi.” Bahunya bergerak. “Tapi uangnya sudah di meja.”

“Berapa lama lagi mereka sampai?” tanya Isaura.

Corwin menangis tanpa suara. Ia menggelengkan kepala, menggeleng terus, lalu mengangkat tangannya dan menunjuk ke arah hutan pinus. Matahari sudah turun di belakangnya. Di antara batang-batang pohon yang mulai hitam itu tidak kelihatan apa-apa. Burung-burungnya saja yang tidak bersuara.

“Saya bilang jangan malam ini,” katanya. “Saya sudah minta. Saya bilang ada anak kecil.”

“Pergilah,” kata Isaura. “Naik keledainya. Lewat sungai. *Sekarang*, sebelum dia—”

Corwin Pike memandang ke atas bahu Isaura, dan di wajahnya yang basah itu harapan berhenti.

* * *

Kalau dipikirkan kembali, ada banyak hal yang bisa ia lakukan malam itu. Isaura kelak menyusunnya berurutan, seperti menyusun daftar belanja sesudah pasar tutup.

Yang ia lakukan adalah berkata, “Jangan sakiti dia,” kepada punggung Ysolde, dan menerima, “Mana mungkin,” sebagai jawaban. Yang ia lakukan adalah masuk ke bilik, memakaikan sepatu pada Wren, dan mengikatkan Buku Nama di punggung anak itu. Ia menaruh sisa keju dan dua butir telur ke dalam karung. Pada saat itulah ia mendengar mereka. Orang yang terlatih bisa mendekati rumah tanpa berbunyi, tetapi orang-orang ini, sebagian besar, sama sekali tidak terlatih. Ranting patah. Seseorang mendesis menyuruh seseorang yang lain diam. Logam menyentuh batu pagar.

Ia meniup lampu di bilik dan mengintip dari tepi tirai karung. Bulan belum naik. Mereka ada di sepanjang pagar, dan di dekat sumur, dan satu di atas kandang ayam. Ia menghitung sembilan, lalu dua belas. Dua warna ikat lengan, putih dan biru laut. Jadi mereka bahkan sudah bertemu di jalan dan memutuskan berbagi. Yang putih akan mengambil Isaura dan Wren kembali ke Batu. Yang biru, mungkin, hanya mau Wren.

“Kita keluar lewat jendela belakang?” bisik Wren.

“Ada orang di sana.”

“Terus lewat mana?”

Isaura tidak punya jawabannya. Ia memegang tangan Wren, kecil dan panas di dalam tangannya, dan berjalan ke pintu dapur, karena itu satu-satunya pintu yang masih ada cahayanya.

Di tengah bilik ia berhenti sekali lagi untuk mendengarkan. Tidak ada bunyi dari dapur. Sejak ia kembali dari belakang rumah, sejak Ysolde lewat di sampingnya dalam gelap dan menggandeng Corwin Pike masuk dengan sangat ramah, satu tangan di siku laki-laki itu, tidak terdengar apa pun dari sana, dan ia sudah cukup lama mengenal Ysolde untuk lebih suka kalau ada teriakan.

Lampu minyak menyala di meja. Lantai sudah disapu. Bawang yang tadi setengah terpotong sudah disingkirkan ke dalam mangkuk, rapi. Ysolde duduk di bangku panjang, dengan siku di meja dan dagu di atas tangan, seperti nyonya rumah yang tamunya terlambat. Rambutnya sudah disisir.

Di depannya, di satu-satunya kursi yang berkaki lengkap, duduk Corwin Pike. Pergelangan tangannya diikat ke sandaran dengan tali jemuran. Tidak ada luka di tubuhnya. Ia sudah tidak menangis lagi. Matanya bertemu mata Isaura, minta maaf, lalu minta tolong, dalam urutan itu.

“Mereka menunggu sampai lampu dimatikan,” kata Ysolde. “Pembunuh yang takut sudah ketahuan selalu begitu. Jadi lampunya tetap menyala, dan mereka tetap di luar, sampai aku memanggil.” Ia berdiri dan berjalan memutari meja, jari-jarinya menyusuri papan. Ia berhenti di belakang kursi itu. Di dinding, sekejap kemudian, bayangannya berhenti juga.

“Ysolde,” kata Isaura.

“Dia duduk di kursiku,” kata Ysolde. “Itu kehormatan. Sekarang dia akan menjawab.”

“*Ysolde*.”

“Tutup telinga Tikus,” kata Ysolde.

Tangannya mendarat di kepala Corwin Pike, ringan, terbuka. Lalu ia mulai mengusap rambut laki-laki itu.`
},
{
  id: "b13", label: "Bab 13", title: "Lagu Pengantar Tidur",
  scene: "assets/images/scenes/s13.webp", mood: "dread", ambient: ["night", "fire"], music: "box",
  text: `*Peter Lorrimer, tukang atap. Tidak takut ketinggian, tetapi takut ayam.*

Suaranya bagus.

Isaura tidak pernah mendengar Ysolde bernyanyi. Dalam dua bulan ia sudah mendengarnya memerintah, melarang, menjatuhkan hukuman kepada tungku, domba, dan cuaca, tetapi tidak pernah ini. Rendah, agak serak di tepinya, dan begitu lembut sampai api di tungku seperti ikut merendahkan diri untuk mendengar. Semua nyala di ruangan itu rebah ke arahnya. Bau madu merayap naik dari lantai.

Mula-mula tidak ada kata-katanya. Hanya senandung, empat-lima nada yang naik lalu turun kembali.

“Sssh,” kata Ysolde di sela-selanya. “Kamu capek, ya. Kamu sudah capek dari lama.”

“Nona,” kata Corwin. Giginya beradu. “Nona, saya mohon, saya akan—”

“Iya, iya. Nanti.” Jari-jarinya menyibakkan rambut dari dahi Corwin yang basah. Ia melakukannya dari depan ke belakang, dengan bantalan jari, dan setiap kali tangannya sampai ke tengkuk, bahu laki-laki itu turun sedikit lagi. “Sudah berapa malam tidak tidur? Kamu memikirkan uangnya. Kamu memikirkan bagaimana cara bilang ke istrimu dari mana uangnya. Berat sekali. Kenapa dipikul sendirian?”

“Anak saya,” kata Corwin.

“Siapa namanya?”

“Lil. Yang besar. Lil, terus Hugh, terus yang bayi.” Ia menelan. “Yang bayi belum bisa tidur kalau tidak digendong.”

“Kamu yang menggendong?”

“Istri saya capek.”

“Kamu yang menyanyikan?”

“Saya tidak bisa menyanyi, Nona.”

“Semua orang bisa,” kata Ysolde. “Bayi tidak pilih-pilih.” Dan ia menunjukkan caranya.

Mata Corwin mulai terpejam. Mata itu terbuka lagi dengan panik, lalu terpejam.

*Tidurlah, gandum kecil, malam belum tua,*

*angin menghitung bulirmu, satu, dua.*

Isaura berdiri di ambang bilik. Kedua telapaknya menekan telinga Wren, dan wajah anak itu ia benamkan ke perutnya sendiri. Ia bisa merasakan napas Wren, cepat dan panas, menembus kain.

“Siapa yang datang ke rumahmu?” tanya Ysolde. Ia menanyakannya seperti seorang ibu menanyakan siapa yang tadi mendorongmu di halaman.

“Bruder Ansgar,” kata Corwin.

“Dan?”

“Dua orang dari dusun Penn. Kakak adik. Marlowe.” Air mata meluncur dari kelopaknya yang tertutup, tetapi suaranya sudah menjadi suara lain, kental dan patuh, dengan akhiran kata yang meleleh. Suara anak yang ditanyai di atas bantal. “Bapa Cassian tidak tahu. Bruder Ansgar bilang jangan sampai Bapa Cassian tahu. Bapa Cassian sudah lembek.”

“Bagus. Terus yang satunya lagi?”

“Kapten Reyne. Orang Orsolan. Dia bilang cuma mau anaknya. Dia bilang yang lain terserah.” Tarikan napas yang panjang, tersendat di tengah. “Dia baik. Dia kasih permen buat anak saya.”

“Baik sekali. Berapa orang yang dia bawa?”

“Enam. Tujuh sama dia.”

“Dan Bruder Ansgar? Berapa orang yang dia kirim?”

“Tujuh. Delapan. Delapan sama keponakannya.”

“Sebutkan, ya,” kata Ysolde. “Satu-satu. Aku suka nama.”

Corwin menyebutkannya. Ia menyebutkannya satu per satu, pelan, dengan kepala yang semakin berat bersandar ke perut Ysolde. Peck Marlowe, dan kakaknya, Dan. Seorang bernama Rusk yang giginya emas. Seorang juru masak kapal.

Kalau ia lupa, alisnya berkerut. Ysolde menunggu, mengusap kerutan itu dengan ibu jari sampai hilang, dan nama itu datang. Sesudah setiap nama Ysolde berkata, “Bagus.” Ia tidak menuliskannya. Bibirnya saja yang bergerak sedikit, mengulang.

Di sela-sela nama itu lagu berjalan terus, dan jari-jari itu, dari dahi ke tengkuk, dari dahi ke tengkuk. Isaura mengenal gerakannya. Seminggu yang lalu tangan yang sama menggosok punggungnya ketika ia batuk. Di luar, di balik dinding, orang-orang yang sedang disebut itu berjongkok dalam gelap, menggigil, menunggu lampu dimatikan.

Uangnya lima puluh perak dari yang satu dan lima puluh dari yang lain, kata Corwin tanpa ditanya. Ia belum memakainya. Ia hanya membeli sepatu. Ia takut kalau dipakai uangnya jadi sungguhan.

Isaura harus menghentikannya. Ia sudah tahu apa yang akan dikatakannya. Kalimat itu sudah siap, ada di mulutnya, tinggal didorong keluar. Ia berdiri di pintu itu, dan kakinya adalah milik orang lain.

* * *

*Yang jauh akan pulang, yang lapar akan makan,*

Ada nada tinggi sesudah ini, pikir Isaura. Naik di *kakakmu*. Lalu turun tiga, dan ditahan di *jalan*.

*kakakmu berjaga di ambang jalan.*

Naik. Turun tiga. Ditahan.

Mula-mula Isaura tidak merasa apa-apa selain kepuasan kecil, seperti orang yang menebak akhir sebuah lelucon. Baru sesudah itu rasa dingin mulai dari tengkuknya, dan turun ruas demi ruas.

Itu lagunya. Itu lagu dari dalam hidungnya, dari Balai Tengkorak, dari malam sebelum altar. Lagu pengasuh yang tidak ada wajahnya. Seumur hidup ia tidak pernah bertemu orang lain yang mengenalnya. Ia pernah menyenandungkannya kepada para pemusik dari tiga kota dan mereka hanya menggeleng dengan sopan. Dan sesuatu yang bangun dari peti, yang menurut hitungannya sudah terbaring di sana sejak tahun 318, mengetahui semua kata-katanya.

*Lagu tua*, pikirnya. *Lagu yang sangat tua. Orang-orang di istana menyanyikannya seabad lalu, lalu seorang pengasuh belajar dari ibunya, yang belajar dari ibunya. Tentu saja.*

Penjelasan itu bagus, dan ia memegangnya erat-erat dengan kedua tangan, karena tangannya yang sebenarnya sedang menutupi telinga seorang anak. Ada yang tidak cocok, meskipun begitu. Lagu yang diwariskan lewat enam atau tujuh mulut selalu aus di suatu tempat. Kata-katanya tertukar, nada yang sulit jadi dimudahkan. Ia sudah melihatnya terjadi pada lagu-lagu panen. Yang ini tidak aus sama sekali. Ysolde menahan nada di *jalan* sepanjang yang ditahan di dalam kepala Isaura, dan menarik napas di tempat yang sama, sebelum *malam*, sedikit terlalu cepat.

Tetapi di bawah penjelasan itu tubuhnya sedang melakukan hal lain. Kelopak matanya berat. Lehernya ingin miring. Ada pangkuan di suatu tempat, rambut panjang yang menggelitik wajahnya, cahaya kuning. Di tengah-tengah dapur yang penuh ketakutan ini, dengan malu yang membuatnya mual, Isaura merasa aman.

* * *

“Itu semuanya,” gumam Corwin. “Itu semuanya. Sudah semuanya.”

“Kamu pintar.”

“Kepala saya sakit.” Ia mulai menangis lagi dengan sungguh-sungguh, tetapi seperti orang yang menangis di dalam tidur, tanpa mengangkat tangan untuk menyekanya. “Semuanya sakit. Dari waktu saya terima uangnya. Di sini.” Dagunya bergerak ke arah dadanya sendiri. “Tidak berhenti-berhenti. Tolong suruh berhenti, Nona. Tolong.”

“Di sini?” Ysolde menaruh telapaknya di dada itu, di atas kemeja yang basah oleh keringat. Ia seperti mendengarkan. “Ini bukan sakit yang bisa kuambil. Yang bisa kupindahkan cuma luka.” Ia terdengar menyesal, sebentar, sebagai seorang pekerja yang tidak membawa alat yang tepat. “Kamu mau sakitnya berhenti?”

“Iya.”

“Ysolde,” kata Isaura. Suara itu akhirnya keluar. Tipis, dan terlambat. “Ysolde, sudah. Dia sudah bilang semuanya. Ikat saja dia. Dia punya anak.”

Ysolde mengangkat muka dan memandangnya dari atas kepala laki-laki itu. Mata merahnya tenang. Ia sama sekali tidak kelihatan kejam. Kalau saja ada kekejaman di sana, sedikit saja, sesuatu yang bisa ditunjuk.

“Aku janji sakitnya berhenti,” katanya kepada Corwin.

Tangannya sampai ke tengkuk, dan kali ini tidak kembali ke dahi. Bunyinya sangat kecil. Ranting basah.

Nyala lampu menegang ke arahnya, lalu tegak. Di dalam angin di luar jendela, anak-anak itu bernyanyi satu baris, dan diam. Kepala Corwin Pike bersandar di perut Ysolde dengan wajah halus, tanpa kerut, seperti orang yang sudah bertahun-tahun ingin tidur dan akhirnya diizinkan. Ysolde menopangnya sebentar. Ia menyeka air mata yang tersisa di pipi laki-laki itu dengan ibu jari.

“Sudah berhenti, kan?” katanya.

Ia sungguh-sungguh bertanya. Kepalanya sedikit miring, menunggu jawaban, dan ketika tidak ada yang datang ia mengangguk, puas, dan menarik kedua tangan Corwin yang terkulai kembali ke pangkuannya supaya tidak menggantung. Ia melipatnya, yang kanan di bawah, yang kiri di atas, tanpa tampak menyadari bahwa ia melakukannya. Dari salah satu kepalan itu sesuatu jatuh, berdenting di batu, dan diam. Sekeping perak garam, segi empat, bergambar kapal. Tidak ada yang memungutnya.

Isaura mendengar sebuah bunyi dan mengira itu Wren. Bunyi itu dari dirinya sendiri.

Ia tidak melompat. Ia tidak menjerit, atau menerjang, atau menamparnya seperti di gunung. Ia berdiri dan menonton dari awal sampai akhir, dan *aman*, itu yang tadi ia rasakan. Kelak ia akan bisa memaafkan banyak hal pada dirinya. Untuk yang ini ia hanya bisa membuat aturan. *Tidak lagi*, pikirnya. Kata itu berjalan di dalam tubuhnya seperti orang yang mengetuk pintu-pintu, membangunkan kakinya, lututnya, tangannya. *Lain kali aku bergerak dulu. Aku bergerak dulu, dan takutnya nanti.*

“Wren,” katanya di rambut anak itu. “Masuk ke bilik. Naik ke loteng. Tutup matamu, tutup telingamu, dan hitung. Jangan turun sampai aku yang memanggil. Bukan orang lain. Aku.”

“Sampai berapa?”

“Sampai aku memanggil.”

Kaki-kaki kecil itu lari. Ketika Isaura berbalik kembali ke dapur, Ysolde sudah memegang gunting domba.

* * *

Ysolde memotong segenggam rambut dari kepala orang mati itu, dekat ke kulit, dan membawanya ke tungku.

Rambut terbakar dengan bunyi mendesis dan bau yang langsung masuk ke belakang lidah. Ia menampung abunya di sendok. Ia menggerusnya dengan ujung jari, menuangkannya ke dalam cangkir Isaura, cangkir yang gagangnya sompek, dan menambahkan air. Ia mengaduk. Lalu ia menahan napas dan meneguknya sampai habis.

“Bawang,” katanya, dan menyeka bibirnya dengan ibu jari. Kemudian ia memejamkan mata dan mengucapkan nama orang itu tiga kali, ke dalam cangkir yang kosong. Pada panggilan ketiga cangkir itu menjawab. Ia berdeham, dan ketika membuka mulut lagi, yang keluar suara Corwin Pike.

“*Pst,*” kata suara itu. “Marlowe! Sini. Aman. Mereka sudah tidur semua.”

Isaura melihat ke kursi. Corwin masih duduk di sana dengan mulut tertutup.

Setiap goyangannya tepat, juga cara ia menjilat bibir sebelum bicara, juga kesopanan yang gugup itu. Ysolde bersandar di dinding di samping pintu dengan satu bahu, santai, dan menyuruh orang mati itu bercanda. “Cepat, dong, dingin. Nyonya besarnya mendengkur, tahu tidak? Aku hampir ketawa.” Dari luar terdengar tawa yang ditahan. Rumput basah berdesir oleh langkah. “Satu-satu saja. Pintunya bunyi.”

“Mana bagianku?” bisik seseorang di balik pintu.

“Di dalam. Aku sudah hitungkan. Kamu kan tidak bisa menghitung.” Lebih banyak tawa. Dan yang paling buruk adalah betapa ramahnya semua itu. Orang yang bercanda di luar jendela itu orang yang Isaura kenal, yang menggambar peta di tanah dengan tongkat, yang meminta maaf kepada keledai. Tidak sekali pun, selama hidupnya, ia terdengar setenang ini.

Pintu dapur dibuka dari luar, ke dalam, sebagaimana Isaura memasangnya.

Isaura tidak akan menuliskan semuanya. Di Buku Nama hanya akan ada lima belas nama, dan apa yang mereka sukai, yang ia peroleh dengan susah payah.

Yang ada dalam ingatannya sebagian besar hanya bunyi dan benda. Sebuah topi yang menggelinding di bawah meja, dan tidak ada yang memungutnya. Suara Corwin, riang, memanggil nama berikutnya. Kakak adik Marlowe; yang kedua sempat berkata, “Lho, Dan?”

Ia berdiri di antara pintu dan meja dan berkata berhenti. Ia berkata berhenti dengan segala cara yang ia tahu. Ia menarik lengan Ysolde, dan Ysolde melepaskan jari-jarinya satu per satu, tanpa menoleh. “Jangan sentuh aku kalau aku sedang bekerja.” Ia berlari ke pintu untuk berteriak kepada mereka yang di luar, *lari*, dan ia memang berteriak. Mereka mendengar seorang perempuan berteriak di dalam rumah dan datang lebih cepat.

Ysolde sudah berkeringat pada orang ketujuh. Pada yang kesepuluh ia harus berpegangan pada meja. Nyanyian itu tidak lagi berhenti di antaranya. Belasan suara kecil, tidak pernah lelah, dan api tungku terbaring begitu rata sampai lidahnya menjilat keluar ke batu perapian.

Kapten Reyne, yang membagikan permen, masuk dengan pedang terhunus. Ia orang pertama yang melihat kursi itu dan mengerti. Itu tidak menolongnya.

“Berapa lagi?” kata Ysolde, dengan suaranya sendiri yang serak. Ia menghitung dengan jari. “Satu. Keponakannya. Siapa namanya tadi? *Tobin.*” Dan dengan suara Corwin, manis, “Tobin! Ayo, Nak. Tinggal kamu.”

Seekor burung malam mencoba satu nada di pinus. Isaura berdiri dengan punggung ke dinding. Ia sudah berhenti berteriak, karena sudah melihat apa akibatnya. Ia menghitung langkah dari tempatnya ke pintu. Empat. Ia memindahkan berat badannya ke kaki depan.

Lama tidak ada yang datang.

Lalu di ambang pintu berdiri seorang anak laki-laki.

Ia tinggi, seperti semua anak yang tumbuh lebih cepat daripada makanannya. Pergelangan tangannya menjulur dari lengan baju. Ikat lengan putih, dipasang terlalu longgar. Ia memegang garpu jerami di depan badan, dan di dagunya tumbuh tujuh atau delapan helai rambut yang tentu sangat ia banggakan. Umurnya enam belas. Ia melihat lantai dapur itu. Bibirnya mulai gemetar, dan garpunya ikut, dan ia tidak lari, barangkali karena tidak tahu bahwa itu diperbolehkan.

Ysolde menegakkan punggung dari meja.

Isaura bergerak dulu.

Ia sudah berada di antara mereka sebelum ia sempat takut. Rasa takut itu datang belakangan, menyusul seperti bunyi guntur. Punggungnya hampir menyentuh gigi garpu itu. Ia merentangkan tangan, menemukan pergelangan tangan yang kurus di belakangnya, dan memegangnya.

“Tidak,” katanya.

“Minggir.”

“Tidak.”

“Dia yang terakhir. Aku tidak meninggalkan sisa.” Suara Ysolde parau dan masuk akal. Wajahnya abu-abu, rambutnya lengket di pelipis. “Dia sudah lihat semuanya. Dia akan pulang ke pamannya, dan pamannya akan datang membawa lima puluh orang. Kamu mau lima puluh? Aku lelah sekali, Ratu. Minggir.”

“Kalau kamu mau mengenainya, lewat sini.” Isaura menaruh tangannya yang satu lagi di dadanya sendiri. Jantungnya memukul-mukul telapak itu. “Aku tidak akan menghindar. Aku tidak akan menutup mata. Kamu tahu ke mana sampainya nanti.”

“Itu perintah, Isaura.”

Dalam dua bulan itu pertama kalinya Ysolde memakai namanya.

“Aku ratu di negeri ini,” kata Isaura. “Kamu tidak memerintahku.”

Lampu berdetak. Di belakang Isaura, anak itu bernapas dengan bunyi kecil di setiap tarikannya. Ysolde memandang tangan di dada itu. Matanya merah, dan sesudah semua yang dilakukannya malam ini ada cekungan hitam di bawahnya, dan ia tampak sangat muda. Isaura melihatnya mencari jalan. Ia melihatnya menimbang, dengan kecepatan yang mengerikan. Dorong, tarik, lempar lampu, tunggu sampai ratu itu tertidur. Isaura menunggu. Kakinya milik dirinya sendiri. Kalau perlu ia akan berdiri di sini sampai musim dingin.

“Siapa namamu?” tanyanya ke belakang, tanpa mengalihkan mata.

“To … Tobin. Tobin Reeve.”

“Tobin suka apa?”

“Apa?”

“Kamu suka apa? Apa saja.”

“B-berenang,” kata Tobin Reeve, dan mulai menangis.

“Dia suka berenang,” kata Isaura kepada Ysolde.

Pelan-pelan sesuatu dalam bahu Ysolde menyerah. Ia tidak menurunkan matanya. Tangannya saja yang turun, lalu dagunya, dan nyanyian itu menipis di luar jendela, dan semua nyala di ruangan itu bangkit berdiri, satu demi satu. Ia menarik bangku dengan kakinya, menjatuhkan diri ke atasnya, dan menyandarkan dahi ke meja, di antara bawang dan cangkir yang sompek.

“Aku cuma capek,” katanya ke kayu itu.

“Iya,” kata Isaura.

“Kalau besok datang lima puluh orang, mereka milikmu. Aku tidak akan bangun dari tempat tidur.”

“Iya.”

Isaura tidak melepaskan pergelangan tangan itu sampai mereka sudah di luar, sampai melewati sumur, sampai di pagar. Kakinya terus menginjak hal-hal yang lunak dalam gelap, dan ia berkata kepada Tobin supaya melihat ke bintang saja. Di gerbang anak itu mencoba berlutut. Isaura menariknya berdiri.

“Kamu tahu nama mereka semua?” tanyanya. “Yang malam ini.”

Tobin mengangguk.

“Kembalilah beberapa hari lagi. Kalau berani. Aku akan menuliskannya, dan aku mau kamu memeriksa ejaannya.”

“Kenapa?” tanya Tobin. Suaranya pecah di tengah kata itu, dan ia berdeham, malu. “Kami ke sini mau menangkap Nyonya. Saya dapat tiga perak.”

Isaura mencari jawaban yang bagus dan tidak menemukannya. Ia capek sekali.

“Karena aku sampai tepat waktu,” katanya. “Tadi, yang sebelum kamu, aku tidak.”

Kemudian ia memanggil Wren turun dari loteng. Wren sudah sampai seribu sembilan ratus dua belas.

* * *

Paginya ada bau roti.

Isaura belum tidur. Ia, Tobin yang ternyata tidak pergi jauh, dan sekop dari kandang telah bekerja di belakang rumah sampai langit menjadi abu-abu. Ia menaruh jelai di bawah lidah mereka karena gandum tidak ada. Ia tidak tahu apakah tanah menerima jelai.

Tobin memegangi lampu dan menyebut nama mereka satu per satu, dan sebelum menutup setiap kubur mereka memeriksa sakunya. Seutas tali pancing. Gigi susu di dalam lipatan kertas, dengan tanggal.

Di saku Kapten Reyne ada segenggam permen yang sudah saling menempel, merah dan kuning, dan Tobin, yang belum makan sejak kemarin, memandanginya begitu lama sampai Isaura menaruh sebutir di tangannya. Anak itu mengulumnya sambil menggali. Ia menangis sambil mengulumnya juga. Sisanya Isaura bungkus dengan daun, dan ia taruh kembali di saku itu, karena siapa tahu.

Di kubur yang kelima belas Isaura menaruh dua butir, satu untuk Corwin dan satu lagi untuk Lil, Hugh, dan yang bayi, yang belum bisa tidur kalau tidak digendong.

Sesudah itu tidak ada lagi yang bisa dikerjakan. Ia masuk lewat pintu dapur dengan lumpur sampai ke lutut, dan lantai sudah dipel. Bangku-bangku sudah dikembalikan. Kursi berkaki lengkap itu berdiri di tempatnya, di ujung meja, kosong, dan talinya sudah digantung lagi untuk jemuran.

Ysolde menutup pintu tungku dengan pinggul. Wajahnya sudah kembali segar. Dari kantong jelai yang dibawa Corwin ia rupanya berhasil membuat sesuatu yang bulat.

“Jelai,” katanya. “Tidak mengembang. Tapi hangat.” Ia memecahnya, dan uap keluar. Ia melihat Isaura di ambang pintu, dan senyumnya, yang sudah siap, ragu-ragu sebentar di sudutnya. “Kenapa berdiri di situ? Siapa yang mau roti?”

Wren duduk di meja dengan kedua tangan di pangkuan. Ia melihat kepada Isaura untuk tahu apa jawabannya.

“Nanti,” kata Isaura.

“Kalian semua selamat,” kata Ysolde. Ia melihat dari yang satu ke yang lain. Ada garis kecil di antara alisnya, dan garis itu sungguhan. “Mereka datang lima belas. Kalian masih bertiga. Begitu caranya menang.” Ia menunggu. Tidak ada yang bertepuk tangan, tidak ada yang berlutut, dan tidak ada yang makan.

Isaura pergi mencuci tangan. Ia mencucinya sampai airnya jernih, lalu duduk di tangga batu dan membuka Buku Nama di atas lutut. Ia menulis tanggal. Ia menulis, *Corwin Pike, penunjuk jalan.*

Ia mencoba berpikir apa yang disukai laki-laki itu. Ia ingat caranya membujuk keledai. Ia ingat sepatu yang ditarik ke bawah bangku. *Punya tiga anak*, tulisnya, lalu berhenti, karena tidak tahu siapa yang akan menggendong yang bayi malam ini. Ujung penanya membuat titik, dan titik itu melebar, lalu titik yang lain, karena tangannya tidak mau berhenti gemetar, dan ia harus memegangi pergelangan kanannya dengan tangan kiri untuk menulis sisanya.`
},
{
  id: "b14", label: "Bab 14", title: "Tiga Janji",
  scene: "assets/images/scenes/s14.webp", mood: "field", ambient: ["wind"], music: "theme",
  text: `*Rusk, pelaut sewaan. Bergigi emas satu, dan membayar gigi itu dengan bernyanyi di kapal selama setahun.*

Orang Skarne tidak menguburkan siapa pun sebelum tanahnya mau.

Di musim dingin tanah itu sekeras besi, kata Una Brannoch, dan memaksanya dengan cangkul sama saja dengan mendobrak pintu orang yang sedang tidur. Jadi yang mati pada bulan-bulan dingin disimpan di Rumah Tunggu, sebuah bangunan batu tanpa jendela di atas desa, separuhnya masuk ke dalam bukit, tempat salju tidak pernah benar-benar mencair.

Mereka dibaringkan di atas rak, dibungkus wol mereka sendiri. Tidak ada garam, tidak ada minyak, tidak ada abu. Orang Skarne menganggap semua itu kebiasaan orang yang takut ditagih.

Keluarga mereka datang setiap minggu untuk memberi tahu kabar. Lalu, pada awal musim panas, seseorang menempelkan telinganya ke tanah dan mengangguk, dan seluruh desa keluar membawa sekop.

“Tahun ini kami tunda,” kata Una. “Aku mau kau lihat dulu.”

Ia menunggu Isaura menyalakan lampu. Ia sendiri tidak membawa lampu, dan tidak menjelaskan kenapa.

Sepuluh hari sudah lewat sejak malam itu. Selama sepuluh hari itu tidak seorang pun dari Skerrin naik ke pondok, juga ketika mereka pasti melihat gundukan tanah yang baru di belakang kandang, lima belas, berjajar. Pagi ini Una berdiri di luar pagar dan memanggil nama Isaura, yang sebenarnya, keras-keras. Ia tidak mau masuk.

Di dalam Rumah Tunggu dinginnya diam dan tua. Ada sebelas orang di rak-rak itu. Una berjalan melewati yang delapan tanpa berhenti; yang ini batuk, katanya, yang ini umur, yang ini jatuh dari tebing karena mabuk dan semua orang sudah memperingatkannya. Ia berhenti di dinding yang paling belakang.

“Hew Carrow,” katanya.

Seorang gembala, umur empat puluhan, dengan tangan sebesar roti. Seseorang telah meletakkan tongkatnya di sampingnya. Isaura mencari luka, seperti yang sudah dibiasakannya selama musim semi ini, dan tidak menemukannya. Pipinya tidak cekung. Ia tidak kelihatan mati, bahkan sekarang. Ia kelihatan sedang mengingat-ingat sesuatu.

“Kuat seperti sapi,” kata Una. “Tidak pernah sakit sehari pun. Dia sedang menggendong anak domba melewati pagar. Anaknya melihat. Dia mengangkat kakinya satu, dan yang satu lagi tidak pernah ikut.”

“Kapan?”

“Itu yang mau kutunjukkan.” Una mengambil lampu dari tangannya dan memindahkannya ke rak berikutnya. “Maud Ennis. Bidan. Semua orang di bawah umur tiga puluh di desa ini lahir ke tangannya. Dia sedang mencuci piring.”

Perempuan itu kecil dan rapi. Rambutnya digelung. Di jari telunjuknya masih ada sebuah sarung jari; tidak ada yang mau melepaskannya.

“Dan ini Linna Brae.”

Isaura melihat rambutnya lebih dulu. Dikepang dengan pita-pita, tujuh warna. Orang Skarne mengepang rambut pengantin dengan satu pita dari setiap rumah, dan pita itu dibuka satu demi satu oleh suaminya selama tujuh malam pertama. Lima pita masih terikat. Una menarik selimut wol itu sedikit lebih tinggi ke dagu pengantin itu, seperti kepada orang yang mungkin kedinginan.

“Sepuluh hari yang lalu,” kata Una. “Malam hari. Mereka sedang makan malam. Rowan bilang, dia sedang tertawa.”

Nyala lampu itu berdiri lurus. Air menetes di suatu tempat. Isaura mendengar dirinya bertanya, dengan suara seorang ratu yang memeriksa daftar persediaan, “Maud Ennis?”

“Awal musim semi. Empat hari sesudah orang-orang di bawah sana menaruhmu di atas meja itu.” Orang Skarne tidak menyebutnya Batu Penuai. “Siang hari.”

Enam pemburu di Celah Orrin.

“Dan Hew …?”

“Empat hari sebelum Maud. Pada hari mereka menaruhmu di sana. Sudah gelap.”

Dua imam di dalam gua. Yang satu jatuh di tengah kalimat tentang kue. Dan pada saat itu, di sisi lain gunung ini, seorang laki-laki mengangkat kaki untuk melewati pagar.

Ada bangku batu di dekat pintu, untuk orang yang datang membawa kabar. Isaura duduk di situ. Ia sudah menghitung semuanya; itu kebiasaannya, dan tidak ada yang bisa menghentikannya. Malam di gua, siang di Celah Orrin, malam di dapur. Satu, satu, satu. Tetapi Skerrin hanya desa dengan dua puluh rumah. Sesudah itu ia memikirkan lembah, dan pesisir, dan kota-kota di barat, semua tempat lain di mana seseorang bisa berhenti di tengah tawa tanpa ada Una Brannoch yang mencatat harinya.

“Kami tidak bodoh,” kata Una. “Aku tahu dari awal apa yang duduk di pondok Hob Tern. Matanya sudah kudengar dari nenekku. Tapi kukira dia tamumu. Tamu tidak dihitung dosanya selama dia di bawah atap orang.” Ia melipat tangannya di dalam lengan baju. “Lalu dia mengikat pergelangan anak itu dengan simpul yang tidak kukenal. Lalu Linna.”

“Kalian mau kami pergi.”

“Rowan Brae mau membakar pondok itu dengan kalian di dalamnya. Aku bilang tunggu.” Perempuan tua itu memandangi pengantin di atas rak, dan untuk pertama kalinya Isaura melihatnya tampak seperti orang yang umurnya memang setua itu. “Aku tidak bilang jangan. Aku bilang tunggu.”

Isaura berdiri. Ia mengeluarkan Buku Nama dan pena, sebab hanya itu yang ia bawa, dan menanyakan hal-hal yang selalu ia tanyakan. Hew Carrow bisa meniru suara semua burung, dan pernah menipu seekor elang. Maud Ennis tidak suka bayi, katanya selalu, bau dan berisik, dan ia tidak pernah kehilangan satu pun kalau masih bisa ditolong. Linna Brae menertawakan makanannya sendiri. Ia koki yang sangat buruk. Malam itu yang membuatnya tertawa adalah supnya.

Di ambang pintu, dengan matahari di punggungnya, Una menahan lengan Isaura.

“Ada cerita,” katanya. “Soal tengkorak kalian. Yang kalian sentuh kalau bersumpah.” Ia memperhatikan wajah Isaura. “Orang lembah biasanya marah mendengarnya.”

Kata *tengkorak* itu lewat di dekat Isaura seperti burung yang lewat di dekat jendela. Kelak ia akan mengingatnya dan ingin memukul kepalanya sendiri. Tetapi di belakang matanya hanya ada lima pita. Ia sedang menahan supaya isi perutnya tetap di tempatnya, dan ia berkata, “Lain kali, Una. Tolong. Lain kali saja,” dan berjalan naik ke pondok.

* * *

Ysolde sedang mengadili ayam.

Salah satu dari kedua ayam itu tidak bertelur sejak sepuluh hari yang lalu, dan Ysolde berdiri di depan kandang dengan tangan di belakang punggung sementara Wren, sebagai pembela, mengajukan alasan-alasan.

“Dia kaget,” kata Wren. “Kakak juga kalau kaget tidak bertelur.”

“Yang satunya juga kaget. Yang satunya tetap bekerja.”

“Wren,” kata Isaura. “Turun ke sungai. Cari batu yang bolong tengahnya. Tiga.”

Wren melihat wajahnya. Ia mengambil topinya dan pergi, dan tidak bertanya kenapa tiga.

Isaura menunggu sampai langkah itu hilang. Hari itu cerah sekali. Di padang, di sana-sini, sudah ada bunga, kecil dan kuning.

“Hew Carrow,” katanya. “Maud Ennis. Linna Brae.”

“Siapa mereka?”

“Orang Skerrin. Mereka mati waktu kamu membunuh.” Ia mengucapkannya baik-baik, satu per satu, seperti menaruh telur. “Yang satu waktu di gua. Yang satu waktu di Celah. Yang satu sepuluh hari yang lalu, dan pitanya masih lima. Mereka tidak sakit. Tidak ada yang menyentuh mereka. Aku mau tahu apa hubungannya denganmu.”

Ysolde menoleh. Isaura memandangi wajah itu dan menunggu kaget, atau pura-pura kaget; yang mana saja, ia akan mengenalinya. Ternyata tidak ada dua-duanya. Ysolde hanya tampak seperti orang yang diberi tahu bahwa tamunya akhirnya menemukan letak dapur.

“Baru sekarang?” katanya.

“Jawab.”

“Semua ada harganya. Sudah kubilang di malam pertama. Kamu tidak mendengarkan, kamu sedang sibuk mati.” Ia menutup pintu kandang dan mengaitkannya. “Menghentikan satu jantung itu murah kalau orangnya di depanmu. Memindahkan dua luka, memanggil lima belas orang dengan mulut orang mati, itu tidak murah. Harus ada yang ditaruh di atas timbangan. Sesuatu yang hidup, dari orang yang masih punya banyak.” Ia mengangkat bahu. “Gembala. Bidan. Yang penuh.”

“Pengantin.”

“Aku tidak memilih mereka. Memangnya kamu memilih keping yang mana kalau membayar dari kantong?”

Angin lewat di atas rumput, dan bunga-bunga kuning itu membungkuk, lalu berdiri lagi.

“Mereka bukan milikmu,” kata Isaura.

“Memang bukan,” kata Ysolde. “Mereka milikmu.”

Ia mengatakannya tanpa mengejek. Mungkin karena itu kalimatnya masuk begitu dalam. Ysolde berjalan mendekat, dengan rok wol pinjaman dan kaki telanjang di rumput, dan berhenti di depan Isaura. Suaranya menurun sampai hampir ramah.

“Mereka menaruh tanganmu di atas tengkorak. Di depan semua orang. Dan kamu mengucapkannya, keras-keras, karena kamu selalu melakukan yang disuruh. Apa bunyinya?”

Isaura tidak menjawab.

“Aku hafal,” kata Ysolde. “*Segala yang bernapas di Nythoria adalah milikku.*”

*Dan aku milik tanah*. Balai itu penuh sampai ke pintu. Mahkota Lucan melorot ke alisnya. Isaura berumur dua puluh satu waktu itu. Kata-kata itu bagus sekali, dan tua, dan ia mengira itu artinya ia harus menjaga mereka. Ia mengucapkannya dengan sepenuh hati. Suaranya sampai ke belakang.

“Kamu kira itu puisi?” kata Ysolde. “Itu surat kepemilikan. Tanah mendengarnya dan mencatatnya. Lalu darahmu masuk ke petiku, dan sejak itu tanah tidak bisa membedakan kita. Napasmu napasku. Milikmu ….” Ia membuka telapak tangannya. “Aku cuma meminjam.”

Isaura berjalan ke pagar. Ia berpegangan pada tiangnya, dan muntah ke rumput yang baru tumbuh. Di belakangnya terdengar Ysolde menelan ludah berkali-kali dengan marah.

“Bisa tidak,” kata Ysolde dengan suara tertahan, “jangan dilakukan waktu aku habis makan.”

“Yang kecil juga?” Isaura menyeka mulutnya. “Abu yang kamu taburkan di rumah. Lilin yang kamu nyalakan tanpa batu api.”

“Yang kecil dibayar dengan yang kecil. Seekor anjing di suatu tempat. Tidur orang satu malam. Di Marrow barangkali ada tukang ikan yang tidak bisa lagi mencium bau ikan, dan dia akan berterima kasih.” Ia melihat wajah Isaura dan berhenti. Kerutan kecil itu muncul lagi di antara alisnya, kerutan yang sama seperti pada pagi roti jelai itu. “Kamu tidak pernah bertanya siapa yang memotong dombamu, Ratu. Kamu makan supnya, lalu menangis. Aku yang memotong. Setidaknya aku tidak pura-pura.”

Empat ratus tahun raja-raja telah mengucapkan kalimat itu, pikir Isaura, dan tidak ada yang tahu bahwa ada orang yang bisa datang dan menagihnya. Dan yang datang itu bangun oleh darah Isaura sendiri. Ia sudah mencatat dua imam, enam pemburu, Corwin Pike, dan empat belas orang di lantai dapur. Ia mencatat semua yang jatuh di depan matanya, dan merasa itu sudah jujur.

* * *

Di sebelah utara padang ada tebing. Tingginya kira-kira tiga puluh orang. Domba-domba tahu tempatnya dan tidak pernah merumput dekat-dekat situ; di bawahnya sungai kecil mereka keluar dari celah batu dan tiba-tiba menjadi sungguhan.

Isaura berjalan ke sana. Ia tidak lari. Ia mendengar rumput bergesekan di belakangnya, mula-mula santai, lalu tidak begitu santai.

“Kamu mau ke mana?”

Ia berjalan sampai rumput berhenti dan batu mulai, dan sampai batu berhenti juga. Kemudian ia berbalik dan berdiri dengan tumit di udara.

Ysolde ada sepuluh langkah dari situ. Ia berhenti begitu mendadak sampai rambutnya terayun ke depan.

“Jangan konyol,” katanya.

“Tiga hal,” kata Isaura.

“Kemari dulu.”

“Dari sini kedengaran.” Angin naik dari bawah dan mengisi roknya. Kakinya sangat dingin, dan ia tidak takut. Sebagian dirinya mengamati hal itu dengan tidak enak hati, betapa pas rasanya berdiri di sini. Ia sudah pernah menawarkan tubuhnya untuk negeri ini, dan rupanya hanya itu satu-satunya kalimat yang ia kuasai. *Kebiasaan buruk*, pikirnya. *Nanti kuperbaiki. Hari ini kupakai dulu.* “Pertama. Kamu tidak akan menyakiti anak-anak.”

“Aku tidak pernah—” Ysolde berhenti. Matanya bergerak ke arah lain, sebentar sekali. “Teruskan.”

“Kedua. Kamu tidak akan memakai nyawa siapa pun tanpa memberitahuku.”

“Semua?”

“Semua. Yang di depanmu dan yang di ujung timbangan sana. Ketiga, setiap orang dicatat. Namanya, dan siapa dia. Kamu yang mencari tahu, bukan aku. Kalau kamu bisa mengambilnya dari tempat sejauh itu, kamu bisa menanyakan namanya.”

“Kalau tidak?”

Isaura menggeser tumitnya. Sebutir kerikil lepas, dan mereka berdua mendengarkannya jatuh, dan jatuhnya lama.

Ia melihat Ysolde memutih. Bukan wajahnya saja; sampai ke bibir. Selama sepuluh hari Isaura bertanya-tanya apakah malam itu, dengan punggung di garpu jerami dan tangan di dada, ia hanya beruntung. Sekarang ia melihat jawabannya berdiri di atas rumput dengan kaki telanjang. Gadis yang bisa menghentikan lima belas orang tidak bisa maju satu langkah.

“Kamu tidak akan melompat,” kata Ysolde. “Ada Tikus.”

“Tikus punya ibu. Tikus punya kanselir tua di Aurelyth yang akan berdebat dengan siapa saja demi dia. Dan kalau aku tidak ada, sumpahnya tidak ada, dan kalau sumpahnya tidak ada, tidak ada orang yang akan mati karena sup.”

Isaura menarik napas. Kata-kata itu keluar dengan sangat tenang, dan ia menyadari bahwa semuanya benar, dan bahwa ia tidak sedang menggertak. Kesadaran itu datang agak terlambat dan membuat lututnya goyah. “Aku sudah pernah berbaring satu kali tahun ini. Kamu orang yang paling tahu bahwa aku bisa melakukannya.”

Lama sekali tidak terdengar apa-apa selain air.

Kemudian Ysolde menegakkan bahunya. Ia menyisihkan rambut dari wajahnya. Sesuatu masuk kembali ke tempatnya, dagu, dingin, semuanya, dan ia memandang ke atas dan ke bawah sosok di tepi tebing itu seperti seorang ratu yang menerima utusan dari negeri kecil yang tidak disangka-sangka punya pasukan.

“Baik,” katanya.

Isaura menunggu sisanya. Tidak ada.

“Baik?”

“Aku setuju. Tiga-tiganya.” Ysolde mengulurkan tangannya, telapak ke atas. “Turun dari situ. Anginnya masuk ke gigiku.”

* * *

Itu terlalu cepat. Isaura mengetahuinya bahkan ketika ia berjalan kembali di atas rumput dengan kaki yang seperti kaki orang lain. Di Dewan Lumbung, orang yang setuju secepat itu sudah menemukan halaman yang tidak dibaca lawannya.

“Ulangi,” kata Ysolde.

“Apanya?”

“Janjinya. Kata demi kata. Kalau aku mau mengikat diriku, aku mau tahu talinya sepanjang apa.” Ia duduk di batu dan melipat kakinya. Ia mendengarkan dengan mata separuh terpejam, dan bibirnya bergerak mengikuti. “*Tidak akan menyakiti anak-anak.* Anak-anak itu sampai umur berapa?”

“Kamu mau menawar umur?”

“Aku mau jelas. Tobinmu itu enam belas dan membawa garpu.”

“Tobin anak-anak.”

“Hm,” kata Ysolde. “Yang kedua. *Tanpa memberitahumu.* Memberi tahu. Itu katanya?”

“Itu katanya.”

“Dan *setiap orang dicatat*. Oleh siapa saja boleh, asal tercatat.”

“Olehmu. Dengan nama.”

“Dengan nama,” ulang Ysolde. Ia mengangguk, sekali, dan membuka matanya. Matahari ada di dalamnya, dan merahnya jernih sekali. Ia mengucapkan ketiga janji itu dari awal, tepat, tanpa menghilangkan satu kata pun, dan menyebut namanya sendiri di ujungnya; dan pada saat nama itu disebut, rumput di sekitar batu itu rebah selingkaran penuh, sebentar, lalu bangkit. “Sudah. Tanah mendengar. Puas?”

“Tidak,” kata Isaura jujur.

“Bagus. Ratu yang puas tidak lama umurnya.”

Wren kembali menjelang sore dengan sebelas batu, dua di antaranya bolong, dan seekor siput. Mereka makan jelai. Ysolde membebaskan ayam itu dengan syarat. Tidak ada yang menyinggung tebing, tetapi sepanjang petang, setiap kali Isaura berdiri untuk mengambil sesuatu, Ysolde mengangkat kepala.

Ketika lilin sudah menyala, Isaura membuka Buku Nama pada halaman yang baru. Ia tidak meneruskan daftar yang lama. Ia menarik sebuah garis di atasnya, memikirkan judulnya, dan akhirnya hanya menulis tahun. Hew Carrow. Maud Ennis. Linna Brae, yang supnya buruk. Di atas mereka ia menyisakan ruang. Ia sendiri tidak yakin untuk siapa.

*Lain kali aku akan tahu sebelumnya*, pikirnya. *Lain kali dia harus bertanya dulu, dan aku akan bilang tidak.* Pikiran itu memberinya kelegaan yang begitu besar sampai ia lupa memeriksanya. Tobin hidup. Janji itu diucapkan. Rumputnya rebah. Barangkali memang begini caranya, setapak demi setapak, menjinakkan sesuatu.

Ada napas di dekat telinganya. Ysolde berdiri di belakangnya, membungkuk, membaca dari balik bahu. Ia berbau asap dan sabun.

“Itu C, atau ular?” tanyanya.

“C. Carrow.”

“Tulisanmu masih jelek,” kata Ysolde, dan pergi tidur.

Isaura meniup tintanya. Ia menutup buku itu, membetulkan letak lilin, dan berbaring. Di seberang sana napas itu sudah panjang.

*Masih*, pikirnya.

Ia berbaring lama dengan kata itu, membaliknya ke sana kemari, seperti lidah yang terus kembali ke gigi yang goyang. Ysolde pernah melihat tulisannya di Celah Orrin, barangkali. Barangkali itu maksudnya. Tetapi waktu itu Ysolde tidak berkomentar apa-apa.`
},
{
  id: "b15", label: "Bab 15", title: "Orang yang Tidak Dikenal",
  scene: "assets/images/scenes/s15.webp", mood: "town", ambient: ["rain"], music: "theme",
  text: `*Emmet Sorley, juru masak kapal. Memberi makan camar dari jendela dapurnya, lalu memarahinya karena datang.*

Kaki Joss Arden bisa meramalkan cuaca sekarang. Itu satu-satunya hal bagus yang ia dapat dari Sicklemere.

“Besok hujan,” katanya kepada keledai yang berjalan di depannya, sebab tidak ada orang lain. Keledai itu juga bukan miliknya. Ia menemukannya dua hari yang lalu di tepi sungai, sendirian, dengan pelana miring dan karung kosong, dan karena mereka menuju ke arah yang sama, mereka memutuskan untuk berteman. “Kamu percaya, tidak? Tulang pahaku ini lebih pintar daripada kepala pengawal.”

Keledai itu kentut.

“Persis begitu jawabannya.”

Sudah lebih dari dua bulan ia tidur di lumbung orang, di kandang, sekali di dalam tong. Lukanya mengatup, terbuka, lalu mengatup lagi. Ia belajar menambal sepatu dengan pisau roti. Ia belajar bahwa kalau orang ditanya *apa kamu melihat dua orang perempuan*, mereka diam, tetapi kalau ditanya *apa kamu melihat anak kecil yang mengumpulkan kancing*, mereka tersenyum sebelum sempat mencegahnya. Dari senyum yang satu ke senyum yang lain ia sampai ke Skarne.

Lalu, di sebuah penginapan di kaki gunung, dua orang prajurit Ordo yang mabuk berbicara tentang sebuah pondok dekat Skerrin, dan tentang empat belas laki-laki yang pergi ke sana dan tidak pulang. Setelah itu ia tidak perlu lagi tersenyum kepada siapa-siapa.

Ia berhenti di puncak tanjakan untuk membiarkan pahanya mengomel. Senja. Langit di barat merah seperti bagian dalam mulut kucing. Di bawah sana ada hutan pinus, dan di balik hutan itu, menurut hitungannya, satu jam lagi, ada Isaura.

Ia sudah menyusun apa yang akan ia katakan. Pada mulanya pidatonya panjang. Sekarang tinggal, *Yang Mulia, soal jatah kuda itu.*

“Jalan ini tidak ke mana-mana,” kata seseorang.

Gadis itu duduk di atas batu di pinggir jalan dengan keranjang kosong di sampingnya. Umurnya belum dua puluh. Rambutnya hitam dan rok wolnya terlalu besar, dan ia duduk di batu itu dengan punggung yang sangat lurus, sampai Joss, yang sudah menghabiskan tiga belas tahun hidupnya dengan berdiri di dekat singgasana, merasakan tumitnya sendiri mau merapat.

“Semua jalan ke mana-mana, Nona,” katanya. “Yang ini saja barangkali malu mengaku.”

Gadis itu tersenyum. Bagus juga senyumnya. Matanya merah, tetapi semua hal merah pada jam itu, juga saljunya, juga keledainya.

“Kamu pincang.”

“Kakiku yang pincang. Aku sendiri baik-baik saja.”

“Kamu mencari seseorang.”

Joss menggaruk leher keledai itu. Ia tidak bodoh. Ibunya selalu bilang begitu, dengan nada orang yang mengharapkan dukungan. Ia sudah belajar untuk tidak menyebut nama di jalan. Tetapi gadis itu menggeser keranjangnya, dan di pergelangan tangannya ada seutas pita tua yang dipakai sebagai gelang, dan di pita itu, dijahit dengan benang yang tidak rapi, menggantung sebuah kancing tanduk gelap yang ada guratannya. Seperti bulan. Hanya ada satu orang di dunia yang akan menganggap kancing begitu sebagai hadiah.

Tenggorokannya langsung menyempit.

“Nona kenal anak kecil,” katanya. “Yang gigi depannya ada celahnya.”

“Celahnya sekarang dua,” kata gadis itu. “Satu jatuh. Dia memamerkannya kepada ayam.”

Joss tertawa. Tawanya berubah di tengah jalan, dan ia harus berpura-pura memeriksa kaki belakang keledai itu untuk beberapa lama. *Ayam*. Mereka punya ayam. Selama dua bulan ia membayangkan parit.

“Yang satunya?” tanyanya kepada kaki keledai. “Yang keras kepala?”

“Sedang mencuci. Dia menunggumu.” Suara gadis itu ramah sekali. “Dia menangis waktu dengar kamu kabur. Setiap hari dia bilang, *dia pasti ke sini*. Aku sampai bosan.” Ia berdiri dan mengambil keranjangnya. “Aku pulang lewat jalan pintas, terlalu curam buat kakimu. Aku duluan. Biar kukabari dia. Siapa namamu? Yang lengkap. Nanti dia kira aku mengarang.”

Kelak Joss punya banyak sekali waktu untuk memikirkan bagian ini. Tidak ada tanda apa-apa. Tidak ada angin dingin, tidak ada burung yang terbang. Yang ada hanya orang pertama dalam dua bulan yang menanyakan namanya dengan maksud baik.

“Joss Arden,” katanya. “Bilang saja Joss. Bilang, aku bawa keledai.”

“Joss Arden,” ulang gadis itu.

Ia mengucapkannya pelan, dengan setiap hurufnya. Kemudian ia mengangguk, seperti seorang ratu yang menerima upeti, dan berjalan turun di antara pohon-pohon. Baru ketika punggungnya sudah hilang Joss teringat bahwa ia lupa menanyakan nama gadis itu.

* * *

Malam itu bulan tidak ada, dan Joss salah mengambil belokan.

Ia mengaku kepada keledai itu bahwa ini memalukan. Mereka berputar-putar di pinggir hutan sampai ia melihat cahaya, menuju ke sana, dan sudah hampir berseru *halo* ketika sesuatu membuat keledai itu menolak maju.

Api unggun kecil. Gadis itu berlutut di depannya, membelakangi hutan. Di pangkuannya ada sepotong tulang, panjang dan putih, barangkali tulang domba, dan ia sedang mengukirnya dengan sebilah pisau pendek. Pisaunya digerakkan seperti orang menulis. Setiap kali satu goresan selesai, ia meniup serbuknya, dan mengucapkan sesuatu, dan api itu merunduk ke arahnya.

Tidak ada angin. Joss berdiri di antara dua pinus dengan tangan di moncong keledai itu. Udara berbau seperti tempat lilin di kamar orang mati, dan di dalam hutan, jauh, ada anak-anak yang bernyanyi. Jam segini, pikirnya dengan bodoh. Di mana ibu mereka?

Lampu minyak di atas batu merunduk juga, dan begitu pula bara di ujung sebatang ranting yang tergeletak jauh dari api. Semuanya menunjuk kepada gadis itu.

Gadis itu memiringkan tulang itu ke cahaya untuk memeriksa pekerjaannya. Ia tampak puas. Ada dua kata di sana. Joss tidak bisa membacanya dari jauh, kecuali huruf yang pertama, karena paling besar. Huruf J. Ekornya melengkung sedikit terlalu panjang, seperti kalau Joss sendiri yang menulisnya.

*Itu lucu*, pikirnya.

Joss hendak melangkah. Kelak ia yakin bahwa ia memang hendak melangkah. Tulang itu jatuh ke dalam api dengan bunyi yang tidak lebih keras daripada roti dijatuhkan ke meja, dan sesuatu lepas dari dirinya. Tidak sakit. Rasanya seperti ketika kita berjalan di pasar yang ramai sambil menggandeng tangan seseorang, dan mendadak tangan itu tidak ada. Lalu tangan yang lain. Lalu semuanya sekaligus, ratusan, dan yang satu itu, yang paling hangat, yang berbau ragi, menggenggam sedikit lebih lama daripada yang lain sebelum terlepas juga.

Ia duduk di tanah. Keledai itu menginjak jarinya.

Ketika ia mendongak, api itu berdiri lurus dan tempat di depannya kosong.

* * *

“Tiga keping untuk kamar,” kata pemilik penginapan.

“Sudah kubayar. Dua hari yang lalu. Bapak sendiri yang simpan barangku.”

Laki-laki itu memandangnya dengan sabar. Kemarin dulu ia menertawakan lelucon Joss tentang imam dan angsa sampai harus duduk. “Belum pernah lihat Tuan,” katanya. “Maaf. Barang siapa?”

Bungkusan itu ada di rak di belakangnya, di tempat Joss menaruhnya, dengan topi Joss di atasnya. Pemilik penginapan menoleh, melihatnya, dan mengernyit. “Entah punya siapa itu,” katanya. “Ambil saja, kalau Tuan mau. Kasihan topinya.”

Joss membayar lagi. Kemudian, di jalan, ia menyapa dua orang yang pernah minum dengannya. Mereka mengangguk sopan. Seorang perempuan yang seminggu lalu membalut kakinya, memarahinya, dan menyebutnya *anak bodoh* dengan sayang, bertanya siapa yang membalut kakinya serapi itu.

*Lelucon*, katanya kepada dirinya sendiri. *Ini lelucon yang sangat besar, dan semua orang ikut.* Ia menunggu ada yang tertawa. Ia orang yang sabar untuk hal begitu.

Matahari sudah tinggi ketika ia sampai di jalan yang menuju Fernhallow. Di tikungan yang terakhir seorang anak berdiri di tepi jalan dengan sebuah batu yang bolong tengahnya, dan sedang mengintip dunia lewat lubang itu. Ia lebih tinggi daripada yang diingat Joss. Ompong sebelah atas. Topinya miring. Gelang merah di pergelangan kiri. Joss pernah menggendong anak ini di pundak mengelilingi istana, dua putaran, sambil meringkik. Ia mengajarinya meniup lumut supaya jadi api. Ia memukul orang dengan baskom untuknya.

Lubang di batu itu berhenti tepat pada wajah Joss. Di baliknya ada satu mata, kuning gelap dan sangat ingin tahu.

“Halo,” kata Wren. “Bapak tersesat, ya?”

Joss membuka mulut. Ia selalu punya sesuatu untuk dikatakan. Seluruh hidupnya dibangun di atas itu.

“Sedikit,” katanya.

“Kalau ke Skerrin, turun terus. Kalau ke sana,” ia menunjuk ke belakang dengan jempol, “itu rumah kami. Tidak ada apa-apa. Cuma ada ayam.” Ia menurunkan batunya dan melihat keledai itu, dan sesuatu di wajahnya bingung sebentar. “Keledainya mirip keledai orang yang aku kenal.”

“Aku menemukannya.”

“Oh.” Ia menimbang. “Bapak mau kancing? Muka Bapak kayak orang butuh kancing.”

Ia memilih satu dari sakunya, yang jelek, karena bagaimanapun ini orang asing, dan menaruhnya di telapak tangan Joss. Lalu ia pergi, melompat-lompat, dan setelah beberapa langkah ia tidak menoleh lagi.

Joss tetap berjalan. Kakinya yang memutuskan. Jalan itu naik, membelok, lalu ada pagar, dan pagar itu ia pegang.

Di halaman itu sedang ada peperangan soal seprai. Seprainya basah. Di ujung yang satu berdiri gadis berambut hitam, di ujung yang lain Isaura Velmere, dengan lengan baju digulung dan sepotong daun di rambut.

“Dua, lalu tiga,” kata Isaura.

“Tiga, lalu dua,” kata gadis itu, dengan suara yang sepertinya pernah dipakai untuk mengumumkan perang.

“Ini seprai, bukan perjanjian.”

“Justru karena itu harus benar.”

Isaura menyentak ujungnya. Gadis itu tidak melepaskannya, dan terseret dua langkah dengan dagu tetap terangkat. Isaura tertawa.

Joss sudah mengenal Isaura sejak Isaura berumur dua belas. Ia tahu tawanya yang sopan, dan tawanya untuk para duta, dan yang kecil, lewat hidung, yang disimpannya untuk tangga dapur. Yang ini belum pernah ia dengar. Kepalanya terlempar ke belakang. Isaura kelihatan seperti orang yang tidak pernah punya mahkota.

*Di belakangmu*, pikir Joss. *Yang memegang ujung seprai itu. Isa, demi apa pun, dia mengukir di tulang.*

Dan siapa yang mengatakannya? Seorang laki-laki pincang di pagar, dengan janggut dua bulan. *Aku pengawalmu.* Isaura akan menoleh. Ia akan sopan, selalu sopan. Ia akan berjalan ke pagar sambil mengeringkan tangan, dan memiringkan kepala sedikit, dan bertanya siapa namanya.

Joss sudah melawan empat belas imam dengan satu kaki. Ia sudah ditendang, dibakar, dilaparkan. Ia mencoba membayangkan Isaura Velmere bertanya siapa namanya, dan mendapati bahwa di sinilah rupanya batas keberaniannya; persis di pagar ini, setinggi pinggang.

Ia melepaskan pagar itu. Ia menuntun keledainya menuruni bukit, pelan-pelan, karena pahanya sakit, dan ia benar soal hujannya.

Kalau saja ia menoleh sekali lagi. Isaura sudah berhenti tertawa dan sedang memandang ke arah pagar dengan tangan menaungi mata, dan barangkali kakinya sudah maju selangkah, sebelum gadis di ujung seprai itu mengatakan sesuatu dan Isaura berpaling.

* * *

Gang Ragi tidak lagi berbau ragi. Baunya kulit kayu bakar dan got.

Butuh dua belas hari dengan keledai itu untuk sampai ke Aurelyth. Joss memotong janggutnya di sebuah pancuran. Ia tidak tahu kenapa; siapa juga yang akan membedakan.

Sepanjang jalan ia sudah menguji hal itu dengan segala cara. Ia menyebut namanya kepada kepala pengawal di gerbang, orang yang pernah hampir memecatnya, dan orang itu berkata, “Nama yang bagus,” dan ketika Joss lewat lagi seperempat jam kemudian, bertanya siapa dia. Ia pernah menggoreskan namanya dengan arang di pintu sebuah lumbung, dan paginya pemilik lumbung itu berdiri di depannya, menggaruk kepala, dan bertanya apakah Tuan kenal orang ini.

Namanya sendiri tidak menempel. Orang memegangnya sebentar, dengan sopan, dan membiarkannya jatuh.

Ia melihat daftar jaga di dinding pos. *J. Arden* masih ada di sana, dengan tinta yang sudah pudar, dan di sampingnya seseorang menulis: *siapa ini?*

Jadi kertas masih ingat. Itu membuatnya merasa lebih baik selama kira-kira satu jam.

Papan toko itu masih digambari roti berbentuk angsa, gambarnya sendiri, umur sembilan tahun, dan angsanya lebih mirip sandal. Ia berdiri di seberang jalan lama sekali. Pintunya terbuka. Ada antrean, delapan orang, dan setiap orang memegang mangkuk atau kain. Ia berdiri di paling belakang.

Selama berdiri di sana ia memikirkan hal-hal yang masuk akal. Ibu lain. Ibunya sendiri yang mengatakannya dulu, waktu ia hendak menjadi pengawal dan takut tidak akan dikenali lagi kalau pulang dengan seragam. *Aku yang membuatmu, dasar bodoh. Mana ada tukang roti yang tidak kenal rotinya.* Orang di gerbang itu cuma orang di gerbang. Pemilik penginapan cuma pemilik penginapan. Pasti ada batasnya, sihir pun pasti punya batas, dan kalau ada batas, batasnya pasti di sini. Tujuh orang. Enam.

Ia bisa mendengar suara ibunya sekarang. Sedang memarahi seseorang karena menawar.

Tiga. Dua. Ia mencium bau itu, sedikit, di balik semua yang lain. Celemek.

“Berikutnya. Satu orang satu, jangan minta dua.”

Nell Arden lebih kecil daripada di dalam ingatannya. Rambutnya digelung dengan sendok kayu, seperti biasa. Lengannya bertepung, tepung kulit kayu, abu-abu. Ia mendongak, dan matanya, yang sama persis dengan mata Joss, alis yang satu lebih tinggi, melihat ke wajahnya.

Joss tersenyum. Ia tidak bisa mencegahnya. Senyum itu keluar sendiri, yang lama, yang selalu ia pakai kalau pulang terlambat.

Ia melihat ibunya membalas. Satu detik, tidak lebih, wajah itu mulai melakukan apa yang selalu dilakukannya, sudut mulut, lipatan di dekat mata. Lalu berhenti.

“Orang baru?” tanya Nell Arden.

Orang di belakangnya mendesak sedikit. Lalat berputar di atas nampan.

“Iya,” kata Joss.

“Kelihatan. Masih punya pipi.” Ia mengambil sepotong yang paling besar dari sudut nampan, dan baru sesudahnya tampak heran, melihat tangannya sendiri. Ia tidak menukarnya. “Satu keping. Kunyah lama-lama. Rasanya seperti pintu.”

*Pintu yang dimasak dengan sayang*, seharusnya ia menjawab. Itu lelucon mereka. Sudah tiga tahun. Kalau ia mengatakannya sekarang, ibunya akan tertawa, karena itu memang lucu, dan memberinya wajah ramah yang dipakai orang untuk pembeli yang lucu.

“Terima kasih, Bu,” katanya.

Kata yang terakhir itu tergelincir. Nell mendengarnya; semua orang di gang memanggilnya begitu, tentu saja, Bu Nell, Bunda Nell. Perempuan itu sudah menghadap pembeli berikutnya. Joss menaruh kepingnya di atas meja, dan pada saat itulah ia melihat rak di belakang bahu ibunya.

Ada tiga mangkuk di rak itu. Mangkuk ayahnya yang sudah mati. Mangkuk ibunya. Dan satu yang kecil, mangkuk anak, sompek di pinggir, dengan huruf J digoreskan di sisinya memakai paku. Mangkuk itu diisi bunga. Bunga padang yang kecil dan kuning, yang tumbuh di celah tembok kota. Baru dipetik.

“Bagus mangkuknya,” kata Joss. Suaranya terdengar cukup biasa.

“Yang mana? Oh.” Nell menoleh. Ia memandang mangkuk itu. Alisnya yang tinggi turun, dan ia mengusap tangannya ke celemek, sekali, dua kali. “Entah dari mana itu. Sudah lama ada. Mau kubuang, tapi ….” Ia mengangkat bahu. “Setiap kali kupegang mau kubuang, tahu-tahu sudah kucuci.”

“J,” kata Joss.

“Iya. J.” Untuk sesaat perempuan itu tampak seperti sedang mendengarkan seseorang memanggilnya dari kamar sebelah. “Aku tidak kenal siapa-siapa yang J.”

* * *

Di seberang toko itu ada kamar di atas tukang tambal panci. Jendelanya satu, dan retak. Pemiliknya mau menyewakannya dengan separuh harga, asal penyewanya membantu memompa ubub.

Joss menaruh bungkusannya di lantai. Ia menaruh kancing jelek dari Wren di ambang jendela. Ia mengeluarkan roti itu dan duduk di atas ranjang.

Barangkali memang tidak pernah ada. Ia mencobanya, dengan hati-hati. Barangkali ada seorang laki-laki pincang yang terbentur kepalanya, dan yang mengarang seorang ibu di toko roti, dan sahabat seorang ratu, dan kuda bernama Buttercup.

Lebih mudah percaya begitu daripada percaya yang satunya. Tidak ada orang yang mengarang nama begitu, kata Isaura dulu; atau ia yang mengatakannya, dan Isaura yang bertanya. Ia tidak yakin lagi. Dan ketika ia menyadari bahwa ia tidak yakin, ia begitu ketakutan sampai menggigit rotinya, keras, supaya ada sesuatu yang terjadi.

Rasanya seperti pintu. Dengan garam sedikit terlalu banyak di pinggirnya, karena Nell Arden selalu menaburkan garam dengan tangan kiri dan tangan kirinya selalu lebih murah hati. Tidak ada seorang pun di dunia yang tahu itu, selain orang yang pernah berdiri di bangku di sampingnya dan disuruh menghitung cubitannya.

Joss mengunyah. Ia mengunyahnya lama sekali. Di seberang jalan ibunya menurunkan papan dan menutup jendela. Sebuah lampu bergerak naik dari toko ke kamar atas. Selalu lewat tangga yang di belakang. Anak tangga ketiga berbunyi; dari sini tidak terdengar, tetapi ia menganggukkan kepala pada saat yang tepat.

Paginya ia turun sebelum antrean ada.

“Satu,” katanya. “Selamat pagi. Namaku Joss.”

“Nama yang bagus,” kata Nell Arden, dan memberinya yang paling besar.

Pagi berikutnya ia turun lagi. “Selamat pagi. Namaku Joss.”

“Nama yang bagus,” kata Nell.`
},
{
  id: "b16", label: "Bab 16", title: "Hijau di Luar Musim",
  scene: "assets/images/scenes/s16.webp", mood: "field", ambient: ["wind"], music: "theme",
  text: `*Linna Brae, penggembala. Memasak dengan sangat buruk, dan selalu orang pertama yang tertawa.*

Wren yang pertama melihatnya, sebab ia yang harus memberi makan ayam.

“Kak!” serunya dari halaman. “Rumputnya salah!”

Isaura keluar dengan satu lengan sudah masuk ke baju dan satu lagi belum. Kabut masih menggantung di atas padang. Ia melihat apa yang seharusnya ada di sana, pagar, sumur, lereng batu yang kelabu di sebelah selatan, tempat tidak pernah tumbuh apa-apa selain lumut; lalu kabut itu bergeser, dan lereng itu hijau.

Bukan rumput. Ia berjalan ke sana tanpa alas kaki dan berjongkok. Jelai. Tingginya sudah sampai ke lutut, rapat, dengan bulir muda yang masih terbungkus, berdiri di tanah yang kemarin sore masih retak-retak dan bisa dimasuki tangannya sampai ke pergelangan. Ia tahu, karena kemarin sore ia berdiri di sini mencari ayam. Ia memegang satu batang dan menariknya. Akarnya menahan dengan kuat. Tanah di sekelilingnya hitam, basah, dan hangat, seperti roti yang belum matang.

Baunya bagus. Itu yang tidak bisa ia lupakan kemudian. Ia sudah tiga tahun tidak mencium bau itu, dan matanya basah sebelum kepalanya sempat mengajukan keberatan.

“Dia tumbuh semalam?” tanya Wren.

“Jelai perlu sembilan puluh hari.”

“Jadi yang ini curang.”

Ladang itu berbentuk petak, kira-kira sebesar dapur mereka, dengan tepi yang lurus. Di sebelahnya ada petak yang kedua, dan yang ketiga. Orang yang mengerjakannya punya pendapat tentang garis.

Ysolde duduk di tangga batu dengan semangkuk air di antara kedua kakinya, mencuci tangan. Ia mencucinya dengan sikat. Matanya cekung, dan roknya basah oleh embun sampai ke lutut. Ketika Isaura sampai di depannya, air di mangkuk itu sudah cokelat, dan masih ada tanah di bawah kukunya, hitam, sampai ke dalam.

“Kamu yang menanamnya,” kata Isaura.

“Kamu bilang kita kekurangan jelai.”

“Kapan? Dari mana benihnya?”

“Malam hari. Ada orang yang tidur dan ada orang yang bekerja.” Ysolde menyikat ibu jarinya. “Tanah itu cuma malas. Aku menyuruhnya bangun.”

Isaura berjongkok sampai mata mereka sejajar. “Janji yang kedua,” katanya. “Siapa yang membayarnya?”

Sikat itu berhenti. Ysolde memandangnya, dan untuk sesaat ada sesuatu di sana yang hampir seperti rasa hormat, sebagaimana orang memandang anak anjing yang untuk pertama kali menggonggong pada pintu yang benar.

“Tidak ada yang mati untuk ladang itu,” katanya. “Tidak ada satu pun orang yang berhenti bernapas. Kuucapkan dengan namaku kalau mau.”

Ia mengucapkannya dengan namanya. Rumput rebah selingkaran, dan bangkit lagi. Isaura memperhatikannya baik-baik, dan rumput itu tidak kelihatan berbohong.

Ia melihat lagi ke lereng yang hijau. Barangkali memang begini rasanya kalau sesuatu berjalan dengan benar. Ia sudah menuntut, dan ia sudah mendapat jawaban. Benih, tangan yang kotor, semalaman berjongkok di tanah. Ia mengambil sikat itu dari Ysolde dan membersihkan sisanya, kuku demi kuku, dan Ysolde membiarkannya dengan dagu terangkat.

“Sudah tentu ada yang menanamnya lebih dalam dari biasanya,” gumam Isaura. Di bawah kuku yang terakhir ada serpihan putih kecil, keras. Batu, barangkali. Ia mencungkilnya, dan serpihan itu jatuh ke dalam air cokelat dan tenggelam.

* * *

“Joss pasti akan mengejek ini,” kata Isaura.

Mereka sedang mencabuti rumput liar di petak yang kedua, ia dan Wren; ternyata ladang ajaib pun ada rumput liarnya. Matahari di punggung. Hari yang bagus. Kalau ia menengok ke belakang, ke bulan itu, ia sering menemukan dirinya berdiri di petak itu, tepat sebelum kalimat yang berikutnya, dan ingin memegang bahunya sendiri.

“Dia akan bilang, *Yang Mulia, hamba tinggalkan sebentar dan Yang Mulia jadi petani*. Terus dia akan makan semuanya.” Isaura melempar segenggam rumput ke dalam keranjang. “Aneh dia belum sampai. Kakinya barangkali. Kamu ingat tidak, waktu dia menggendongmu keliling istana dan menabrak duta besar?”

Wren mencabut sebatang rumput, memeriksa akarnya, dan mengangguk-angguk karena akarnya bagus.

“Siapa?” tanyanya.

“Joss.”

“Joss itu siapa?”

Isaura tertawa. “Lucu.”

“Aku tidak melucu.” Wren mendongak. Ada lumpur di hidungnya. Matanya jernih, dan kerutan kecil di dahinya adalah kerutan yang sungguhan, yang dipakainya kalau ada hitungan yang tidak cocok. “Dia temannya Kakak?”

Seekor belalang melompat dari batang ke batang. Isaura memperhatikannya.

“Joss Arden,” katanya pelan-pelan. “Pengawalku. Dia mengajarimu menyalakan api dengan lumut. Dia yang memukul imam itu dengan baskom.”

“Imam itu kena batu,” kata Wren. “Jatuh dari atas. Aku lihat.” Ia berhenti. “Aku lihat … ada yang jatuh. Bunyinya *teng*.” Kerutannya menjadi lebih dalam. “Yang mengajariku soal lumut itu ….” Mulutnya tetap terbuka. Isaura melihatnya masuk ke dalam ingatannya sendiri seperti masuk ke kamar yang ia hafal, mengulurkan tangan ke arah sebuah rak, dan tidak menemukan raknya. “Aku bisa sendiri, kayaknya. Dari dulu.”

“Dua minggu lalu kita menari di halaman. Kamu menjerit sampai keledai Pak Corwin lari. Kamu bilang, *dia akan bawa Buttercup*.”

“Kita menari karena …,” kata Wren, lalu tidak bisa meneruskan, dan bibirnya mulai bergetar. “Kak, aku sakit, ya?”

Isaura memeluknya. Ia memeluknya di antara jelai dan berkata tidak, tidak, tidak apa-apa, Kakak yang salah, Kakak yang tertukar nama. Dadanya dingin sekali. Kemudian ia berjalan ke rumah, tidak berlari, dan mengambil Buku Nama dari bawah alas tidurnya.

Halaman seratus empat puluh tiga. Tulisan tangannya sendiri, dari Celah Orrin, dengan tinta yang tersendat-sendat karena beku: *Joss Arden?* Ia pernah membayangkan akan mencoret tanda tanya itu suatu hari dan memperlihatkannya kepada Joss. Tulisan itu masih ada. Ia mengusapnya. Ia membawanya ke halaman dan memperlihatkannya kepada Wren. Wren membacanya keras-keras dengan patuh, lalu beberapa detik kemudian memandang ke atas lagi.

“Siapa itu?”

Isaura turun ke Skerrin siang itu juga. Mereka tidak memandanginya, tetapi mereka menjawab. Ya, pernah ada laki-laki yang namanya diserukan anak itu kepada semua ayam. Tidak, tidak ingat siapa. Una Brannoch, yang pernah mendengarkan seluruh kisah tentang angsa di ruang sidang dan tertawa sampai harus memegangi perapian, memejamkan matanya yang abu-abu lama sekali.

“Ada lubangnya,” katanya akhirnya. “Aku bisa merasakan pinggirnya.” Ia membuka mata. “Aku pernah merasakan yang seperti ini dulu. Entah kapan. Waktu itu besar sekali. Kukira itu umurku.”

Dan di jalan pulang, dengan kaki yang terus berjalan karena tidak ada yang menyuruhnya berhenti, Isaura memikirkan seorang laki-laki berjanggut yang berdiri di pagar pada hari mereka bertengkar soal seprai. Laki-laki itu menuntun seekor keledai. Ia sudah pergi sebelum Isaura sempat melihat wajahnya. *Peziarah*, kata Ysolde waktu itu. *Mencari jalan ke Skerrin.* Tetapi ia pincang, dan ada sesuatu pada bahunya, sesuatu dalam cara ia memindahkan berat badannya. Isaura berdiri di tengah jalan dan menekan mulutnya dengan kedua tangan.

* * *

“Aku mau jujur,” kata Ysolde.

Ia mengatakannya sebelum Isaura sempat membuka mulut. Ia ada di dapur, di kursinya, dengan kedua tangan di atas meja. Tidak ada yang dimasak. Ia menunggu, dan rupanya sudah menunggu dari tadi.

“Kamu pergi ke bawah menanyakan seseorang. Tikus bilang. Tikus menangis.” Ia menyebut yang terakhir itu seolah itu keberatannya yang utama. “Duduk.”

“Apa yang kamu lakukan padanya?”

“Malam itu mahal.” Ysolde tidak mengalihkan matanya. “Lima belas orang. Aku sudah bilang, harus ada yang ditaruh di timbangan. Pengantin itu tidak cukup. Aku sudah hampir jatuh, dan masih ada empat di luar, dan kamu berdiri di tengah-tengah sambil berteriak *lari* kepada orang yang salah. Aku perlu sesuatu yang besar. Yang dicintai. Dan aku punya satu nama, lengkap, yang baru saja kamu berikan padaku sambil menari.”

Isaura mendengar bunyi kursi. Ia sudah duduk.

“Aku membakar namanya. Bukan orangnya.” Suara itu tetap rata. “Dia hidup. Tidak ada satu goresan pun di badannya. Dia cuma tidak lagi dikenal. Itu ada caranya; tidak penting. Tiga Janjimu baru diucapkan sepuluh hari sesudahnya. Jadi aku tidak melanggar apa-apa.” Ia menunggu sebentar. “Aku memilih yang paling ringan.”

“Ringan.”

“Pilihan yang lain itu Tikus.”

Di luar, ayam-ayam ribut karena sesuatu, lalu tenang lagi. Isaura menatap tangan di atas meja itu. Ada yang tidak pas; ia merasakannya. *Kenapa baru sekarang. Kenapa Wren masih menyebutnya minggu lalu.* Apakah Wren masih menyebutnya minggu lalu? Ia mencoba mengingat, dan pikirannya melompat ke pagar, ke bahu itu, dan ia tidak bisa berpikir lagi.

“Kenapa aku masih ingat?”

“Karena kamu terikat padaku.” Ysolde menyentuh dadanya sendiri dengan dua jari. “Tanah kira kita satu orang. Aku tidak bisa melupakan yang kubakar. Jadi kamu juga tidak.”

“Kembalikan.”

“Tidak bisa.”

“*Kembalikan*.”

“Kalau bisa,” kata Ysolde, “kamu pikir aku ….” Ia berhenti. Sebentar ada sesuatu yang bergerak jauh di bawah wajahnya, seperti ikan besar di bawah es. “Tidak bisa. Yang sudah dibakar sudah dibakar. Benda-bendanya masih ada. Tulisannya. Lagu, kalau ada. Orangnya tidak.”

Isaura teringat akan segelas air. Malam terakhir di biara, di lorong. *Apa Yang Mulia perlu sesuatu?* Joss membawakannya, dan mereka berdiri di sana, dan tidak ada yang bisa ditambahkan. Isaura punya seluruhnya. Tangga dapur, angsa, janggut yang gagal ketika Joss berumur tujuh belas. Tidak ada satu orang pun di dunia yang bisa ia ajak mengingatnya. Kalau orang mati, ada pemakaman; orang duduk berjajar dan berkata *dia itu, ya*, dan yang lain menyambung. Ia mencoba menangis dengan pantas dan yang keluar malah pertanyaan.

“Ibunya?” katanya. “Nell?”

Ysolde tidak menjawab.

Maka Isaura menangis juga. Ia tidak memilih untuk melakukannya di sana, di depan orang yang mengerjakan ini. Ia menangis dengan dahi hampir menyentuh meja, dan buruk sekali, dengan suara yang belum pernah ia keluarkan di depan siapa pun sejak ia dinobatkan. Ia mendengar kursi digeser. Ia mendengar kaki telanjang di lantai batu.

Lalu ada lengan yang melingkari kepalanya.

Kaku sekali. Seperti orang yang diberi bayi dan tidak diberi tahu di mana harus memegang. Setelah beberapa saat lengan itu mengencang. Pipi Isaura tertekan ke wol yang berbau asap dan cengkih, dan sebuah tangan naik ke rambutnya, lalu diam di sana.

“Sudah,” kata Ysolde di atas kepalanya. Suaranya aneh. “Sudah. Kularang.”

Isaura seharusnya mendorongnya. Ia mencengkeram rok itu dengan kedua tangan dan menangis ke dalamnya. Tidak ada orang lain. Itu yang paling mengerikan, dan ia memikirkannya jauh malam nanti, sambil menatap lilin, bahwa pelukan itu sungguhan. Ia bisa membedakannya. Jantung di bawah telinganya memukul secepat jantungnya sendiri, dan orang yang membuat lubang itu berdiri di pinggirnya dan memegangi Isaura supaya tidak jatuh.

* * *

Mereka datang pada minggu itu juga.

Mula-mula tiga orang, dengan bibir hitam karena kulit kayu. Mereka berdiri di luar pagar dan memandangi petak-petak hijau tanpa berkata apa-apa, dan seorang di antara mereka mulai gemetar. Isaura memberi mereka makan.

Yang gemetar itu seorang ibu. Ia mengunyah jelai mentah langsung dari bulirnya, dan ketika Isaura melarangnya karena perutnya akan sakit, ia berkata bahwa itu tidak apa-apa, sudah lama perutnya tidak punya apa-apa untuk dikeluhkan.

Keesokan harinya dua belas. Kemudian mereka tidak bisa dihitung lagi. Mereka mendaki dari Wend membawa anak-anak dan panci kosong, lalu tidur di lereng. Pada pagi hari petak yang keempat dan yang kelima sudah ada, dan kuku Ysolde hitam lagi.

Skerrin menutup pintu-pintunya. Rowan Brae menggembalakan dombanya lewat jalan yang lain.

Isaura mengira para pendatang itu akan lari kalau melihat mata Ysolde. Ia sudah menyiapkan sesuatu untuk dikatakan. Pada sore yang keempat, Ysolde keluar dari pondok ketika matahari rendah dan menyinari tepat ke wajahnya, dan semua yang di lereng itu melihat. Terdengar satu tarikan napas dari dua ratus orang. Seorang perempuan menjatuhkan pancinya.

Seorang laki-laki tua maju. Lututnya sudah tidak bagus, dan ia turun dengan susah payah, berpegangan pada pagar.

“Dari kecil kami diajari takut pada mata itu,” katanya. Air matanya mengalir ke dalam janggut. “Datangnya dari bawah, kata imam. Dari bawah tanah.” Ia menyentuh jelai itu dengan ujung jari, dengan sangat lembut. “Tiga tahun kami berdoa ke atas. Tidak ada yang turun. Akhirnya dari bawah yang mengirim roti.”

Dan ia menempelkan dahinya ke tanah. Lalu yang di belakangnya. Lalu seluruh lereng, sebaris demi sebaris, sampai tidak ada lagi yang berdiri selain anak-anak kecil yang bingung.

Ysolde berdiri di tangga dengan tangan di sisi tubuhnya. Isaura ada di ambang pintu, di belakangnya, dan yang terlihat olehnya hanya separuh wajah. Itu cukup.

Isaura pernah melihat orang yang kelaparan diberi mangkuk pertama. Ada saat, sebelum mereka makan, ketika mereka hanya memegangnya, dan seluruh tubuh mereka menunduk ke arah kehangatan itu. *Lantai itu*, pikir Isaura. *Di gua. Ia melihat ke lantai dan menunggu.*

Dagu Ysolde terangkat. Bahunya, yang selama tiga bulan ini lurus karena dipaksa, sekarang lurus karena memang di situlah tempatnya. Ia mengangkat satu tangan, sedikit, telapak ke bawah. Seseorang terisak bahagia.

“Berdiri,” kata Ysolde. “Kalian boleh makan.”

Suaranya tidak keras. Semua orang mendengarnya.

Orang-orang mulai bangkit, dan di barisan ketiga ada seorang anak laki-laki yang terlalu tinggi, dengan pergelangan tangan menjulur dari lengan baju. Tobin Reeve bangkit paling lambat. Ia tidak melihat ke jelai. Ia tidak melihat ke Ysolde. Matanya bertemu mata Isaura, dan tidak ada syukur di sana. Isaura mengenali wajah itu. Ia pernah melihatnya di ambang pintu dapur ini. *Aku tidak lari*, kata wajah itu, *karena aku sudah tahu apa yang terjadi pada orang yang lari.*

Tobin sudah tiga kali datang memeriksa ejaan. Lima belas nama. Ia hafal semuanya.

Yang terakhir pergi seorang perempuan tua. Ia sudah menerima jelainya dan tidak juga beranjak dari kaki tangga. Hidungnya bergerak. “Nona baunya seperti suami saya,” katanya, “waktu kami mengantarnya.”

Orang di sebelahnya menyikutnya. Isaura sudah maju selangkah.

“Cengkih murah,” kata Ysolde. Ia memandangi perempuan itu dari atas, lama. “Kamu pelit pada suamimu.”

“Iya, Nona,” kata perempuan itu. “Memang tidak ada uangnya.”

Hening sebentar. “Beri dia dua takar,” kata Ysolde kepada siapa saja yang ada di dekatnya, dan masuk ke rumah. Ia mencuci tangannya sekali lagi, sampai ke siku.

“Mereka menyukaiku,” kata Ysolde malam itu. Ia terjaga di sebelah lilin dengan mata terbuka lebar. Di luar, di lereng, ratusan orang bernapas. “Kamu lihat? Aku tidak melakukan apa-apa. Aku cuma keluar.”

“Aku melihatnya,” kata Isaura.

“Kamu tidak pernah bilang rasanya begitu.”

“Memangnya orang belum pernah berlutut kepadamu?”

Ysolde tidak segera menjawab. Kukunya mengikuti sebuah retakan di lantai, maju dan mundur. “Ke arahku, pernah,” katanya. “Ada orang lain yang berdiri di depan. Semua lutut itu punya dia. Aku kebagian tepinya.” Kuku itu berhenti. “Yang tadi itu semuanya punyaku.”

Isaura memikirkan dua ribu ciuman di buku jari kedua. “Buatku tidak begitu rasanya,” katanya. “Aku selalu tahu mereka mau apa.”

Pada hari yang kesembilan seorang peziarah dari selatan membawa selebaran. Kertasnya bagus, kertas pesisir, dan cetakannya tebal. Ia memberikannya kepada Isaura karena Isaura yang berdiri paling dekat, dan bertanya apakah Nyonya bisa membacakannya; semua orang di jalan membicarakannya, dan ia sendiri tidak bisa membaca.

Di bagian atas ada gambar kapal. Isaura membacanya sekali dalam hati.

Wren datang dengan sekeranjang telur dan berjinjit untuk melihat. Ia mencari namanya sendiri pada setiap benda bertulisan, seperti semua anak yang belum lama bisa membaca, dan hampir tidak pernah menemukannya.

“Kak,” katanya senang. “Itu aku!”

*WREN VELMERE*, kata kertas itu, dengan huruf setinggi ibu jari. *RATU NYTHORIA.*`
},
{
  id: "b17", label: "Bab 17", title: "Jalan Pulang",
  scene: "assets/images/scenes/s17.webp", mood: "hearth", ambient: ["wind", "fire"], music: "theme",
  text: `*Maud Ennis, bidan. Berkata ia tidak suka bayi. Menyimpan daftar ulang tahun mereka semua di balik pintu.*

Kabar buruk naik gunung lebih cepat daripada kabar baik, sebab yang buruk tidak membawa barang.

Tobin Reeve membawanya dari dusunnya, dalam bentuk selembar maklumat yang diturunkan dari pintu lumbung, masih ada pakunya. Segelnya Sabit. Isaura membacanya di tangga batu, sementara di lereng orang-orang memotong petak jelai yang pertama dan bernyanyi. *Hukum telah dipanggil dan tidak dipenuhi*, kata maklumat itu. *Utang yang disebut dan tidak dibayar adalah utang yang tumbuh. Tanah akan mengambil sendiri kalau tidak diberi. Siapa pun yang melindungi yang berutang, ikut berutang.* Di bawahnya nama Bruder Ansgar, bukan nama Cassian.

“Panen sudah tumbuh,” kata Wren. Ia membaca dari bawah ketiak Isaura. “Berarti tanahnya tidak marah, kan? Berarti tidak usah.”

“Mestinya begitu.”

“Terus kenapa masih?”

Karena itu hukum, pikir Isaura, dan hukum tidak melihat ke luar jendela. Hari ini jelai tumbuh, dan mereka berkata utangnya ditunda. Tahun depan hujan terlambat. Sepuluh tahun lagi, dua puluh, ketika Wren sudah punya anak yang giginya ompong, seseorang akan membuka lemari di Sicklemere, dan baris yang kedua itu masih ada di sana, dengan tinta yang baru disalin. Selama tiga bulan ia mengira ia sudah menyelamatkan anak ini. Yang ia lakukan hanya membawanya lari.

Isaura pergi ke dapur dan mencuci semua mangkuk. Ia mencucinya dengan teliti. Ketika mangkuk terakhir sudah kering, ia tahu apa yang akan ia katakan, dan ia sedikit gemetar, tetapi bukan karena ragu-ragu.

“Aku mau pulang,” katanya.

Ysolde duduk di kursinya dan menerima laporan dari dua orang peziarah tentang pembagian jelai. Dengan satu gerakan jari ia menyuruh mereka keluar.

“Hukum itu ditulis atas nama mahkota,” kata Isaura. “Yang bisa menghapusnya cuma orang yang memakainya, dari atas takhtanya, di depan Dewan. Bukan dari pondok gembala. Aku lari karena hukum itu mau mengambil dua orang. Sekarang aku akan pulang dan mencabutnya sampai ke akar. Dua barisnya.” Ia menarik napas. “Mereka boleh menangkapku di gerbang. Mungkin mereka akan mencoba. Tetapi tidak ada seorang pun lagi yang akan naik ke batu itu. Tidak sepuluh tahun lagi, tidak seratus.”

Ia sudah siap berdebat. Ia sudah menyusun jawaban untuk *bahaya*, untuk *bodoh*, untuk *mereka akan menyembelihmu dan aku ikut mati*. Ysolde memandanginya dari ujung meja, lama, dengan jari-jari bertaut di bawah dagu. Mata merah itu bersinar sangat tenang.

“Akhirnya,” katanya.

“Akhirnya apa?”

“Kamu bicara seperti orang yang punya tembok.” Ysolde berdiri. Ia mengambil jubah imam yang tua itu dari paku, menimbangnya, dan melemparkannya ke tempat kain lap. “Aku ikut, tentu saja. Kamu tidak akan bertahan sampai jembatan pertama tanpa aku. Dan aku perlu pakaian. Aku tidak masuk ke Velmarch dengan rok domba.”

Ysolde tidak bertanya apakah ia boleh. Isaura mendengar kalimat itu, dan mendengar bahwa ia sendiri tidak pernah menawarkannya. Kota itu berisi empat puluh ribu orang. Ia memikirkan empat puluh ribu orang itu, pengantin dengan lima pita, tiga kalimat yang diucapkan di atas batu. Ia memikirkan juga jalan ke selatan tanpa Ysolde, dan apa yang akan menunggunya di setiap tikungan. Kedua pikiran itu ia taruh berdampingan. Tidak ada yang mau kalah.

“Dengan Tiga Janji,” katanya.

“Dengan Tiga Janji,” kata Ysolde. Sudut bibirnya naik. “Kata demi kata.”

* * *

Ada empat ratus orang di mulut Celah Orrin, dan mereka berkemah dengan rapi.

Tenda-tenda layar berjajar seperti atap sebuah kota kecil, berbau ter dan ikan asin. Panji Orsolan berkibar di tengah-tengahnya, biru, dengan kapal perak.

Bendera Isaura adalah saringan sup. Itu kain putih yang paling besar yang mereka punya. Sebelum menjadi saringan sup, kain itu kain pemakaman, dan kalau angin datang dari depan Isaura masih bisa mencium cengkihnya. Tiga titik cokelat di tengahnya bisa dikira lambang apa saja.

Ia mengikatkannya di gagang sapu dan berjalan dengannya melewati barisan orang bersenjata, dengan rok wol dan sepatu Skarne, menggandeng Wren. Mereka membuka jalan. Beberapa dari mereka mencari mahkotanya dan tidak menemukannya; yang mereka lihat tangannya yang kapalan. Seorang juru mudi tua membuka topi, lalu tampak kesal pada dirinya sendiri.

Ysolde menunggu di atas, di batu tempat Celah itu terbuka. Isaura yang memintanya. *Mereka harus bisa melihatmu*, katanya, *dan kamu tidak boleh turun, apa pun yang mereka katakan padaku.* Kalau menoleh, ia bisa melihatnya, kecil dan hitam di langit, duduk dengan punggung lurus.

Adela Orsolan keluar dari tenda yang paling besar tanpa mantel.

Ia perempuan yang tinggi, dengan rambut merah yang sudah separuh abu-abu dan tangan seorang pelaut. Isaura selalu sedikit takut kepadanya. Adela pernah berkata di meja makan kerajaan bahwa ikan membusuk dari kepala dan sup ini berbau istana. Sekarang ia berdiri di rumput dengan mulut sedikit terbuka dan melihat ke satu titik, setinggi pinggang.

“Ibu,” kata Wren. “Aku ompong.”

Adela berlutut. Bukan karena ia hendak berlutut. Ia menarik anak itu dan menekannya ke lehernya. Bahunya bergerak, dan tidak ada bunyi apa pun; empat ratus orang memandangi sepatu mereka masing-masing. Ia mencium ubun-ubunnya. Ia memegang wajahnya, membuka mulutnya untuk melihat gigi yang tidak ada, memeriksa telinga, siku, jari-jari, menghitung semuanya. Ia sampai ke gelang merah itu, memutarnya, lalu meneruskan.

“Kau lebih tinggi,” katanya. Suaranya hancur. “Siapa yang mengizinkanmu lebih tinggi?”

“Kak Merah kasih aku telur setiap hari.”

Barulah Adela mendongak. Matanya hijau dan kering, dan Isaura tahu bahwa dirinya tidak akan ditawari duduk.

“Keluarga kalian,” kata Adela Orsolan, dan berdiri, dengan satu tangan masih di kepala putrinya. “Keluarga Velmere. Empat ratus tahun, dan yang kalian tahu cuma satu cara memperbaiki sesuatu. Kalian cari anak orang. Kalian mandikan. Kalian suruh dia tidur. Lalu kalian menangis, dan menulis lagu.”

“Iya,” kata Isaura.

Adela sudah menarik napas untuk bantahannya, dan harus mengeluarkannya lagi.

“Kau tidak membela diri.”

“Tidak ada yang bisa kubela. Aku ada di atas batu itu. Aku melihat ukuran baskomnya.” Isaura menancapkan gagang sapu itu ke tanah. “Aku tidak tahu soal Wren sampai pisaunya sudah di leherku. Tetapi aku ratu, dan itu ditulis atas nama mahkotaku, dan aku tidak pernah bertanya. Empat tahun aku membaca semua pasal kecuali yang itu. Itu salahku.”

Angin menggerakkan tali-tali tenda. Wren melihat dari yang satu ke yang lain, sambil memegang tangan ibunya.

“Aku mengirim tujuh orang kepadamu,” kata Adela kemudian. Suaranya lebih rendah. “Akhir musim semi. Kapten Reyne sudah bersamaku sejak kapal pertamaku. Aku bilang padanya, ambil anakku, jangan sakiti siapa-siapa. Mereka tidak pulang. Aku menunggu tiga minggu. Lalu aku berhenti berpura-pura.”

Isaura sudah menyiapkannya. Ia mengeluarkan kertas itu dari balik bajunya. Tobin yang mendiktekan ejaannya, dan yang tahu separuh dari ini; separuhnya lagi harus ia pungut dari saku-saku.

“Edric Reyne,” ia membaca. “Kapten. Membawa permen untuk anak-anak di setiap pelabuhan. Rusk Hobday. Emmet Sorley, juru masak. Ia punya burung camar.” Ia membaca ketujuh-tujuhnya. Ia membacanya perlahan, dan di suatu tempat di antara tenda-tenda seorang laki-laki mulai menangis pada nama yang kelima. “Mereka dikubur di belakang pondok. Ada jelai di bawah lidah mereka, aku tidak punya gandum. Kuburnya kutandai. Kalau keluarganya mau menjemput, akan kuantar sendiri.”

“Siapa yang membunuh mereka?”

“Orang yang melindungiku.”

Mata hijau itu naik, melewati bahu Isaura, ke batu di langit.

“Kau tidak bilang, *mereka datang bersenjata*,” kata Adela. “Kau tidak bilang, *itu malam hari*.”

“Kapten Reyne bilang dia cuma mau anaknya. Aku percaya. Aku mencoba menyuruh mereka lari.” Isaura melipat kertas itu dan menyerahkannya. “Aku tidak berhasil. Itu juga salahku. Aku sudah membuat dia bersumpah supaya tidak terjadi lagi.”

“Dan kau percaya sumpahnya.”

Isaura tidak menjawab secepat yang ia inginkan. “Aku mengawasinya,” katanya.

Adela memandangi kertas itu. Ia menghapus sesuatu di pipi, dengan marah, dengan pangkal telapak. Lalu ia merogoh ke dalam saku roknya, dan menaruh sesuatu di tangan Isaura, kecil dan dingin. *Amber* gelap. Di sisi dalamnya, bulir gandum.

“Orangku membelinya dari seorang tukang jarum,” katanya. “Dari sinilah aku tahu kau hidup. Selama dua hari aku menggenggamnya dan membencimu, dan bersyukur.” Ia menutupkan jari-jari Isaura di atas cincin itu, agak keras. “Ambil. Aku tidak menyimpan barang orang mati, dan aku juga tidak menyimpan barang orang yang belum mati.”

* * *

Pada akhirnya Isaura ditawari duduk juga, di atas peti ikan. Ia datang sebagai buronan dengan bendera dari saringan. Ada peta di atas meja, dan selama satu jam berikutnya ia lupa takut.

“Kamu menaikkan Wren,” kata Isaura, “karena kamu perlu mahkota di pihakmu untuk menghapus Hukum Panen. Kamu sudah punya mahkota di pihakmu. Aku akan menghapusnya. Aku akan melakukannya sebelum panen, di depan Dewan, dan aku tidak perlu pasukanmu untuk itu. Yang aku perlu, kamu tidak menyerang selama aku bekerja. Gencatan sampai panen.”

“Dan sebagai gantinya?”

“Tidak ada gantinya. Kamu dapat anakmu tidak disembelih.” Isaura menarik peta itu lebih dekat. “Dan besok pagi kamu buka gudang di Saltmere.”

Orang-orang Adela bergumam. Adela mengangkat sebelah tangan.

“Kalian punya gandum untuk satu musim di sana,” kata Isaura. “Gandum Tavrin, dibeli waktu harganya masih harga. Kalian menunggu harganya naik lagi. Aku tidak menyalahkanmu, kamu memberi makan orangmu sendiri dulu. Tetapi kalau kamu mau orang lembah menerima putrimu suatu hari nanti sebagai ratu, mereka harus ingat siapa yang memberi mereka makan tahun ini. Jual kepadaku dengan harga tahun lalu, dibayar sesudah panen. Atau biarkan mereka ingat bahwa kapalmu penuh, dan mereka mengubur anak-anak.”

“Itu pemerasan.”

“Itu hitungan,” kata Isaura. “Kamu mengajariku caranya. Di pertunanganmu. Kamu bilang, jangan pernah meminta kepada orang Marrow, tunjukkan angkanya.”

Lama sekali Adela memandanginya, dengan alis yang satu bergerak-gerak. “Umurmu waktu itu sebelas tahun,” katanya.

“Aku mencatatnya.”

Adela menyumpah, dengan sangat bagus, dalam dialek pesisir. Lalu ia mengulurkan tangan, dan jabatannya seperti tali tambat.

Bagian yang sulit masih duduk di atas gulungan layar, mengayun-ayunkan kaki. “Wren pulang bersamaku,” kata Adela.

“Aku mau ikut Kak Isa,” kata Wren.

Ia mengatakannya langsung, tanpa jahat, sambil mengupas telur. Kemudian ia mendongak, melihat wajah ibunya, dan mengerti. Telur itu berhenti di udara. “Ibu boleh ikut juga,” katanya cepat-cepat. “Ibu sama aku sama Kak Isa sama Kak Merah. Muat, kok. Istananya besar.”

Sesuatu yang tidak bisa dipasang kembali jatuh di antara mereka. Isaura memandang ke arah lain. Ia sudah pernah melihat perempuan ini berdiri di haluan sewaktu badai.

“Tidak,” kata Adela. Suaranya cukup rata. “Perempuan itu membunuh tujuh orangku. Kau mau aku mengirim anakku tidur satu atap dengannya?”

“Siapa yang masih memburu Wren?” tanya Isaura.

Adela diam.

“Ordo. Mereka punya orang di setiap desa. Mereka punya orang di pesisir juga, kamu tahu itu. Saltmere punya tembok, dan Ansgar cuma perlu satu tukang roti yang percaya kepadanya.” Isaura membenci kalimat berikutnya bahkan sebelum mengucapkannya, sebab itu kalimat Ysolde. “Mereka tidak akan datang ke tempat dia berada. Tidak lagi. Mereka sudah mencoba dengan lima belas.”

Adela menoleh ke batu di atas sana. Sosok hitam itu tidak bergerak sejak tadi. Tidak ada yang tahu ke mana ia memandang, dan setiap orang di perkemahan itu yakin bahwa yang dipandangnya adalah dirinya. Isaura melihat Adela Orsolan menghitung, dengan rahang terkatup, angka demi angka, tidak menyukai jumlahnya, lalu memeriksanya sekali lagi.

“Aku ikut ke Aurelyth,” katanya akhirnya. “Bukan sebagai tamumu. Aku sewa rumah sendiri, dengan pengawalku sendiri. Aku melihat anakku setiap hari. *Setiap* hari, Isaura. Kalau suatu pagi aku datang dan dibilang dia sedang tidur, aku bakar kotamu.”

“Baik.”

“Dan ayahnya,” kata Adela. Ia tidak meneruskan untuk beberapa lama. “Aku sudah mengirim cincinnya pulang. Kalau dia ada di sana, taruh dia di tempat yang tidak kulihat.”

Ysolde masih duduk di batu itu ketika Isaura sampai di atas, persis seperti waktu ditinggalkan. Baru dari dekat kelihatan bahwa kedua tangannya mencengkeram tepi batu, dan buku-buku jarinya putih.

“Tiga puluh satu pemanah,” katanya. “Yang di kanan tenda, yang janggutnya merah, membidik punggungmu dari awal sampai akhir. Aku sudah memilih jarinya.”

“Kamu berjanji tidak turun.”

“Aku tidak turun.” Ia melepaskan batu itu, jari demi jari. “Perempuan itu mengancam apa?”

“Membakar kota.”

“Kota yang mana?”

“Kotaku. Kalau terjadi apa-apa pada Wren.”

Ysolde memandang ke bawah, ke tenda besar itu, dan Isaura melihat di wajahnya sesuatu yang belum pernah ditujukan Ysolde kepada orang yang masih hidup. Ia sedang menilai barang, dan barangnya bagus.

“Dia membenciku dengan rapi,” kata Ysolde. “Tidak berteriak. Tidak meludah. Kalau dia orangku, sudah kujadikan laksamana.” Ia turun dari batu dan mengibaskan roknya. “Tahun berikutnya kuracun.”

“Kenapa diracun?”

“Karena orang macam itu cuma minta izin satu kali.” Ia mulai berjalan, dan pada langkah pertama lututnya menekuk. Kakinya kesemutan. Kaki Isaura juga, sejak setengah jam yang lalu. Tidak ada yang menyebutnya.

* * *

Pada malam terakhir mereka makan semua telur.

Tidak ada yang mengusulkan malam terakhir. Mereka hanya bergerak lebih pelan. Wren menjelaskan kepada Tuan Untung bahwa istana punya kolam, dan bahwa jabatannya di sana akan naik. Isaura menulis di Buku Nama, lalu tidak menulis, lalu berjalan dari jendela ke tungku. Ada bekas pisau di bingkai itu. Ada kisi-kisi arang di lantai yang tidak pernah berhasil ia gosok. Di balok, anak-anak burung layang-layang sudah hampir terlalu besar untuk sarangnya.

Ayam-ayam akan dititipkan kepada Una. Isaura sudah turun sore tadi, membawa beberapa keping perak dari kantong Adela, dan menaruhnya di meja Una sebagai ganti setengah karung yang masih terutang. Perempuan tua itu tidak mengambilnya. Ia mendorongnya kembali. *Belum musim dingin*, katanya. *Janjimu masih hidup. Jangan kaubunuh cepat-cepat; siapa tahu nanti kau perlu alasan untuk kembali.*

Rowan Brae berdiri di pintu rumahnya sendiri ketika Isaura lewat. Ia tidak masuk dan tidak menyapa. Ada dua pita di pergelangan tangannya.

“Kamu mondar-mandir,” kata Ysolde.

“Aku memeriksa tungkunya.”

“Tungkunya mati. Aku yang mematikannya. Sudah kutunggui sampai mati.” Ysolde berdiri di tengah dapur dengan gaun yang dibawakan perempuan-perempuan peziarah, hitam, sedikit terlalu besar. Rambutnya disanggul. Ia kelihatan seperti sesuatu yang baru dikeluarkan dari kotaknya. Tetapi ia tidak kelihatan senang; ia melihat ke kursi itu, ke meja yang dibuat dari pintu, ke noda di atas batu perapian, seperti orang memeriksa barang yang akan ditinggalkan dan mencari cacatnya. “Aku akan punya dapur dengan enam tungku,” katanya.

“Iya.”

“Dan orang yang mengurus apinya.”

“Iya.”

“Yang ini bahkan tidak bisa membuat satu roti yang layak.”

Isaura memandangi roti di atas meja. Roti tadi pagi. Hitam seluruhnya, dan tinggal separuh. “Tidak bisa,” katanya.

Ysolde mengangguk, seakan perkara itu sudah diputus. Kemudian ia mendorong mereka berdua keluar, ke dalam gelap yang sudah hampir pagi, dengan bungkusan dan ember katak, dan menutup pintu dapur di belakangnya. Isaura mendengar bunyi besi. Pintu itu punya kunci; ia sendiri tidak pernah tahu. Rupanya selama ini kunci itu tergantung di dalam cerobong. Ysolde memutarnya, mencobanya, mencobanya sekali lagi, dan menjatuhkannya ke dalam saku gaun yang hitam itu, ke tempat, barangkali, ada juga sebuah kancing.

“Untuk apa dikunci?” tanya Isaura. “Tidak ada yang bisa dicuri.”

“Supaya tidak ada yang memperbaiki rotiku.”

Mereka menuruni lereng. Orang-orang sudah bangun dan menunggu di kedua sisi jalan, dengan obor, ratusan, dan nyala itu semua condong sedikit ketika mereka lewat. Jelai berdesir. Wren berjalan di depan sambil membawa ember dengan kedua tangan, dan memberi tahu semua orang supaya jangan mendorong, ada katak.

Di pagar, Ysolde menoleh.

Sekali saja. Pondok itu hitam dan kecil, dan cerobongnya masih mendengarkan sesuatu di bawah tanah. Isaura menunggu komentarnya. Pada wajah yang disinari obor dari samping itu ada sesuatu yang telanjang, sebentar sekali. Kemudian Ysolde membetulkan sanggulnya dan mulai berjalan lagi. Suaranya ringan, suara orang mengisi waktu di jalan.

“Tengkorak yang dipakai untuk bersumpah itu,” katanya. “Masih disimpan di balai yang sama?”

“Masih. Kenapa?”

“Dan upacara akhir musim gugur? Masih dibawa ke utara, setiap tahun?”

“Setiap tahun,” kata Isaura.

“Bagus,” kata Ysolde. “Aku suka kalau orang menjaga adat.”`
},
{
  id: "b18", label: "Bab 18", title: "Ratu yang Ditolak Maut",
  scene: "assets/images/scenes/s18.webp", mood: "court", ambient: ["wind"], music: "theme",
  text: `*Hew Carrow, penggembala. Bisa meniru suara semua burung, dan pernah menipu seekor elang.*

“Siapa yang membayarnya?” tanya Isaura.

Mereka sedang menyeberangi jembatan di Penn, dan ia menoleh ke belakang. Tiga hari yang lalu jalan itu cokelat. Sekarang, di kedua sisinya, dari parit sampai ke kaki bukit, ladang yang mereka lewati berwarna hijau, hijau muda yang basah, setipis bulu di kepala bayi.

Ysolde duduk di gerobak dengan payung. Seorang pemuja memberikannya di desa yang kedua, dan ia menerimanya seperti menerima sebuah provinsi. Payung itu berhenti berputar.

“Apa?”

“Ladangnya. Siapa yang membayar?”

Jarang sekali ada pertanyaan yang tiba di wajah Ysolde sebelum ia sempat menyiapkan wajahnya. Yang ini tiba. Hanya sekejap; kemudian payung itu berputar lagi.

“Tidak ada,” katanya. “Tanahnya cuma berhenti haus sejak aku bangun.”

“Berhenti haus.”

“Kamu mau aku membuatnya haus lagi?”

Isaura memandangi garis hijau itu sampai jembatan menutupinya. Kalimat Ysolde berdiri dengan baik di atas kakinya sendiri, kecuali bahwa salah satu kakinya sedikit lebih pendek. Separuhnya benar. Ia berani bersumpah untuk itu. Ia hanya tidak tahu separuh yang mana, dan sebelum sempat menekannya lagi, orang-orang sudah berlutut.

Mereka berlutut di kedua sisi jalan, dari jembatan sampai ke gerbang dusun. Pada hari pertama hanya beberapa keluarga. Pada hari kedua mereka membawa anak-anak yang sakit. Mereka sudah punya nama untuk Isaura; kabar itu berjalan lebih cepat daripada gerobak. Fajar Kelabu nama yang lama, dari tahun-tahun lapar. Sekarang ada yang baru, Ratu yang ditolak maut. Ia berbaring di atas batu, batu itu mengembalikannya, dan di mana ia lewat gandum tumbuh. Seorang perempuan mencium roda.

Dan yang memalukan, yang tidak akan ia tulis di mana pun, adalah betapa enak rasanya. Selama empat tahun orang memandang Isaura dengan kasih sayang yang sudah berpakaian hitam. Sekarang mereka memandangnya seakan ia pagi hari. Ia merasakannya turun dari kulit kepala sampai ke tumit, dan mendapati bahwa ia duduk lebih tegak.

“Berhenti di sini,” katanya kepada kusir.

Ia naik ke atas karung-karung supaya terlihat. Butuh waktu lama sampai semua orang diam.

“Aku tidak ditolak siapa-siapa,” katanya. “Aku lari.”

Mereka menengadah kepadanya dengan mulut sedikit terbuka.

“Aku berbaring di batu itu, dan aku mau. Lalu mereka membawa seorang anak, karena hukumnya ternyata meminta dua. Aku bangun, dan aku mengambil anak itu, dan aku lari. Kalian menungguku di bawah sana. Aku mendengar kalian menangis, dan aku tetap naik.” Suaranya tidak bergetar. Ia sudah berlatih sejak Skerrin. “Aku pulang untuk menghapus hukum itu. Bukan karena aku diberkati. Kalian berhak marah. Kalau ada yang mau marah, silakan sekarang.”

Hening itu begitu dalam sampai terdengar sapi mengunyah.

“Demi seorang anak!” teriak seseorang.

Sorak itu meledak dari belakang ke depan. Topi beterbangan. Mereka menangis dan saling memeluk. Seorang kakek mengangkat cucunya tinggi-tinggi supaya anak itu bisa bercerita kelak bahwa ia sudah melihatnya. Isaura berdiri di atas karung dengan pengakuannya, seperti orang yang mencoba membayar utang di toko yang menolak uangnya.

Ia turun. Ysolde menggeser roknya untuk memberi tempat.

“Sudah lega?” tanyanya.

“Mereka tidak mendengarkan.”

“Mereka mendengar setiap katanya. Mereka cuma memilih yang bisa dimakan.” Ysolde menawarkan separuh payungnya, dan memandang ke depan, ke barisan punggung yang membungkuk itu, dengan mata menyipit yang hampir lembut. “Kebenaran tidak bisa dimakan, Ratu. Kamu harus menyajikannya dengan sesuatu.”

* * *

Cassian menunggu di gerbang Aurelyth tanpa pengawal.

Ia berdiri tepat di tengah jalan masuk, tempat bea dipungut, dan orang-orang mengalir memutarinya tanpa menyentuhnya. Jubahnya robek di bahu kiri. Ada yang melemparinya dengan sesuatu; di dadanya ada noda yang belum kering. Di atas kedua telapak tangannya yang terbuka terbaring sebuah bungkusan kain.

Dalam bayangan Isaura selama tiga bulan ini, pamannya selalu tinggi. Ia lupa bahwa mereka sama tingginya.

“Wren,” kata Adela di belakangnya, sangat datar, “lihat kudanya. Kuda yang itu. Hitung bintiknya.”

Tetapi Wren sudah melihat. Ia duduk di pelana di depan ibunya, dan tangannya yang satu naik, setengah melambai, lalu tidak tahu harus ke mana, dan memegang topinya sendiri. Cassian melihat ke arah itu satu kali. Sesudahnya ia hanya melihat Isaura, dengan leher yang kaku oleh usaha.

Ia berlutut. Lututnya berbunyi di atas batu.

“Sabit,” katanya, dan mengangkat bungkusan itu. “Dan kuncinya. Dan namaku dari Ordo, kalau kamu mau mencoretnya. Aku tidak membela diri, Isa. Aku cuma minta supaya para bruder yang muda tidak ikut dihukum. Mereka mengerjakan yang kusuruh.”

Orang banyak menggeram. Seseorang meneriakkan *gantung*. Isaura mengambil bungkusan itu. Beratnya hampir tidak ada. Dari balik kain ia bisa merasakan lengkungnya, dan bekas luka di sisinya mengencang, mengenali pembuatnya.

“Lihat aku,” katanya.

Cassian mendongak. Ia menua sepuluh tahun. Ada seribu hal yang sudah Isaura susun untuk diucapkan pada saat ini, dan sebagian besar dimulai dengan *kenapa*. Bibir pamannya sudah terbuka lebih dulu. Ia mencondongkan badan, dan suaranya turun sampai hanya untuk mereka berdua, cepat, mendesak.

“Isa, dengar. Sebelum kamu masuk ke kota ini. Orang yang bersamamu, kamu harus—”

Ia berhenti.

Matanya sudah berpindah ke balik bahu Isaura. Isaura menoleh juga. Tidak ada apa-apa di sana. Wren sudah turun dari kuda. Ysolde berdiri di belakang anak itu di bawah payungnya, dengan satu tangan di bahunya, dan sedang membetulkan letak gelang benang merah di pergelangan yang kecil itu. Ia memutar simpulnya ke sebelah dalam. Dua jarinya bermain di benang itu, malas. Ia tersenyum kepada Cassian dengan sopan sekali.

Isaura belum pernah melihat darah meninggalkan wajah seseorang secepat itu.

“Harus apa?” tanyanya.

Mulut Cassian terkatup. Ia memandangi simpul itu. Lalu ia menundukkan kepala, sampai dahinya hampir menyentuh batu.

“Harus istirahat,” katanya. “Kamu kelihatan lelah.”

* * *

“Digantung,” kata Hesper Lorne. “Kalau Yang Mulia berkeberatan dengan tali, saya punya kapak.”

Ruang Dewan Lumbung berbau debu dan orang yang tidak makan siang. Hesper Lorne duduk di ujung meja dengan kedua tangan di atas kepala tongkat. Umurnya lima puluh delapan, dan ia memegang suara dari sebelas kota, dan pada setiap musim gugur ia masih mengirimi Isaura sekeranjang apel dengan catatan yang tidak ramah.

“Dia menaruh dua anggota wangsa Velmere di atas batu,” kata Hesper. “Satu di antaranya sembilan tahun. Kalau dia tukang daging, dia sudah tergantung sejak musim semi.”

“Kalau dia tukang daging, dia tidak akan melakukannya atas nama hukum yang disahkan meja ini,” kata Isaura. “Empat ratus tahun yang lalu, dan tidak pernah dicabut. Tidak ada yang bertanya bunyinya. Aku juga tidak.” Ia menunggu. Tidak ada yang bersuara. “Sebelum panen, aku akan berdiri di sini dan membacakan hukum itu keras-keras, dua barisnya, dan aku akan minta kalian menghapusnya. Aku mau dia hidup waktu itu. Aku mau dia mendengarnya. Dia ditahan di kapel istana. Kuncinya di tanganku.”

“Itu bukan hukuman.”

“Memang bukan. Itu tempat menunggunya.”

Hesper mengetukkan tongkat sekali ke lantai. “Yang Mulia menyimpannya karena dia yang membesarkan Yang Mulia.”

“Iya,” kata Isaura. “Karena itu juga.”

Perempuan tua itu memandanginya lama, dengan mata yang tidak kenal ampun dan tidak bodoh. Ia tidak menarik tuntutannya. Ia hanya menyuruh Piers Amory, juru tulis Dewan, mencatat bahwa ia tidak setuju, dan mengeja namanya sendiri, supaya tidak ada yang keliru.

Oswin menunggunya di ruang kerja. Ia berdiri di sebelah meja dengan tumpukan kertas di pelukan, dan ketika Isaura masuk, tumpukan itu bergeser sedikit. Ia lebih kurus. Seseorang harus mengecilkan mantelnya.

“Yang Mulia terlambat tiga bulan,” katanya.

“Aku tahu.”

“Ada dua ratus empat puluh surat.”

“Aku tahu, Oswin.”

Kanselir itu melepas kacamata, memeriksanya, dan tampaknya menemukan bahwa benda itu perlu dibersihkan dengan sangat teliti. Isaura melihat ke luar jendela sampai Oswin selesai.

Sesudah itu semuanya berjalan seperti biasa, dan Isaura baru sadar betapa ia merindukannya. Atap Rumah Tinta. Gaji penjaga. Harga garam. Kertas yang ditandatanganinya dulu, yang menjadikan Wren penerus dan Oswin wali, dikeluarkan dari laci dan ditaruh di hadapannya tanpa komentar, dan Isaura menaruhnya kembali. Yang terakhir selembar surat berbahasa Tavrin, dengan segel lilin biru.

“Saudagar-saudagar di Vessaly bersedia menunggu,” kata Oswin. “Enam ribu karung, jatuh tempo musim panas ini, ditunda sampai sesudah panen. Mereka sangat sopan. Hamba tidak suka kalau mereka sopan.” Ia meletakkan jarinya pada baris yang ketiga dari bawah. “Mereka minta jaminan.”

“Apa?”

“Graywick.”

Isaura membacanya dua kali. Seluruh pesisir selatan milik Orsolan, sampai ke teluk yang paling kecil. Graywick saja yang bukan. Isinya satu dermaga batu, dua mercusuar, dan sebuah kota yang berbau ikan asap. Itu satu-satunya pelabuhan milik mahkota. Kalau negeri ini rumah, itulah satu-satunya pintu yang kuncinya masih di tangannya sendiri.

“Kalau panennya gagal lagi?”

“Kalau begitu kita akan minta izin orang Tavrin untuk membeli garam.”

Dari jendela terlihat ladang di luar tembok, hijau muda. Tanahnya berhenti haus, kata Ysolde. Isaura mencelupkan pena. Tangannya berhenti di atas kertas sebentar, lalu menandatangani.

“Ada satu hal lagi,” kata Oswin. Ia merapikan surat itu, yang sudah rapi. “Orang-orang di lorong bertanya kepada hamba, dan hamba tidak punya jawabannya. Gadis yang matanya merah itu. Tadi siang hamba berbicara dengannya selama seperempat jam. Hamba yakin ia menyebutkan namanya. Sekarang hamba bahkan tidak ingat warna rambutnya. Siapa dia?”

“Orang yang menyelamatkanku,” kata Isaura.

“Dari apa?”

Itu pertanyaan yang wajar sekali. Isaura memikirkannya, dan memikirkan enam gundukan di lereng, dan lima belas di belakang kandang.

“Aku akan membuka Rumah Tinta lagi,” katanya. “Suruh juru arsip itu menghadap. Holt. Aku punya pekerjaan untuknya.”

Oswin menunggu sebentar lagi, dengan pena di udara. Kemudian ia mencatat perintah itu. Isaura melihatnya menyisakan ruang di bawahnya, selebar satu baris.

Maren Holt datang dengan dua pena patah di rambut dan wajah yang tidak tidur. Ia mendengarkan tugasnya sambil berdiri. Cari pewaris yang mati bersama penguasa yang dipanen pada tahun 318. Nama, umur, apa saja. Orang itu ada, dan tidak ada yang pernah menuliskannya.

“Sebuah halaman yang hilang,” kata Maren.

“Kira-kira begitu.”

Untuk sesaat juru arsip itu tampak hendak mengatakan sesuatu yang lain sama sekali. Matanya pergi ke pintu, yang tidak tertutup rapat. “Saya cari, Yang Mulia,” katanya. “Kebetulan saya sedang mencari halaman yang hilang.”

* * *

Kalau Joss masih hidup, ia pulang ke ibunya. Isaura mengetahuinya sebagaimana ia tahu letak tangannya sendiri.

Isaura pergi sendirian, menjelang petang, dengan kerudung pinjaman dari dapur. Gang Ragi lebih sempit daripada yang ia ingat. Papan roti berbentuk angsa itu masih di sana. Di seberangnya, di depan bengkel tukang tambal panci, seorang laki-laki duduk di bangku pendek memompa ubub, dengan satu kaki terjulur dan mata pada toko itu. Janggutnya dicukur tidak rata. Setiap beberapa pompaan ia berhenti dan mendengarkan, dan kalau dari dalam toko terdengar suara Nell memarahi orang, sudut mulutnya naik.

Isaura berdiri di depannya. Untuk sesaat suaranya tidak mau keluar.

“Joss Arden,” katanya.

“Nama yang bagus,” jawab laki-laki itu, tanpa menoleh, dengan nada orang yang sudah mengucapkannya seratus kali sebagai lelucon yang hanya ia sendiri yang mengerti.

Lalu tangannya berhenti pada pompa itu.

Ia tidak langsung mendongak. Isaura melihatnya tidak berani. Api di dalam bengkel menurun, dan si tukang tambal berseru minta angin, dan Joss tetap duduk dengan kepala tertunduk, memandangi ujung sepatu Skarne yang berhenti di hadapannya.

“Coba sekali lagi,” katanya. Suaranya hampir tidak ada.

“Joss Arden. Kamu memukul orang dengan baskom. Kudamu bernama Buttercup. Umur sembilan tahun kamu menggambar papan itu, dan itu angsa, meskipun semua orang bilang sandal.” Ia sudah menangis. “Kamu bawakan aku segelas air.”

Joss berdiri terlalu cepat untuk kakinya, jatuh ke depan, dan Isaura menangkapnya.

Mereka tidak bisa berdiri di gang. Isaura menariknya ke lorong belakang, di antara tong-tong abu, dan di sana Joss memegangi kepala Isaura dengan kedua tangan dan memandangi wajahnya, lalu memeluknya lagi, begitu kencang sampai tulang rusuk Isaura berderak. Joss tertawa. Ia tidak bisa berhenti. Tiga minggu, katanya. Tiga minggu ia memperkenalkan diri kepada ibunya setiap pagi. Rekor terbaiknya empat detik.

“Yang Mulia,” katanya akhirnya, dan menyeka hidung dengan lengan baju. “Soal jatah kuda itu.”

“Kudanya boleh kamu simpan.”

“Aku sudah tidak punya kudanya. Sekarang keledai.”

Ia menceritakannya sambil duduk di atas tong. Ia menceritakannya dengan lucu, sebab itu satu-satunya cara yang ia punya, dan lelucon-lelucon itu makin lama makin jarang. Seorang gadis di pinggir jalan, sore hari, dengan keranjang. Gadis itu menanyakan namanya. Yang lengkap. Malamnya ada api di dalam hutan, dan sepotong tulang, dan huruf J dengan ekor yang terlalu panjang.

“Barangkali aku demam,” kata Joss. “Aku sudah memikirkannya. Orang demam melihat macam-macam. Tapi paginya tidak ada yang kenal aku.”

“Kapan itu?” tanya Isaura.

“Akhir musim semi. Awal musim panas. Bulannya mati.”

“Joss. Sebelum atau sesudah lima belas orang mati di pondokku?”

“Sesudah.” Ia mengernyit. “Sudah lama sesudah. Karena berita itulah aku tahu jalannya.”

*Malam itu mahal*, kata Ysolde, di seberang meja, dengan mata yang tidak berkedip. *Lima belas orang. Tiga Janjimu baru diucapkan sepuluh hari sesudahnya.*

Isaura duduk diam. Tong di bawahnya berbau arang basah. Ia melihat kedua cerita itu berdampingan, dan jarak di antaranya selebar dua minggu, dan tidak ada satu cara pun untuk mendekatkannya tanpa membuat salah satunya berbohong. Ia tahu yang mana. Ia menemukan pengetahuan itu sudah duduk di sana dengan tangan terlipat, menunggu ditanyai, dan ia tidak menanyainya.

*Sebelum panen*, pikirnya. *Hukum itu dulu. Satu hal dulu.*

“Aku pernah sampai ke pagar kalian,” kata Joss. Ia memandangi tangannya. “Kamu sedang bertengkar soal seprai. Aku tidak memanggil. Kukira kamu akan jalan ke pagar dan bertanya dengan sopan siapa namaku.” Ia mengangkat bahu. “Sudah kucoba semua yang lain. Yang itu aku tidak kuat.”

Isaura mengambil tangannya. Ia menggenggamnya sampai si tukang tambal berseru untuk kedua kalinya.

“Tidak ada yang mengenalmu,” katanya. “Kamu bisa berdiri di mana saja, di gudang, di pasar, di lorong istana, dan sepuluh menit kemudian tidak ada yang ingat kamu pernah di sana.”

“Terima kasih. Kamu selalu pandai menghibur.”

“Aku memerlukan orang seperti itu.” Ia mendengar suaranya sendiri merendah, padahal di gang itu tidak ada siapa-siapa. “Dengarkan apa yang dibicarakan orang kalau aku tidak ada. Hitung gerobak yang masuk ke Lumbung Agung, dan yang keluar. Laporkan kepadaku di sini, bukan di istana. Dan Joss, kalau kamu melihat gadis itu di jalan—”

“Aku menyeberang,” kata Joss.

“Jangan sampai dia tahu aku sudah menemukanmu.”

Kata-kata itu tergantung di antara tong-tong. Sebelah alis Joss naik, yang selalu lebih tinggi. Ia tidak bertanya, dan Isaura mencintainya karena itu, dan mereka berdua tahu apa yang baru saja dikatakan Isaura.

* * *

Lampu-lampu di istana sudah menyala ketika Isaura pulang. Ia menemukan Ysolde di lorong lantai dua.

Tidak ada yang mengantarnya. Para pelayan berdiri merapat di dinding. Ysolde lewat di antara mereka dengan gaun hitamnya, tidak cepat dan tidak lambat, dan pada tikungan yang selalu membingungkan para duta besar ia berbelok ke kiri tanpa menoleh ke kanan. Ia melangkahi satu ubin di dekat tangga. Ubin itu goyang; pelayan baru biasanya perlu seminggu untuk belajar. Setiap nyala di dinding merunduk kepadanya, satu demi satu, seperti para abdi.

*Tentu saja*, pikir Isaura. *Ia pernah tinggal di sini. Seabad yang lalu, ini rumahnya.* Pikiran itu membuat hatinya sakit untuk Ysolde, dan ia hampir bersyukur karenanya; sepanjang petang ini ia tidak yakin masih bisa.

Di ujung lorong, di depan sayap timur, Ysolde berhenti.

Pintunya lebar, berdaun dua. Palangnya sudah menyatu dengan karat. Isaura belum pernah melihatnya terbuka. Ysolde mengangkat tangan, dan jarinya berhenti sejengkal dari kayu itu, dan tinggal di sana.

“Itu ditutup sejak aku kecil,” kata Isaura di sebelahnya. “Atapnya rusak, kata orang.”

“Atapnya,” ulang Ysolde.

Ia menurunkan tangannya. Sesaat kemudian ia sudah membetulkan lengan bajunya, dan suaranya jernih, dan bosan.

“Kamu punya tamu di kapel, kudengar,” katanya. “Kamu tidur saja. Kamu berbau arang, entah dari mana.” Ia sudah berjalan. “Aku mau melihat bagaimana orang berdoa.”`
},
{
  id: "b19", label: "Bab 19", title: "Tamu di Kapel",
  scene: "assets/images/scenes/s19.webp", mood: "chapel", ambient: ["night"], music: "theme",
  text: `*Dan Marlowe, dari dusun Penn. Meminjam sekop adiknya selama enam tahun, dan selalu berkata besok dikembalikan.*

“Bagaimana punggungmu?”

Cassian sedang berlutut di depan altar dan tidak sedang berdoa. Ia tidak mendengar pintu dibuka. Pintu itu terkunci. Kuncinya ada pada Isaura, dan ia sendiri yang mendengar anak kunci itu diputar dari luar menjelang senja. Tetapi nyala lilin di altar merebahkan diri ke belakang, melewatinya, ke arah bangku-bangku. Ia memejamkan mata.

“Dingin begini biasanya kumat,” kata suara itu. “Kamu harus tidur di papan. Kamu tidak pernah mau dengar.”

“Masih,” kata Cassian. “Kalau hujan.”

Mulutnya yang menjawab. Orang bisa hidup dua puluh tahun dengan rasa takut, dan mengasahnya setiap malam, dan ternyata di bawahnya kebiasaan masih utuh, seperti lantai di bawah permadani. Ada yang bertanya tentang punggungnya, dengan nada itu, maka ia menjawab.

Ia bangkit dengan berpegangan pada altar, dan berbalik.

Gadis itu duduk di bangku yang ketiga dari depan, di ujung, dekat dinding. Dulu ia selalu di situ, sebab dari situ orang bisa menyelinap keluar sebelum doanya selesai. Kakinya disilangkan. Gaun hitam itu gaun orang lain, dan dikenakan seolah orang lain itu yang meminjam darinya.

Dan wajahnya persis sama. Untuk itu tidak ada yang bisa mempersiapkannya. Cassian sudah menjadi orang tua, dan gadis ini duduk di sana dengan pipi berumur sembilan belas tahun, dengan lekuk kecil di dagu karena jatuh dari tembok kebun. Ia sendiri yang dulu menekan luka itu dengan saputangan.

Cassian melihat ke lekuk dagu itu, ke tangan, ke lilin. Ia tidak melihat ke matanya.

“Kamu punya kuda,” kata Ysolde. “Yang putih, yang satu telinganya jatuh. Siapa namanya?”

“Bruder.”

“Bruder.” Gadis itu tertawa sedikit. “Karena dia tidur sambil berdiri. Dia masih hidup?”

“Dia mati sebelas tahun lalu.”

“Sayang. Aku benci sekali kuda itu.”

“Kamu takut padanya,” kata Cassian.

Hening. Ia tidak bermaksud mengatakannya. Untuk sesaat ada halaman kandang di antara mereka, penuh matahari, dan seorang anak berumur enam tahun yang berdiri kaku dengan segenggam wortel pada jarak sepuluh langkah, dan yang berkata dengan sangat berwibawa bahwa kuda itu boleh datang mengambilnya sendiri. Cassian menggendong anak itu mendekat, selangkah demi selangkah. Butuh sepanjang sore. Jari-jari yang kecil mencengkeram kerahnya. Mata anak itu, ketika akhirnya bibir kuda itu menyentuh telapaknya, membelalak, dan sama sekali tidak merah.

“Lihat aku,” kata Ysolde.

Cassian melihat.

Merahnya tenang. Nyala lilin tidak dipantulkan di dalamnya seperti pada mata orang; nyala itu tinggal di sana. Di dinding, di bawah jendela yang gelap, bayangannya duduk dengan kaki tidak bersilang.

“Itu baru benar,” kata Ysolde. “Aku tidak suka diajak bicara lewat dagu.”

“Kamu mau membunuhku.”

“Kalau aku mau, kita tidak akan membahas kuda.” Ia merapikan roknya. “Kamu mundur dari hutan. Kamu menyuruh anjing-anjingmu pulang, sesudah malam di Fernhallow. Biaramu ribut, dan Ansgar menempelkan kertas di pintu orang, tetapi kamu sendiri berhenti. Aku memperhatikan hal-hal semacam itu. Kenapa?”

Karena lima belas orang berangkat ke satu pondok dan yang pulang seorang anak enam belas tahun yang tidak bisa menyelesaikan kalimatnya. Karena Cassian duduk di seberang anak itu di ruang makan Sicklemere, dan bertanya apa yang didengarnya, dan anak itu menyenandungkannya. Empat-lima nada. Cassian sudah tahu lagu itu bahkan sebelum nada yang kedua.

“Aku tidak mau menambah hitunganmu,” katanya.

“Manis sekali. Aku yang menghitung, kamu yang tidak mau menambah.” Ysolde menepuk bangku di sebelahnya. “Sini. Duduk. Bahumu robek.”

* * *

Ysolde membawa jarum. Benda itu keluar dari balik kerahnya, tertancap di lipatan seperti yang selalu dilakukan para perempuan yang banyak menjahit. Benangnya dari saku. Merah.

“Lepaskan saja jubahnya,” kata Cassian.

“Untuk apa? Kamu akan masuk angin. Diam. Jangan gerak-gerak.”

Kalimat itu bukan miliknya. Pemilik kalimat itu sudah dua puluh tahun tidak ada, dan pernah mengucapkannya di sebuah gua, dengan sisir di tangan. Cassian mencengkeram lututnya.

Jarum itu masuk lewat tepi kain. Ysolde membasahi benangnya dengan ujung lidah, mendengarkan, lalu menarik. Kepalanya begitu dekat sampai Cassian bisa mencium rambutnya. Sabun istana. Dan di bawah sabun itu, tidak bisa dikuburkan, cengkih. Di balik kain yang sama, sejengkal di bawah jari-jari itu, terlipat empat, ada sebuah surat yang tidak pernah ia sampaikan. Setiap kali jarum itu turun Cassian mendengar kertasnya. Ia batuk supaya bunyi itu tidak terdengar.

“Tikus punya gelang bagus,” kata Ysolde. “Kamu melihatnya di gerbang. Wajahmu lucu sekali.”

“Dia anak sembilan tahun.”

“Dia anak sembilan tahun yang sangat berguna. Begini. Perhatikan, aku tidak akan mengulang.” Tusuk, tarik. Suaranya suara orang membacakan resep. “Kamu boleh bicara. Aku tidak melarang; orang yang dilarang selalu mencari lubang. Kamu boleh bicara tentang cuaca, tentang dosa, tentang gandum. Kamu boleh bilang kepada Ratu bahwa aku berbahaya, dia sudah tahu, dia melihatku bekerja. Tetapi siapa aku. Siapa aku *sebenarnya*, dan apa yang pernah kulakukan sebelum kalian menutup petinya. Itu milikku. Setiap kata yang kamu ambil dari situ, diucapkan, ditulis, digambar di tanah dengan tongkat, Tikus yang membayarnya.”

“Dengan apa?” Suaranya sendiri terdengar jauh.

“Dengan yang sepadan. Kata dibayar kata. Aku orang yang adil.” Ia memiringkan kepala untuk memeriksa jahitannya. “Dia tidak akan kesakitan. Cuma ada yang berkurang. Mungkin kata untuk *sendok*. Mungkin yang lain. Simpul memilih yang paling sering dipakai, supaya pas timbangannya.”

Di altar lilin itu tetap rebah. Cassian memikirkan suara putrinya, yang tidak pernah berhenti sejak bangun sampai tidur. Ia memikirkan suara itu dengan lubang-lubang di dalamnya.

“Kamu menyukainya,” katanya. “Aku melihatmu di gerbang. Tanganmu di bahunya. Kamu tidak akan—”

“Aku suka sekali padanya,” kata Ysolde. Ia benar-benar tampak heran. “Karena itu dia kupilih. Untuk apa mengikatkan sesuatu yang penting pada orang yang tidak kusukai?”

Tusuk. Tarik.

“Aku sudah bersumpah tidak menyakiti anak-anak. Ratu yang meminta, di pinggir tebing, dramatis sekali. Dan aku menepatinya.” Napasnya hangat di leher Cassian. “Jadi kalau Tikus kehilangan sesuatu, itu bukan aku yang menyakitinya. Kamu. Kamu yang memutuskan membuka mulut. Mudah, kan? Kamu cuma perlu melakukan yang paling kamu kuasai.”

Ysolde tidak menyebutkannya. Tidak perlu. Tiga tahun panen gagal. Empat tahun sebuah surat. Dua puluh tahun semangkuk sup.

“Sampai kapan?” tanya Cassian.

“Sampai dia tahu sendiri. Kalau dia menemukannya dengan matanya sendiri, dari ujung ke ujung, tidak ada lagi yang perlu dijaga, dan kamu boleh bernyanyi di atap.” Ia menunduk dan menggigit putus benang itu. Gigi yang kecil dan rapi, dekat sekali dengan nadi. “Dia tidak akan menemukannya. Dia pandai, tetapi dia sayang padaku. Itu membuat orang rabun.”

Ia mengusap jahitan itu dengan ibu jari, dari bahu sampai ke dada, dan menepuknya. Jahitannya indah, lebih indah daripada yang pernah dikerjakan siapa pun untuk jubah itu. Rapat, sama panjang, merah tua di atas wol yang kelabu, dan kalau dilihat dari dekat setiap tusukan mengait ke tusukan sebelumnya, seperti gelang itu.

“Nah,” kata Ysolde. “Sekarang kamu tidak akan masuk angin.”

Ia berdiri, mengucapkan selamat malam, dan memanggil Cassian dengan sebutan yang dulu. Hanya satu kata. Cassian sudah mengira ia tidak akan pernah mendengarnya lagi dari mulut itu, dan selama satu tarikan napas ia bahagia, sungguh-sungguh bahagia, sebelum mengingat semuanya.

“Di dalam sana,” katanya ke punggung yang menjauh. “Selama itu. Aku tidak pernah berani menanyakannya. Apa kamu—”

Langkah itu berhenti.

“Awas,” kata Ysolde tanpa menoleh. Ringan sekali. “Itu sudah hampir satu kata.”

Pintu itu tertutup, lalu terkunci. Lilin di altar bangkit berdiri. Cassian duduk di bangku yang ketiga, di ujung, sampai lilin itu habis. Lalu dalam gelap ia mengeluarkan surat itu dari balik jubahnya, meraba-raba di belakang altar sampai menemukan batu yang longgar, dan menaruhnya di sana, di tempat yang tidak bisa dicapai jarum.

* * *

Isaura datang pada hari ketujuh, dan membawa sup.

Barangkali ia tidak bermaksud apa-apa dengan itu. Penjaga mengantarkan makanan dua kali sehari, dan hari itu ia bertemu penjaganya di tangga. Tetapi ia berdiri di dalam kapel dengan mangkuk di kedua tangan. Mereka berdua memandangi uapnya, dan tidak ada yang tahu harus menaruhnya di mana.

“Terlalu asin,” kata Isaura. “Sudah kucicipi.”

“Kamu biasanya suka asin.”

Isaura menaruh mangkuk itu di bangku, di antara mereka, dan duduk. Ia lebih kurus dan lebih kuat. Kedua telapaknya kapalan. Di sudut matanya ada garis yang dulu tidak ada, dan ketika ia menarik napas dalam, tangan kirinya tanpa sadar pergi ke sisi tubuhnya. Cassian tahu letaknya sampai ke ujung-ujungnya.

“Aku tidak datang untuk memaafkan,” katanya. “Aku belum tahu apa aku bisa. Aku datang karena ada yang tidak cocok.”

“Isa—”

“Gua itu. Di belakang altar kalian ada tangga tua dengan tali larangan. Ordo menjaganya empat ratus tahun. Di ujungnya ada peti dari biara kalian, dan di dalamnya ada orang. Ada lima belas goresan di dinding, dan nodanya tidak setua yang seharusnya. Ada yang datang ke sana setiap tahun, dan jalannya lewat biara Paman.”

Ia mengucapkan *Paman* karena lupa. Cassian melihatnya menyadari itu dan tidak menariknya kembali. “Kamu tahu dia ada di sana. Kamu tahu siapa dia. Kamu memutih di gerbang waktu melihatnya. Aku mau tahu apa yang Paman tahu.”

Ia bertanya dengan bagus sekali. Dulu Cassian yang mengajarinya untuk mulai dari yang kelihatan, lalu berjalan mundur. Setiap kata yang diperlukan untuk menjawab sudah berbaris di lidah Cassian. Tidak banyak. Sudah tiga hari ia menghitungnya, menyusunnya menjadi yang paling pendek, dan yang paling pendek pun dua kata.

Dua. Untuk seorang anak yang punya ribuan. Mungkin Wren tidak akan merindukannya. Mungkin *sendok*, dan *sumbu*.

*Simpul memilih yang paling sering dipakai.*

“Dia melakukan sesuatu pada Paman,” kata Isaura. Ia memperhatikan wajahnya. “Dia pernah ke sini.”

“Dia menjahitkan jubahku.”

Isaura melihat ke jahitan itu. Cassian melihatnya melihat, dan berdoa untuk pertama kalinya dalam tujuh hari, sungguh-sungguh, supaya gadis ini mengingat gelang Wren, supaya ia meletakkan keduanya bersebelahan dengan caranya yang teliti itu, sehingga tidak perlu ada yang bicara.

“Rapi,” kata Isaura. Suaranya melunak. Oleh jahitan itu; oleh gambaran tangan-tangan itu melakukan sesuatu yang baik di tempat yang tidak dilihatnya. “Dia tidak bilang.”

Jadi itu yang akan dibawa Isaura pulang dari sini. Cassian ingin membenturkan kepalanya ke altar.

“Isa,” katanya. Ia memilih kata-katanya satu demi satu, dan menimbang masing-masing sebelum melepaskannya. Bukan siapa dia. Bukan apa yang dilakukannya. Hanya nasihat, seperti nasihat tentang masuk angin. “Jangan pernah tidur di dekatnya.”

Hening.

Di suatu tempat di luar jendela seekor burung pipit sedang marah. Cassian memasang telinga ke arah taman, dengan seluruh tubuhnya.

“Hanya itu?” tanya Isaura.

“Selebihnya tidak bisa.”

“Aku tidur di dekatnya selama tiga bulan.” Ia berdiri. Ada sesuatu yang tertutup di wajahnya, tidak dengan bantingan, dengan sopan. “Dia menyelimutiku. Setiap malam, dan setiap pagi dia bilang itu supaya dia tidak repot. Aku tidur di dekat Paman dua puluh tahun, dan Paman mengasah pisau di depan pintuku.” Ia menarik napas. “Aku tahu dia membunuh orang. Aku yang menulis namanya. Tapi soal di dekat siapa orang boleh memejamkan mata, aku rasa bukan Paman yang boleh mengajariku.”

Tidak ada jawaban untuk itu. Isaura benar.

Di pintu ia berhenti dan berkata tanpa menoleh, “Makan supnya. Selagi panas.”

Cassian memakannya sampai habis. Rasanya memang terlalu asin.

* * *

Adela datang sore itu juga, dan ia datang untuk memaki.

Ia sudah menyiapkannya; kelihatan dari cara ia masuk, dengan dagu maju dan lengan baju digulung. Ia masih memakai sepatu bot. Ia berjalan sepanjang lorong di antara bangku-bangku dan berhenti dua langkah di depan suaminya, dan yang pertama dikatakannya sebuah kata pesisir yang membuat lilin seperti ikut malu.

“Tiga bulan,” kata Adela. “Tiga bulan aku menyusun ini. Aku menulisnya di kabin *Camar Buta*. Kubacakan kepada Gil Tarrant, dan dia menangis, padahal dia cuma juru mudi, dan tidak kenal kau. Kau duduk di situ, dan kau diam, dan kau dengarkan sampai habis. Kau tunggu sampai aku berlayar ke Saltmere. Kau bilang pada putriku, dia boleh ikut mengantar Kak Isa. Kau biarkan dia mengemas kancing-kancingnya. Kau—”

Dari luar jendela terdengar orang tertawa.

Tawa itu tinggi dan tidak tahu cara berhenti. Lalu suara yang sama, terengah-engah, menerangkan sesuatu yang panjang sekali tentang katak. Tentang hak-hak katak. Tentang kolam, yang sudah diperiksa, dan yang terlalu dalam di sebelah sini dan terlalu banyak bebeknya di sebelah sana. Kata-katanya bertubrukan satu sama lain karena tidak sabar.

Adela berhenti di tengah kalimat.

Cassian tidak bergerak. Ia mendengarkan dengan mata terpejam dan bibir bergerak sedikit. *Katak. Kolam. Bebek. Dalam. Duduk. Untung. Sendok*; ia mendengar *sendok*, dengan jelas, sendok untuk mengukur dalamnya. Ia menghitung semuanya. Tidak ada yang hilang. Sampai sore ini, tidak ada yang hilang.

Ketika ia membuka mata, wajahnya basah, dan Adela sedang memandanginya.

“Apa?” katanya, kasar. “Kau kenapa?”

“Tidak apa-apa. Suaranya bagus.”

Mereka berdiri di sana, laki-laki dan perempuan yang pernah berlari mengejar sebuah topi. Di taman, Wren mulai menyanyikan lagu karangannya untuk bebek. Tidak ada iramanya sama sekali. Adela menggigit bibir bawahnya. Ia menurunkan lengan bajunya, yang satu, lalu yang lain, dan duduk di bangku, berjarak tiga orang dari Cassian. Mereka mendengarkan bersama-sama sampai anak itu dipanggil masuk.

“Sisanya kapan-kapan,” kata Adela, dan pergi.

Malamnya hawa turun. Cassian mengenakan jubahnya kembali.

Ia tahu benang itu bukan hadiah. Ia sudah memeriksanya dengan kuku, di bawah lilin, tusuk demi tusuk. Ia tidak bisa membaca aksara orang-orang yang bekerja dengan abu, tetapi ia pernah memegang catatannya selama bertahun-tahun, dan ia tahu bentuk sebuah ikatan kalau melihatnya. Ada sesuatu yang disambungkan ke tubuhnya lewat bahu ini. Sesuatu akan datang lewat sana pada suatu hari, dan ia tidak tahu apa.

Sebilah pisau kecil ada di laci di bawah altar. Sepuluh menit, dan jubah itu akan robek lagi seperti semula.

Lalu simpul itu akan mencari bahu yang lain, dan ia tahu seberapa kecil bahu itu.

Ia menarik kerahnya rapat-rapat dan berbaring di atas papan, supaya punggungnya tidak kumat.

Pada jam yang sama sebuah kereta hitam meninggalkan istana lewat gerbang barat. Tidak ada panji di pintunya. Dua malam sebelumnya seorang penunggang kuda sudah mendahuluinya, membawa sepucuk surat yang sangat sopan, dan di sebuah puri di hulu Wend seorang bangsawan membacanya di meja sarapan, merasa tersanjung, dan menyuruh juru masaknya menyembelih angsa.`
},
{
  id: "b20", label: "Bab 20", title: "Meja Makan",
  scene: "assets/images/scenes/s20.webp", mood: "dread", ambient: ["fire"], music: "dread",
  text: `*Edric Reyne, kapten kapal. Membawa permen untuk anak-anak di setiap pelabuhan. Yang merah selalu habis lebih dulu.*

“Itu kursiku,” kata Linnet.

“Kursi tidak punya nama.”

“Yang ini punya. Ada bekas gigiku.”

Itu benar. Di sandaran sebelah kiri, setinggi mulut anak umur dua tahun, kayunya bergerigi. Emeric Thale berumur dua belas, sudah dua kali diizinkan ikut berburu, dan berpendapat bahwa orang dengan kedudukan seperti itu tidak perlu berdebat tentang kursi dengan orang yang masih menghitung memakai jari. Ia duduk lebih dalam.

“Kamu duduk di sini karena dekat angsanya,” kata Linnet.

“Aku duduk di sini karena aku yang tertua sesudah Ayah.”

“Kamu tertua karena lahir duluan. Itu bukan usaha.”

“Anak-anak,” kata Renfrey Thale.

Ayah mereka berdiri di depan cermin di atas perapian dan mencoba kerah yang ketiga. Ia laki-laki besar yang bergerak hati-hati di dalam rumahnya sendiri, dan sejak istrinya meninggal pada musim batuk merah, ia menguncir rambut Linnet setiap pagi dengan tangan seukuran sekop. Hasilnya selalu miring. Linnet tidak pernah membiarkan pelayan membetulkannya. Malam ini kedua kuncirnya diikat pita kuning, yang satu dekat telinga, yang satu hampir di belakang kepala.

“Dengar,” kata Ayah. “Tamu kita orang dekat ratu. Mungkin yang paling dekat. Orang bilang ia yang menyembuhkan Yang Mulia. Jadi tidak ada kaki di atas kursi, tidak ada cerita tentang bisul paman kalian, dan kalau ia bertanya, dijawab. Satu kalimat. Dua, kalau kalimat pertamanya buruk.”

“Dia mau apa ke sini?” tanya Emeric.

“Makan malam.”

“Ayah ganti kerah tiga kali.”

Ayah melihatnya lewat cermin. Emeric tahu tentang peti-peti di gudang anggur. Ia tidak seharusnya tahu. Ia pernah turun mencari anak anjing dan menemukan ayahnya dengan seorang pelaut, dan di antara mereka, di atas tong, ada perak yang ditumpuk seperti batu bata. Pelaut itu memakai ikat lengan biru. *Itu urusan jual beli wol*, kata Ayah kemudian. Mereka tidak menjual wol.

“Kadang-kadang,” kata Ayah pelan kepada cermin itu, “orang datang untuk marah, dan kalau diberi makan enak, ia pulang membawa perjanjian.” Ia memilih kerah yang pertama. “Em. Beri adikmu kursinya.”

“Tapi—”

“Kamu dapat sayapnya.”

Emeric mempertimbangkan tawaran itu. Ia berdiri, membungkuk, dan mempersilakan. Linnet memanjat naik dengan wajah kemenangan, mencari bekas giginya dengan ibu jari, dan menemukannya. Lalu, karena ia sudah menang dan bisa bermurah hati, ia menggeser duduknya sampai ke pinggir.

“Muat berdua,” katanya. “Kalau kamu tidak bau.”

Di jalan masuk, roda berderak di atas kerikil.

* * *

Emeric sudah membayangkan seseorang yang sudah tua. Yang turun dari kereta itu seorang gadis, tidak jauh lebih tua daripada sepupunya di Marl, bergaun hitam. Enam orang berjalan di belakangnya, berpakaian petani, dan semuanya tersenyum. Mereka tidak ikut masuk. Mereka berdiri di pintu-pintu.

Matanya merah.

Ayah melihatnya juga. Emeric menangkap saat itu, tarikan kecil di sudut mulut ayahnya, lalu ayahnya membungkuk seperti kepada siapa pun. Itu yang diajarkannya selalu, bahwa orang tidak memilih matanya. Linnet, yang belum selesai diajari, menatap terang-terangan.

“Apa itu sakit?” tanyanya.

“*Linnet*.”

“Tidak,” kata gadis itu. Ia menunduk supaya anak itu bisa melihat lebih baik. “Orang lain yang sakit.”

Linnet tertawa. Gadis itu tampak senang.

Gadis itu tamu yang baik. Emeric ingin orang memercayainya kalau suatu hari ia bisa menceritakannya, dan ia tahu orang tidak akan percaya. Gadis itu mengetuk lantai dua kali dengan ujung sepatunya sebelum masuk, dan ketika Ayah bertanya, ia berkata bahwa itu kebiasaan yang ia pelajari di pegunungan. Ia duduk di kursi yang ditunjukkan kepadanya, lalu memandang ke pintu, dan meminta, dengan sangat manis, apakah ia boleh bertukar; ia tidak suka membelakangi pintu. Yang menghadap pintu itu kursi Ayah, di kepala meja. Ayah tertawa, dan bertukar.

“Ratu mengira saya sedang memeriksa ladang,” kata gadis itu, membuka serbet. “Saya memang memeriksanya. Ladang Tuan bagus. Hijaunya rata.”

“Kami beruntung.”

“Siapa yang memasak ini?”

Itu sup daun bawang dengan krim, dan krim itu yang terakhir. Gadis itu memuji supnya. Ia menanyakan apa yang dimasukkan lebih dulu, daun bawangnya atau menteganya, dan mendengarkan jawabannya dengan sungguh-sungguh. Ia bertanya kepada Emeric tentang pelajarannya, dan ketika Emeric berkata sejarah, ia bertanya raja yang mana yang disukainya, dan ketika Emeric berkata Raja Orrin, ia berkata semua orang menyukai Raja Orrin; raja yang baik selalu yang tidak perlu ditemui. Ia bertanya kepada Linnet umurnya berapa.

“Delapan. Hampir sembilan. Bulan depan.”

“Hampir sembilan,” kata gadis itu. Sendoknya berhenti sebentar di atas mangkuk. “Itu umur yang menarik.” Matanya naik ke kedua kuncir itu. “Siapa yang menguncir rambutmu?”

“Ayah.”

“Miring.”

“Memang,” kata Linnet dengan bangga. “Dia latihan setiap hari.”

Gadis itu memandang Ayah, dan tangan Ayah yang sebesar sekop di sebelah piringnya. Untuk pertama kali malam itu ia tampak tidak tahu apa yang harus dikatakan.

Lilin-lilin di meja miring semua ke arahnya. Emeric mengira ada jendela yang terbuka. Ia menoleh ke jendela, dan jendela itu tertutup.

Angsa itu datang. Ayah memotongnya, memberi Emeric sayapnya, dan bercerita tentang jalan di barat, tentang jembatan yang perlu diperbaiki, tentang betapa keluarga Thale selalu setia kepada mahkota sejak zaman kakeknya. Gadis itu makan dengan rapi. Ia mengangguk di tempat-tempat yang benar. Lalu ia menyeka jarinya satu per satu, mengeluarkan sesuatu dari lengan bajunya, dan menaruhnya di antara garam dan piring roti.

Surat-surat. Lima atau enam helai, diikat benang. Yang paling atas terbalik terhadap Emeric, tetapi ia mengenali huruf T ayahnya, yang topinya selalu terlalu panjang.

“Tulisan Tuan bagus,” kata gadis itu. “Tegas. Yang ini, misalnya: *empat ratus perak untuk Nyonya A., dan sesudah takhta berganti, jalan barat dibebaskan dari bea selama dua puluh tahun.* Saya suka orang yang tahu harga dirinya. Biasanya mereka minta terlalu sedikit.”

Tidak ada yang mengunyah.

Wajah Ayah menjadi tua di depan mata Emeric, sekaligus, seperti roti yang didiamkan semalam. Ayah tidak menyangkal. Emeric ingat itu juga, dengan semacam kebanggaan yang tidak bisa ia taruh di mana-mana.

“Anak-anak tidak tahu apa-apa,” kata Ayah.

“Tentu tidak,” kata gadis itu. “Boleh saya minta garamnya?”

* * *

Ayah memohon dengan baik. Suaranya tetap rendah supaya mereka tidak takut.

Ia akan menulis kepada ratu malam ini juga. Ia akan menyerahkan peraknya, semuanya, ada di bawah, di gudang. Ia akan menyerahkan puri ini. Ia akan ikut sekarang, dengan tangan terikat, dan mengaku di depan Dewan.

Gadis itu mendengarkan dengan dagu di atas tangan. Emeric pernah melihat ayahnya menawar kuda, dan ia mendengar ayahnya melakukannya sekarang. Ada harga, orang mundur selangkah, menambah, lalu mundur lagi. Tetapi orang yang di seberang harus menginginkan sesuatu. Itu syaratnya. Emeric mencari-cari di wajah tamu mereka sesuatu yang diinginkannya, dan tidak menemukan apa-apa selain perhatian.

“Tuan salah paham,” kata gadis itu. “Saya tidak datang untuk perak. Perak itu urusan Ratu, dan Ratu akan memaafkan Tuan; ia memaafkan semua orang, melelahkan sekali. Saya datang karena saya penasaran.” Ia meletakkan garpu dan pisaunya berdampingan. “Tuan punya dua anak.”

Dari dapur tidak terdengar apa-apa. Biasanya ada suara. Biasanya juru masak bertengkar dengan anak tukang api tentang panci.

“Satu orang boleh tetap di sini,” katanya. Suaranya hangat dan jelas; ia bisa saja sedang menawarkan kue. “Yang lain ikut Tuan. Saya sudah berjanji kepada seseorang tidak akan menyakiti anak-anak, dan saya menepati janji. Jadi saya tidak akan memilih. Tuan yang memilih.”

Linnet memandang ke Emeric. *Ikut ke mana?* tanya matanya.

“Tidak,” kata Ayah.

“Tidak, maksudnya dua-duanya?”

“Tidak. Bukan. Tolong. Nona, tolong, ambil saya. Saya yang menulisnya. Mereka tidak—”

“Tuan sudah termasuk. Kita sedang membicarakan yang di sebelah sana.” Ia melirik ke jendela, ke langit yang tinggal segaris. “Saya beri waktu sampai lilin itu sampai ke garisnya. Biasanya orang tidak perlu selama itu. Orang selalu sudah tahu. Mereka cuma tidak suka mendengar suaranya sendiri.”

Lilin yang di tengah mempunyai garis-garis merah, untuk mengukur jam. Lelehnya tinggal selebar kuku dari garis itu. Emeric melihatnya. Mereka semua melihatnya.

Ayah menangis. Emeric belum pernah melihatnya, juga ketika Ibu meninggal. Wajahnya menghadap ke piring, kedua tangan besar itu terbuka di atas taplak, dan mulutnya bergerak-gerak. Ia menawarkan puri. Ia menawarkan namanya. Ia menawarkan nama orang lain; empat nama, bangsawan-bangsawan di barat, teman-teman yang pernah duduk di meja ini. Gadis itu mengangguk pada masing-masing, seolah menyimpannya, dan melihat ke lilin.

Kaki Emeric dingin sekali. Ia menyadari bahwa tangan Linnet ada di dalam tangannya; mereka masih duduk berdua di satu kursi. Tangan itu lengket oleh saus. Di kepalanya sebuah suara kecil sedang bicara dengan sangat cepat, dan apa yang dikatakan suara itu tidak akan pernah ia ceritakan kepada siapa pun. *Aku yang tertua. Aku yang tertua. Aku yang tertua.*

“Hampir,” kata gadis itu dengan lembut.

Lelehan itu menyentuh garis.

“Emeric,” kata Ayah.

Ia mengatakannya kepada piring. Pelan sekali, dan jelas, tanpa jeda sedikit pun, dan justru itu; nama itu sudah siap. Sudah ada di mulutnya sejak lama. Barangkali sejak awal.

Dan Emeric merasa lega.

Itu hanya sesaat. Panjangnya tidak sampai satu tarikan napas. Kelegaan itu menyiram dadanya, hangat, penuh, nikmat, dan tidak bisa ditarik kembali. Sesudah itu ia akan berumur tiga belas, tiga puluh, enam puluh, dan masih akan mengingat persis bagaimana rasanya.

Tangan yang lengket itu bergerak di dalam tangannya.

Emeric menoleh. Linnet sedang memandang ayah mereka. Ia tidak menangis. Ia mengernyit sedikit, dengan mulut agak terbuka, wajah yang dipakainya kalau jawaban sebuah hitungan tidak masuk akal.

“Ayah?” katanya. “Aku di sini.”

Ayah mengeluarkan sebuah bunyi.

Gadis itu tidak lagi bersandar. Ada sesuatu yang aneh pada wajahnya. Senyumnya masih di sana, tetapi tidak ada yang memakainya. Ia melihat ke Linnet, hanya ke Linnet, begitu lekat, seakan tidak ada meja dan tidak ada lilin dan ia sedang mendengarkan sesuatu dari balik dinding yang tebal, dari waktu yang jauh.

“Nah,” katanya. Suaranya hampir tidak terdengar. “Begitu bunyinya.”

Kemudian ia berdiri, dan mendorong kursinya kembali ke bawah meja, seperti tamu yang tahu aturan. “Emeric,” katanya. “Tutup matamu. Kalau kamu membukanya, itu salahmu sendiri.”

Emeric menutup matanya.

Yang ia punya dari sesudah itu hanya ini.

Kaki kursi, bergeser di lantai. Tangan di dalam tangannya, dan jari-jari lain, dingin, yang membukanya satu demi satu, tanpa tergesa. “Ayo, Hampir Sembilan,” kata sebuah suara. “Bawa pitanya.” Langkah kecil di atas batu, lima, enam. Suara Linnet bertanya apakah ia boleh membawa rotinya juga. Boleh.

Suara ayahnya, menyebut nama adiknya, sekali, sekali lagi, terus-menerus, terlambat.

Lalu lagu. Ia mengira para pemuja di pintu yang menyanyikannya, sampai ia mendengar bahwa itu suara anak-anak, banyak, dan salah satunya selalu tertinggal setengah ketukan. Bau madu. Panas lilin di pipinya pergi, semua nyala itu menjauh sekaligus. Ia tahu ke arah mana, dan ia menekan matanya dengan kedua kepalan sampai yang ada hanya bunga-bunga merah.

Sebuah gelas terguling. Ia mendengarnya berputar di atas meja, lama, dengan bunyi yang makin cepat dan makin kecil. Anggur menetes ke lantai dari tepi taplak. Sesuatu yang berat bersandar ke meja, dan garpu-garpu melompat, dan diam.

Lagu itu selesai di tengah baris.

Kemudian ada bunyi kecil di dekat piringnya. *Tek.* Seperti kancing.

* * *

“Boleh dibuka,” kata gadis itu.

Kursi Ayah kosong. Separuh kursi yang diduduki Emeric kosong. Taplak itu sudah ditarik lurus. Angsa masih di tengah, dengan pisau di sebelahnya. Sayap yang dijanjikan Ayah masih utuh di piring Emeric, lemaknya sudah memutih. Sup di mangkuk Linnet belum dihabiskan, dan sendoknya masih berdiri di dalamnya, sebab Linnet selalu lupa bahwa sendok tidak boleh ditinggal di dalam mangkuk. Di sebelah piring Emeric ada sebuah pita kuning, digulung rapi.

Di balik pintu dapur, orang-orang yang tersenyum itu sedang mengangkat sesuatu dan berjalan dengan langkah yang sama. Pintu ke kebun terbuka. Udara malam masuk, berbau rumput.

Emeric tidak bisa bernapas dengan benar. Napasnya masuk dan tidak tahu ke mana harus pergi.

Gadis itu berjongkok di depannya. Rambutnya sedikit lepas dari sanggul, dan di keningnya ada keringat halus. Ia menatap Emeric dengan mata merah itu, dengan saksama. Emeric mengerti bahwa ia sendiri akan mati. Ia berharap tidak, dan itu pun tidak akan pernah ia maafkan pada dirinya.

Tangan itu terulur dan membetulkan kerah Emeric.

Gadis itu melakukannya dengan baik, melipat ujungnya ke bawah, meratakan jahitannya, menyingkirkan serpihan roti dari bahunya. Begitulah seorang ibu di depan pintu, sebelum anaknya berangkat ke pesta.

“Kamu yang dipilih,” katanya. “Ingat siapa yang tidak.”

Tidak ada kebencian di dalam suaranya. Hampir ada yang lain. Ibu jarinya masih di kerah itu, tetapi matanya tidak lagi melihat Emeric. Matanya melihat ke gelap di balik pintu kebun. Di sana barangkali ada anak perempuan lain, sebuah dinding, dan seseorang di sisi yang terang yang menyebutkan sebuah nama, dan bukan nama anak itu.

“Dia bilang apa tadi?” tanyanya, separuh kepada dirinya sendiri. “*Aku di sini.*”

Lalu ia bangkit, mengibaskan roknya, dan mengambil surat-surat itu dari samping garam.

“Bukan aku yang memilih,” katanya kepada ruangan yang kosong, dengan nada orang yang memeriksa sebuah hitungan dan mendapati bahwa jumlahnya cocok.

Mereka membereskan rumah itu dalam waktu satu jam. Mereka mengosongkan lemari pakaian Ayah dan lemari pakaian Linnet, lalu memasukkan semuanya ke dalam kereta keluarga, dengan kuda-kudanya. Seorang laki-laki yang tersenyum naik ke tempat kusir dan membawanya pergi ke arah pesisir, dengan lampu menyala, supaya ada yang melihat.

Mereka mengelap meja dan menyikat lantai dengan air cuka. Salah seorang dari mereka, seorang perempuan dengan lengan kemerahan dan wajah bibi yang baik, mencuci mangkuk-mangkuk di baskom sambil bersenandung, dan ketika sampai pada mangkuk Linnet yang masih separuh penuh, ia berhenti dan mencicipinya.

“Sayang,” katanya kepada Emeric. “Sup seenak ini tidak dihabiskan. Tiga tahun yang lalu anakku mati karena tidak ada yang begini.” Matanya basah, dan ia sungguh-sungguh. Ia mengeringkan mangkuk itu dan menaruhnya kembali di rak, di tempat yang benar.

Kursi yang ada bekas giginya mereka balikkan ke dinding. Emeric duduk di anak tangga dengan mantel di pangkuan, sebab seseorang menaruh mantel di pangkuannya. Ia membuka mulut untuk berteriak. Ia mencobanya beberapa kali. Ada tempat di dalam dirinya, tempat suara itu biasanya dimulai, dan ketika ia sampai ke sana, yang ada hanya sebuah nama, namanya sendiri, diucapkan ke piring.

Perjalanan ke Aurelyth makan waktu dua hari. Ia tidak ingat satu pun, selain bahwa seseorang terus menawarinya roti, dan bahwa roti itu lembut dan putih, dan bahwa semua orang di sepanjang jalan melambai.

Yang ia ingat berikutnya sebuah ruangan dengan jendela yang menghadap ke barat, ratu di belakang meja, dan lima atau enam surat yang diikat benang. Seorang petani yang berwajah jujur sedang bercerita dengan topi di tangan. Purinya kosong, Yang Mulia. Keretanya tidak ada. Orang di jalan pesisir melihatnya lewat tengah malam, seperti dikejar. Mereka menemukan anak ini di tangga. Ditinggalkan begitu saja.

“Ditinggalkan,” ulang ratu itu.

Ia lebih muda daripada di uang. Ia membaca surat yang paling atas, dan wajahnya menjadi lelah, tetapi tidak terkejut. Seorang laki-laki tua berkacamata membaca dari balik bahunya dan menghela napas. Empat ratus perak. Nyonya A. Semuanya ada di sana, dengan huruf T yang topinya terlalu panjang. Ayah sendiri yang menulis cerita itu untuk mereka.

Di dekat jendela, gadis bergaun hitam itu berdiri dengan punggung ke cahaya. Ia sedang memandang ke taman.

“Ladangnya bagus,” katanya. “Desanya tenang sekali.”

*Bilang*, kata Emeric kepada mulutnya. *Bilang, bilang, bilang.*

Ratu itu bangkit dan berjalan mengitari meja. Ia tidak menyuruhnya bicara. Ia hanya melihat bahwa anak itu menggigil, di tengah musim panas. Ia melihat ke sekeliling ruangan, dan karena tidak menemukan apa-apa ia keluar sendiri, seorang ratu, dan kembali dengan selimut wol di lengannya. Ia berlutut. Ia menyelimuti bahu Emeric, dan merapikannya di bawah dagu.

Jari-jarinya menyentuh kerah itu.

Emeric tidak bergerak. Di dalam sakunya, ia menggenggam pita itu sampai kukunya menembus telapak.

“Siapa yang tega meninggalkan anaknya sendiri?” kata ratu itu, dengan suara yang sangat baik.`
},
{
  id: "b21", label: "Bab 21", title: "Hukuman yang Pertama",
  scene: "assets/images/scenes/s21.webp", mood: "ash", ambient: ["wind"], music: "dread",
  text: `*Peck Marlowe, dari dusun Penn. Punya sekop yang bagus, kata semua orang. Ia sendiri sudah enam tahun tidak melihatnya.*

Yang pertama seorang tukang sepatu, menjelang petang, dan orang mengira ia mabuk.

Yang kedua istrinya. Sesudah itu orang-orang di Gang Tali mulai mengetuk pintu tetangga, dan sebagian pintu tidak dibuka. Ketika Isaura sampai di halaman Lumbung Agung dengan rambut masih terurai dan mantel di atas baju tidur, sudah ada sembilan orang di atas tikar. Bibir mereka biru keabu-abuan. Tabib istana berlutut di antara mereka dengan segenggam gandum di telapak, memecah bulirnya dengan kuku, dan mengendusnya.

“Akar kelam,” katanya. “Digiling halus, dicampurkan ke dalam karung. Baunya hampir tidak ada. Mereka semua mengambil jatah hari ini.”

“Dari bilik yang mana?”

“Bilik keempat, Yang Mulia.”

“Tutup semuanya. Kirim penjaga ke setiap rumah yang mengambil jatah hari ini, bawa daftarnya, dan jangan mengetuk. Dobrak.” Isaura sudah menggulung lengan. “Yang sudah makan disuruh minum air garam sampai muntah. Yang belum, ambil gandumnya. Siapa yang memegang daftar?”

Ia bekerja sampai lonceng kedua. Ia memegangi kepala orang yang muntah, dan memegangi kepala orang yang sudah tidak bisa muntah. Mereka tidak mati dengan ribut. Kaki mereka dingin lebih dulu, kemudian tangan, dan mereka bertanya dengan heran kenapa malam cepat sekali gelap. Seorang anak perempuan memintanya menyalakan lampu, padahal lampu itu ada di antara mereka berdua.

Di dekat gerbang ada seorang laki-laki yang tidak mau berbaring. Ia duduk di atas karungnya, dengan karung itu masih terikat, dan berkata kepada siapa saja yang lewat bahwa ia belum makan, ia sungguh belum makan, ia menyimpannya untuk hari ulang tahun anaknya. Istrinya yang makan, dan anaknya, sebab ia menyuruh mereka makan lebih dulu.

Isaura berjongkok di depannya dan tidak menemukan satu kata pun. Akhirnya ia mengambil karung itu dari bawah tangannya, pelan-pelan. Laki-laki itu membiarkannya, dan sesudah itu tangannya tetap di sana, menekan udara.

Sesudah lonceng kedua tidak ada lagi yang datang. Ada tiga puluh satu tikar. Isaura duduk di undakan dan mengeluarkan Buku Nama, dan karena sudah lama sekali tidak ada orang yang mati di kota ini tanpa seorang keluarga di sampingnya, ada banyak yang mau menjawab. *Suka apa?* tanyanya. Tukang sepatu itu suka hujan; orang datang membawa sol yang bocor. Istrinya suka marah kepada hujan karena alasan yang sama. Anak perempuan itu bernama Pim. Ia lima tahun, dan ia suka lampu.

Ysolde datang bersama Isaura dan berdiri di dekat gerbang sepanjang malam.

Isaura baru menyadarinya ketika langit mulai pucat. Bukan berarti Ysolde tidak membantu. Ia menyuruh orang mengambil air, dan air itu datang; ia menunjuk seorang penjaga yang sedang menangis dan berkata, “Nanti,” dan penjaga itu berhenti. Tetapi ia menyuruh dari gerbang. Sejak semula ia berdiri di sana, di batu yang sama. Pintu lumbung terbuka lebar, setinggi pintu balai, dan dari dalamnya keluar bau jerami tua. Ysolde membelakanginya.

“Kamu bisa masuk,” kata Isaura. “Lebih hangat di dalam.”

“Tidak.”

“Kenapa?”

“Bau debu,” kata Ysolde.

Ia mengucapkannya dengan malas. Kedua tangannya ada di dalam lengan baju. Di balok yang tinggi di atas pintu, kayu tua itu berderit karena udara pagi, seperti semua kayu tua, dan Isaura melihat bahu Ysolde naik dan tidak segera turun.

* * *

Mereka menemukan seorang imam di dalam lumbung.

Laporan itu disampaikan oleh Bartram Voss, kepala penjaga penjara, seorang laki-laki berleher tebal dengan suara yang tenang dan sepatu yang selalu bersih. Ia sudah menuliskannya. Isaura berterima kasih untuk itu; ia tidak yakin telinganya masih bisa dipercaya.

“Namanya Anselm Vey,” kata laki-laki itu. “Dari Sicklemere. Ia ada di lorong belakang bilik keempat ketika penjaga menutup pintu. Ia membawa lampu, buku tulis, dan ini.”

Kunci itu besar, dari besi hitam. Hanya ada tiga yang seperti itu. Satu di pinggang kepala lumbung, satu di laci Oswin, satu di kotak di kamar Isaura.

“Ini yang dari kotakku,” kata Isaura.

“Ya, Yang Mulia. Ia berkata kunci itu dikirim kepadanya atas nama Yang Mulia.”

“Aku tidak pernah mengirimnya.”

“Tentu tidak, Yang Mulia.”

“Apa lagi yang ia katakan?”

“Bahwa ia datang untuk mencocokkan catatan. Jatah gandum dengan catatan kematian.” Voss membalik lembarannya. “Kami menanyakan apa maksudnya, dan ia tidak bisa menjelaskan. Kami menanyakan siapa yang menyuruhnya, dan ia mengulang soal kunci itu. Sesudahnya ia menolak bicara lagi.”

“Sama sekali?”

“Sama sekali.” Laki-laki itu melipat laporannya menjadi dua, lalu menjadi empat, dengan rapi. “Hamba menyesal, Yang Mulia. Ia masih muda.”

Oswin berdiri di dekat jendela dengan pakaian kemarin. Ia tidak berkata apa-apa sampai pintu tertutup. Lalu ia menarik kursi dan duduk, tanpa dipersilakan, dan Isaura tahu bahwa ia benar-benar lelah.

“Seorang peracun yang membawa buku tulis,” katanya.

“Untuk menghitung berapa yang mati, mungkin.”

“Mungkin.” Oswin menggosok pangkal hidungnya. “Orang yang meracuni karung biasanya pergi sesudahnya. Ia punya kunci. Ia punya sepanjang sore. Dan ketika pintu itu ditutup, ia sedang duduk di lantai, menulis.”

Isaura sudah memikirkannya juga. Ia memutar kunci besi itu di atas meja. Joss, di antara tong-tong abu, tadi hanya bisa mengangkat bahu dengan wajah yang kelabu. Ia menghitung gerobak, dan semua gerobak itu gerobak yang benar.

*Racunnya masuk kantong orang, bukan masuk gerobak. Aku melihat ke tempat yang salah.* Kotak di kamar Isaura tidak rusak. Seseorang membukanya, menutupnya kembali, dan tahu di mana letaknya.

Seseorang dari istana, kalau begitu. Atau seorang imam yang pernah berteman dengan seseorang di istana. Tiga bulan istana ini ditinggal ratunya, dengan semua kuncinya.

Setiap jalan yang ia coba berujung di biara.

“Berapa banyak yang tahu?” tanyanya.

Oswin menunjuk ke jendela dengan dagunya. Dari luar terdengar kota itu. Mula-mula Isaura mengira itu angin.

Malam itu, sesudah rumah kesembilan belas, Isaura pergi ke penjara.

Ia tidak merencanakannya. Kakinya sudah membawanya pulang dari Gang Tali, dari kamar yang di dalamnya dua anak duduk berdampingan di ranjang orang tuanya dan bertanya siapa yang sekarang akan membuka toko. Di kaki bukit ia berbelok ke kiri. Penjara kota ada di bawah menara jam, tiga putaran tangga ke bawah tanah, dan Voss menyambutnya di putaran yang pertama, dengan lampu di tangan, seakan laki-laki itu memang sudah berdiri di situ.

“Aku mau melihatnya,” kata Isaura.

“Ia tidak mau bicara, Yang Mulia.”

“Dia tidak perlu bicara. Aku yang akan bicara.”

“Tadi hamba menyebut nama Yang Mulia di depannya.” Laki-laki itu menundukkan mata. “Ia meludah. Hamba tidak ingin menuliskannya di laporan.”

Isaura berdiri di tangga itu. Ia bisa memerintahkan pintu dibuka. Satu kalimat, dan ia ratu, dan orang ini akan membungkuk dan mencari kuncinya. Bajunya masih berbau muntahan orang lain. Di bawah, di tikungan yang kedua, sebuah lampu minyak tergantung di dinding, dan nyalanya miring jauh ke satu sisi, ke dalam, ke arah sel-sel, begitu rata dan begitu diam seperti rambut yang disisir. Ada angin dari bawah sana, pikirnya. Tentu dingin sekali di bawah sana.

Ia mencoba membayangkan wajah seseorang yang menggiling akar menjadi tepung, dan membayangkan dirinya bertanya, *kenapa*, dan tidak menemukan satu jawaban pun yang sanggup ia dengar malam ini.

“Beri dia selimut,” katanya. “Dan makan.”

“Sudah, Yang Mulia.”

“Jangan ada yang memukulnya.”

“Tidak ada yang akan memukulnya,” kata Voss, dengan sangat lembut, dan mengangkat lampunya supaya ratu bisa melihat anak tangga ketika naik.

Di atas, di udara terbuka, Isaura berhenti dan menoleh sekali. Ia merasa meninggalkan sesuatu di bawah sana, sarung tangan, atau selendang. Ia memeriksanya. Semuanya masih ia pakai. Ia memakainya dengan lengkap sampai ke kancing yang terakhir.

* * *

Sidang itu diadakan pada hari berikutnya, sebab orang-orang di luar sudah membakar pintu kapel di Jalan Garam, dan sebab tidak ada yang bisa memikirkan cara lain untuk menghentikan mereka.

“Hamba memohon tujuh hari,” kata Oswin. Suaranya kecil di ruangan yang penuh itu. “Untuk mencari akar kelam itu dibeli di mana, dan oleh siapa. Tujuh hari bukan apa-apa, Yang Mulia.”

“Dalam tujuh hari tidak akan ada lagi imam yang bisa diadili,” kata Hesper Lorne. “Mereka sudah menyeret seorang bruder tukang sayur dari gerobaknya pagi ini. Ia tujuh puluh tahun. Ia selamat karena hujan.” Ia mengetukkan tongkatnya, sekali. “Satu orang hari ini, menurut hukum, atau dua ratus besok, menurut mereka. Saya tidak suka hitungannya. Tunjukkan yang lain.”

Tidak ada yang menunjukkan yang lain. Dari jendela terdengar massa itu bernapas.

Ysolde duduk di bangku panjang di bawah jendela, bukan di meja, sebab ia tidak punya kursi di sana dan tidak pernah memintanya. Ia mengupas apel. Sejak pagi ia tidak memberi saran apa pun, dan Isaura, yang sudah menyiapkan tiga cara untuk menolaknya, hampir merindukannya.

“Kalau aku boleh tahu,” kata Ysolde kemudian. “Berapa banyak biarawan di kota ini?”

“Dua ratus tujuh belas,” kata Oswin.

“Banyak juga,” kata Ysolde, dan meneruskan kupasannya.

Pada saat Ysolde masuk tadi, Emeric Thale, yang sedang mengisi tempat tinta di meja juru tulis, menaruh botolnya dan keluar lewat pintu yang satu lagi. Ia tidak lari. Ia hanya tiba-tiba tidak ada, dan sebuah lingkaran tinta tertinggal di meja. Isaura melihatnya. Sudah hampir dua bulan anak itu tidak bersuara. *Ia tidak tahan melihat orang berkumpul*, pikirnya, *kasihan*, dan pikiran itu langsung tertimbun oleh yang lain.

Selembar kertas datang dari kapel, dibawa penjaga yang berlari. Tulisan Cassian miring karena tergesa. *Anselm tidak mungkin meracuni siapa pun. Ia memindahkan laba-laba dari raknya dengan cangkir. Isa, aku mohon. Tanyakan kepadanya apa yang ia baca. Tanyakan berdua saja.*

“Pembelaan seorang tahanan untuk imamnya sendiri,” kata Hesper ketika kertas itu sampai kepadanya. Ia menggesernya ke samping dengan ujung jari. “Kalau saya di kapel itu, saya juga akan menulisnya.”

Isaura seharusnya membantah. Ia mencari bantahan itu, dan yang ia temukan pamannya, yang mengasah pisau di depan pintunya semalaman dan menyapanya dengan sayang pada pagi hari. Ia diam. Kertas itu tetap di tempatnya digeser.

“Bawa dia,” katanya.

Anselm Vey dua puluh enam tahun, dan tampak lebih muda. Rantainya terlalu berat untuk pergelangannya. Ada tinta di jari-jarinya, sampai ke bawah kuku, dan ada bekas pukulan di rahangnya, dan ketika ia mengangkat wajah, Isaura mengenali telinganya lebih dulu. Dapur biara. Sup. Seorang imam muda di pintu halaman, dengan jubah yang dikancing tergesa. *Kalau Yang Mulia berkenan. Sebentar saja. Berdua.*

“Aku kenal kamu,” kata Isaura.

Sesuatu melompat ke wajah imam itu, begitu terang sampai menyakitkan. “Ya, Yang Mulia,” katanya. Suaranya serak. “Malam itu. Di biara.”

“Kamu mau mengatakan sesuatu. Ada tanggal-tanggal. Bapa Cassian memotong bicaramu, dan aku membiarkannya.” Isaura mencondongkan badan. Ruangan itu senyap; pena para juru tulis berhenti. “Apa yang mau kamu katakan waktu itu?”

Anselm membuka mulut.

Ia sudah menarik napas untuk itu. Isaura melihat kata yang pertama terbentuk di bibirnya. Lalu matanya bergeser, melewati bahu Isaura, ke arah jendela, dan apa pun yang ada di wajahnya padam, dari atas ke bawah, seperti lampu dalam rumah yang penghuninya naik ke kamar.

Isaura menoleh. Di luar jendela itu ribuan kepala, dan asap dari Jalan Garam, dan sebuah boneka jerami berjubah imam yang diangkat dengan galah. Di bawah jendela, Ysolde menaruh sepotong apel di lidahnya.

“Tidak ada yang akan menyentuhmu di sini,” kata Isaura. “Mereka tidak bisa masuk. Bicaralah.”

“Tidak ada, Yang Mulia,” kata Anselm Vey.

“Anselm.”

“Saya ada di dalam lumbung. Kuncinya ada pada saya.” Ia mengucapkannya kepada lantai, sangat jelas, seperti mengeja. “Tidak ada yang lain.”

“Kamu yang menaruh racun itu?”

Butuh waktu lama. Bibirnya bergerak-gerak. Rantai itu berbunyi, padahal tangannya diam.

“Ibu saya tinggal di Marl,” katanya. “Dan adik saya. Mereka tidak tahu apa-apa. Saya mohon, siapa pun yang mencatat ini. Mereka tidak tahu apa-apa.”

Di telinga ruangan itu, itu sebuah pengakuan. Terdengar dengung panjang. Di telinga Isaura ada sesuatu yang tidak pas, sebuah roda gigi yang lain ukurannya, dan ia berusaha memegangnya. Tetapi di luar kaca pecah, orang berteriak, dan Rendal Croy, kapten penjaga istana, datang ke sisinya dan berbisik bahwa gerbang sebelah barat tidak akan bertahan sampai petang.

Tiga puluh satu tikar. *Kenapa gelap?* tanya Pim, yang suka lampu.

Isaura menandatanganinya sambil berdiri.

* * *

Mereka melakukannya di halaman Lumbung Agung, saat matahari terbenam, dengan tali.

Isaura menolak balkon. Ia menolak kursi yang dibawakan. Kalau ia sanggup menulisnya, ia harus sanggup melihatnya, dan ia berdiri di depan, di atas batu yang masih putih oleh garam dari malam itu, sepuluh langkah dari tiang itu. Kerumunan memenuhi halaman, gerbang, dan atap-atap. Mereka sudah berteriak seharian, tetapi ketika imam itu keluar dengan kemeja saja, tanpa jubah, mereka memelankan suara. Ia begitu kurus. Orang selalu mengira pembunuh akan lebih besar.

Hesper Lorne datang juga, dan berdiri tanpa tongkat. Oswin tidak datang. Ia mengirim kabar bahwa ia sedang bekerja, dan Isaura tahu apa artinya.

Seorang bruder tua membacakan doa. Anselm mendengarkan dengan sopan. Bartram Voss memeriksa simpulnya sendiri, dengan tangan yang tidak gemetar, lalu bertanya apakah terhukum ingin mengatakan sesuatu.

Isaura menunggu kutukan itu. Ia menginginkannya. Ia sudah mendengar orang yang sekarat berkata macam-macam, dan kutukan bisa dipikul; ada pegangannya.

Anselm Vey mencari wajah Isaura dan menemukannya, sebab Isaura berdiri paling depan. Mata imam itu cokelat dan bengkak. Ia ketakutan. Semua orang bisa melihatnya; lututnya tidak mau diam. Tetapi ia memandang Isaura dengan kegigihan yang aneh, seperti juru arsip yang menyodorkan sebuah halaman, dan menahan jarinya di baris yang penting.

“Hitung namanya, Yang Mulia,” katanya.

“Apa?”

“Hitung namanya.”

Voss memberi tanda.

Itu tidak cepat. Orang bilang cepat, kalau simpulnya benar. Isaura tidak menutup mata. Kukunya menembus telapak tangannya, dan di suatu tempat di belakang sana, di dekat gerbang, seseorang menarik napas pendek dan mengibaskan tangan, tetapi tidak datang mendekat.

Matahari menyinari dinding lumbung. Seekor merpati berjalan di atas balok, tepat di samping tali itu, dan memiringkan kepala untuk melihat. Di kerumunan ada yang bersorak, tetapi sorak itu tidak diikuti dan mati sendiri. Yang tersisa hanya bunyi tali yang berputar pelan ke satu arah, lalu kembali.

Isaura menunggu sampai tali itu berhenti. Ia berterima kasih kepada para penjaga. Ia berkata bahwa jenazahnya harus dimandikan, diberi gandum, dan dikirim ke Marl dengan uang jalan. Voss membungkuk. Orang-orang memberinya jalan. Beberapa mencoba mencium lengan bajunya. Ia berjalan dengan punggung lurus melewati pintu samping, melewati lorong tempat karung-karung kosong digantung, menutup pintu, berpegangan pada palangnya, dan muntah.

Ia muntah sampai tidak ada apa-apa lagi, dan sesudah itu terus muntah juga.

Sebuah tangan mengumpulkan rambutnya dari belakang.

Tangan itu dingin. Rambut di kedua sisi wajah Isaura disibakkannya, digulungnya, lalu dipegangnya di tengkuk, erat tetapi tidak menarik. Tidak ada kata-kata. Di sebelahnya, Isaura mendengar orang menelan ludah berkali-kali. Ysolde pasti ikut mual; ia selalu ikut mual. Ia tidak mengeluh. Itu yang akhirnya membuat Isaura menangis.

“Aku membunuh orang,” katanya kepada lantai.

“Iya,” kata Ysolde.

“Dia dua puluh enam tahun. Tangannya penuh tinta.”

“Iya.” Ibu jari itu bergerak di tengkuknya, sekali, dari bawah ke atas. “Yang pertama selalu begini. Kamu akan heran betapa cepat perut belajar.”

Isaura menggelengkan kepala, dan rambutnya tertarik. Ia tidak mau perutnya belajar. Ia ingin mengatakannya, tetapi giginya beradu. Ia bersandar ke belakang, sedikit saja, dan ada bahu di sana. Baunya cengkih. Pintu di samping mereka menuju ke lumbung; Ysolde berdiri menghadapnya sambil memegangi rambut Isaura, dan tidak satu kali pun melihat ke arah pintu itu, dengan leher yang begitu tegang sampai uratnya kelihatan. Rupanya untuk menemani Isaura ia mau masuk sejauh itu.

“Kamu tidak perlu di sini,” kata Isaura.

“Memang tidak,” kata Ysolde.

Mereka tetap di sana sampai gelap.

Malamnya Isaura menulis. Ia menulis nama ketiga puluh satu orang itu dengan tulisan yang bagus, sebab di undakan lumbung itu tulisannya jelek, dan ada yang luntur oleh air garam. *Pim. Suka lampu.* Sesudah nama yang terakhir masih ada ruang sebesar satu baris. Seorang penjahat tidak ditulis di buku ini. Buku ini untuk orang yang mati karena ia terlambat.

Lilin itu berdiri lurus. Pena itu sudah dicelupkan, dan tintanya sudah akan menetes.

*Anselm Vey*, tulisnya. *Memindahkan laba-laba dengan cangkir.*

Ia memandanginya lama. Nama itu berdiri di antara nama orang-orang yang diracunnya, dengan huruf yang sama besar, dan Isaura mencoba menjelaskan kepada dirinya sendiri kenapa ia menaruhnya di situ. Ia tidak bisa. Ia juga tidak bisa mencoretnya.

*Hitung namanya.* Ia menghitungnya. Tiga puluh dua.

Itu bukan jawabannya. Ia tahu, sebagaimana orang tahu ada yang memanggil dari ruangan sebelah. Ia mendengarkan sebentar lagi. Kemudian ia menutup buku itu, karena besok ada sidang tentang pintu kapel di Jalan Garam, dan ada tiga puluh satu keluarga yang harus dikunjungi, dan semuanya harus ia datangi sendiri.`
},
{
  id: "b22", label: "Bab 22", title: "Nama yang Dibakar",
  scene: "assets/images/scenes/s22.webp", mood: "chapel", ambient: ["rain"], music: "theme",
  text: `*Tam Farrow, tukang sepatu di Gang Tali. Suka hujan, sebab orang datang membawa sol yang bocor.*

Pada hari kesembilan sesudah hukuman itu Isaura pergi ke kapel dan tidak membawa apa-apa.

Biasanya ia membawa alasan. Mangkuk, selimut, pertanyaan tentang sebuah pasal. Kali ini ia hanya membuka kunci pintu, masuk, dan duduk di bangku yang ketiga dari depan. Pamannya, yang sedang mengganti lilin di altar, melihat wajahnya lalu menuangkan air ke satu-satunya cangkir yang ia punya.

“Kamu tidak tidur,” kata Cassian.

“Aku tidur. Aku bangun lagi, itu saja.” Ia menerima cangkir itu dan tidak meminumnya. “Dia memindahkan laba-laba dengan cangkir. Kamu yang menulis itu.”

“Iya.”

“Aku menggesernya. Kertasmu.”

Cassian duduk di ujung bangku yang sama. Di antara mereka ada tempat untuk dua orang. Jahitan merah di bahunya itu masih seperti baru. Ia tidak berkata bahwa Isaura tidak bersalah, dan Isaura berterima kasih untuk itu; ia sudah mendengarnya dari semua orang lain.

“Aku capek sekali, Paman,” kata Isaura.

Kata itu keluar sendiri. *Paman.* Mungkin karena cahaya sore di lantai itu, atau karena di taman Wren sedang berdebat dengan tukang kebun tentang siapa pemilik siput.

Isaura mendengarkannya sebentar. Kemudian ia mulai bicara, dan tidak memilih-milih. Ia bercerita tentang keluarga-keluarga di Gang Tali. Ia bercerita tentang surat Dunmarrow, desa di perbatasan yang ingin menyerah tetapi takut lebih dulu. Ia bercerita bahwa ia bermimpi tentang tali.

“Untung ada yang membangunkanku,” katanya. “Dia bilang aku berisik. Dia menyuruhku menghitung ubin langit-langit sampai aku tidur lagi. Kadang-kadang kukira aku sudah gila, menaruh kepercayaan pada orang seperti itu, tetapi sungguh, sejak di gua itu tidak ada seorang pun yang—” Ia menggosok matanya. “Ysolde itu kejam sekali, dan dia yang—”

Cangkir itu pecah.

Cangkir itu ada di tangan Cassian; ia baru saja mengambilnya kembali, karena Isaura tidak juga meminumnya. Pecahannya berhamburan sampai ke altar. Air merembes di antara batu, dan pamannya tidak melihat ke sana. Wajahnya sudah kehilangan semua warnanya.

“Siapa namanya?” katanya. Suaranya hampir tidak terdengar.

“Ysolde.”

“Dia memberitahumu namanya.” Tangannya masih terangkat, melengkung di sekitar cangkir yang sudah tidak ada. “Dan kamu bisa mengingatnya?”

Isaura menatapnya. “Tentu saja aku ingat. Aku mengucapkannya tiga puluh kali sehari.”

Tetapi begitu kalimat itu selesai ia mendengar sesuatu di dalamnya yang tidak rata. Oswin, dengan pena di udara: *Hamba yakin ia menyebutkan namanya. Sekarang hamba bahkan tidak ingat warna rambutnya.* Para pelayan, yang berkata *Nona itu*, dan *Perempuan dari Draughmar*. Peziarah-peziarah, yang bersumpah bahwa ia tinggi, bahwa ia kecil, bahwa rambutnya seperti salju.

Tidak seorang pun pernah menyebut nama Ysolde. Isaura mengira itu rasa takut. Hanya Wren yang tahu, Wren yang makan bersamanya setiap hari, dan Wren pun butuh berminggu-minggu; di pondok dulu, setiap pagi, dengan wajah menyesal: *Kak … Kak Merah.*

“Kenapa aku seharusnya tidak bisa?” tanya Isaura.

Pamannya sudah menutup mulutnya dengan tangan.

* * *

Ketukan di pintu itu tiga kali, pendek, dan sama jaraknya. Hanya ada satu orang di istana yang mengetuk seperti sedang menghitung.

“Kanselir bilang Yang Mulia ada di sini,” kata Maren Holt. Ia memeluk sebuah map kulit dan sebuah bungkusan yang diikat tali rami. Matanya pergi ke Cassian, ke pecahan cangkir, dan kembali. “Saya bisa menunggu.”

“Masuk saja. Pewaris tahun 318?”

“Seorang anak laki-laki, sebelas tahun. Namanya Aldous. Catatan resmi menyebut ia mati karena demam.” Maren membuka map itu dan tidak perlu melihat isinya. “Tabib yang menandatanganinya menandatangani kematian penguasanya pada hari yang sama, di tempat yang sama. Sicklemere. Demam yang rapi sekali.”

Aldous. Seorang anak laki-laki. Isaura menunggu pikirannya sampai ke ujung kalimat itu, dan ketika sampai, tidak ada apa-apa di bawahnya.

*Laki-laki.*

Sejak musim semi Isaura membawa sebuah cerita. Cerita itu bagus, dan ia sendiri yang membuatnya, tentang seorang gadis yang ditaruh di dalam peti pada tahun 318 karena hukum yang tidak pernah dibacakan sampai habis. Ia menceritakannya kepada Ysolde di antara domba-domba, pada suatu malam, dan bahkan meminta maaf atas nama mahkota. *Kamu pintar menghitung*, jawab Ysolde. Isaura mengingatnya dengan sangat jelas sekarang. Itu bukan *benar*. Itu hanya bukan *salah*.

“Ada satu lagi,” kata Maren. “Ini bukan yang Yang Mulia minta. Saya menemukannya sejak musim semi. Saya simpan, karena saya belum tahu siapa yang boleh mendengarnya.” Jari-jarinya, melepaskan tali itu, tidak secepat biasanya. “Lalu Yang Mulia menghukum orang yang datang membawa catatan, dan saya hampir menyimpannya seterusnya.”

Isaura menerima itu. Memang pantas ia terima.

“Kenapa sekarang?” tanyanya.

“Karena Yang Mulia menulis namanya. Imam itu.” Maren tidak mengangkat wajah dari simpulnya. “Juru tulis Dewan melihatnya di buku Yang Mulia, dan menceritakannya kepada semua orang sebagai hal yang lucu. Saya tidak merasa itu lucu. Orang yang menulis nama seperti itu barangkali masih bisa diajak membaca.”

Maren menaruhnya di bangku satu demi satu. Sebuah buku belanja dapur yang berbau bawang, tahun 388. Yang lain, 392. Carikan beludru merah tua, tidak lebih besar daripada daun. Lalu ia menunjuk dengan ujung penanya yang patah, dan membacakannya dengan suara kering. *Untuk kamar anak-anak: tiga mangkuk bubur, satu tanpa kismis.* Tiga pasang sarung tangan. Tiga selimut. Kue di awal musim gugur, gula dua kali lipat, setiap tahun dari 374 sampai 392.

“Lucan lahir di musim panas,” katanya. “Yang Mulia di musim dingin. Dalam Buku Silsilah ada satu lembar yang dipotong, di antara kedua nama itu. Dipotong dengan penggaris, dan nomor halamannya dikikis.” Ia meluruskan beludru itu dengan satu jari. “Penjahit yang membuat gaun ini masih hidup. Ia ingat ukuran pinggangnya. Ia tidak ingat siapa.”

Di taman Wren menjerit kegirangan karena sesuatu.

Isaura duduk dengan tangan di atas buku itu. Kertasnya kasar. *Satu tanpa kismis.* Di pondok dulu, pada minggu-minggu terakhir, seorang perempuan peziarah membawa roti dengan kismis di dalamnya, sebuah kemewahan yang tidak masuk akal, dan Ysolde memakannya dengan wajah seorang ratu, dan sesudahnya ada sebaris kismis yang rapi di tepi piringnya. *Aku menyisihkannya buat Tikus*, katanya.

Isaura bangkit. Ketika ia berbalik kepada pamannya, ia merasakan punggungnya melakukan sesuatu dengan sendirinya, seperti kalau ia masuk ke balai.

“Bapa Cassian,” katanya.

“Isa. Jangan.”

“Aku tidak bertanya sebagai keponakanmu.” Suara itu rata, dan sampai ke belakang ruangan. “Aku bertanya sebagai mahkota yang kamu taruh di kepalaku. Siapa dia?”

Cassian tidak melihatnya. Ia melihat ke jendela. Wren berlari melintasi rumput di sana, dari kiri ke kanan, dengan ember di pelukan dan tukang kebun di belakangnya, dan mulutnya tidak pernah berhenti; dari sini suaranya sampai sebagai cericit yang tidak ada habisnya. Pamannya mengikuti anak itu dari satu tepi jendela ke tepi yang lain. Bibirnya bergerak. Isaura mengira pamannya berdoa. Sebenarnya ia seperti sedang menawar; uangnya tidak cukup, dan ia menyisihkan keping demi keping.

“Bapa Cassian.”

Laki-laki itu memejamkan mata.

“Itu kakakmu,” katanya.

Lalu ia berhenti. Hanya itu, dan tidak ada lagi, tidak ketika Isaura menyebut namanya, tidak ketika Isaura memegang bahunya dan mengguncangnya. Ia membuka mata, melihat ke taman, dan memasang telinga, dengan air mata meluncur ke dalam janggutnya. “Tolong,” katanya kepada jendela itu. “Tolong. Itu sudah yang paling pendek.”

* * *

Ysolde ada di dapur istana, sedang memecat seorang juru masak.

“Dia akan mempekerjakanmu lagi sesudah aku pergi,” katanya kepada laki-laki itu ketika Isaura masuk. “Manfaatkan waktunya untuk belajar tentang garam.” Kemudian ia melihat wajah Isaura dan mengangkat dua jari, dan dapur itu kosong dalam sepuluh hitungan.

Panci-panci masih mendidih. Isaura berdiri di seberang meja yang panjang.

“Aldous,” katanya. “Itu nama tunas tahun 318. Sebelas tahun, laki-laki.”

Ysolde mengambil sendok, mencicipi sup yang terdekat, dan mengernyit.

“Kamu membiarkanku,” kata Isaura. “Di pondok. Aku menyusun semuanya untukmu, petinya, ukirannya, tahunnya. Aku minta *maaf* padamu, Ysolde. Dan kamu bilang aku pintar menghitung.”

“Kamu memang pintar menghitung. Kamu cuma salah menjumlahkan.”

“Tiga mangkuk bubur. Satu tanpa kismis.”

Sendok itu kembali ke dalam panci dengan sangat perlahan.

Isaura belum pernah melihatnya diam dengan cara itu. Tidak ada yang disembunyikan di sana, tidak ada yang diperhitungkan; untuk sesaat hanya ada seorang gadis di depan tungku, dengan uap di rambut, yang mendengar seseorang mengatakan apa yang ia makan untuk sarapan.

“Siapa yang masih ingat itu?” tanya Ysolde.

“Tidak ada. Sebuah buku dapur.” Isaura harus memegang tepi meja. “Kamu kakakku.”

“Iya.”

“Sejak kapan kamu tahu?”

“Celah Orrin. Aku sedang mengepang rambutmu, dan Tikus mengigau. *Kak Isa*, katanya. Lalu kutanya umurmu.” Ysolde menggerakkan bahunya. “Sebelumnya kukira kamu cuma ratu. Mereka selalu punya persediaan.”

“Dan kamu tidak berkata apa-apa.”

“Aku bilang kepanganmu jelek. Untuk malam itu menurutku sudah cukup banyak.”

Memang itu yang dikatakannya. *Kepangannya jelek*, dengan suara serak, di dalam ceruk yang penuh asap. Jari-jari itu membukanya, dan mulai lagi dari awal, sangat lambat. Isaura tertidur sebelum selesai. Ia mengira orang di belakangnya lelah. Ia bahkan sempat merasa kasihan, pikirnya sekarang, dan memejamkan mata supaya orang itu bisa cepat selesai.

“Ceritakan.”

“Tidak ada yang bagus untuk diceritakan.”

“*Ceritakan*.”

Maka Ysolde menceritakannya, sambil mengaduk. Suaranya suara orang yang membacakan daftar milik orang lain. Ia belajar ilmu yang tidak disukai imam. Ia pandai, dan itu membuatnya lebih buruk. Ayah mereka seorang laki-laki yang saleh, dan orang saleh gampang takut.

“Suatu malam dia memutuskan sudah cukup. Ada caranya, kalau mau membuang seseorang tanpa repot-repot membunuhnya. Namanya ditulis di tulang. Tulangnya dibakar. Besok paginya tidak ada seorang pun yang kehilangan apa-apa.”

Ia mengetukkan sendok di bibir panci. “Pengasuhku. Guruku. Orang yang membuatkan sepatuku. Aku tidak mati, jadi tidak ada yang berkabung. Rapi sekali. Dia raja yang rapi.”

“Lalu peti itu.”

Lima belas goresan. Yang terakhir selebar telapak tangan. Isaura melihatnya di depan mata, dan di sebelahnya, tanpa ia minta, sebuah lengan baju yang sedang digulung, dan garis-garis yang sejajar dari siku sampai ke pergelangan, sama panjang, sama jaraknya. *Tergores rumput*, kata ayahnya. Kedua gambar itu mulai bergerak saling mendekat. Isaura menaruh tangannya di antara keduanya dan menahannya, dengan sekuat tenaga. Ayahnya mengajarinya membaca. Ayahnya menangis kalau ada kuda yang mati.

Lalu gambar yang lain datang, dan yang ini tidak bisa ia tahan. Sebuah gang yang berbau got, seorang laki-laki di bangku pendek, *nama yang bagus*.

“Kamu tahu rasanya,” katanya. “Kamu yang paling tahu di seluruh dunia. Dan kamu lakukan itu ke Joss?”

“Justru karena aku tahu.” Ysolde menatapnya. Ia tidak menghindar. “Orang tidak mati karenanya. Aku buktinya.”

“Ibunya membuatkannya mangkuk,” kata Isaura. “Ada hurufnya. Setiap pagi dia berdiri di depan perempuan itu, dan membeli roti.”

“Berarti dia masih punya ibu yang bisa dilihat setiap pagi,” kata Ysolde. Tidak ada kekejaman di dalam suaranya. Itu hanya sebuah perbandingan harga. “Aku tidak dapat roti.”

Di suatu tempat sup mendidih sampai tumpah dan mendesis di atas bara. Isaura mendengar kalimat itu masuk, mencari tempat, dan tidak menemukan tempat yang tidak sakit.

“Lucan,” katanya. “Mereka bilang wabah. Apa itu benar?”

Untuk pertama kalinya Ysolde tidak langsung menjawab. Ia menggeser panci dari api. Ia mengambil kain, melipatnya, mengusap tumpahan itu dari batu, lalu melipat kain itu sekali lagi supaya bagian yang kotor ada di dalam.

“Dia mati,” katanya. “Ayah menyalahkanku untuk semuanya.”

Itu bukan jawaban atas pertanyaannya. Isaura tahu. Ia sudah menjadi ratu empat tahun; ia bisa mengenali kalimat yang benar, tetapi berdiri membelakangi pintu. *Tanyakan sekali lagi*, kata sesuatu di belakang kepalanya, dengan suara kering seperti suara Maren. Tetapi di depannya ada seseorang yang memegang kain lap, dengan dagu terangkat terlalu tinggi, yang dulu dibuatkan kue dengan gula dua kali lipat, dan yang dilupakan oleh setiap orang yang pernah memakan kue itu.

Isaura tidak menanyakannya.

* * *

“Kenapa tidak bilang?” tanya Isaura kemudian.

Mereka duduk di lantai, bersandar pada karung-karung bawang, sebab kaki Isaura sudah tidak mau berdiri. Dapur itu mulai gelap. Tidak ada yang berani kembali untuk menyalakan lampu. Ysolde yang akhirnya mengambil sepotong lilin dari laci, menyalakannya tanpa batu api, dan menaruhnya di antara mereka.

“Bilang apa?”

“Di Celah itu. Di pondok. Kapan saja. *Halo, aku kakakmu*.”

“Karena kamu akan melihatku seperti ini.”

“Seperti apa?”

“Seperti *itu*.” Ysolde menunjuk ke wajahnya dengan dagu. “Mencari-cari. Kamu memandangku seperti memandang lukisan di dinding, yang kata orang mirip kakekmu.”

Memang itu yang sedang dilakukan Isaura. Ia berhenti, dan malu, dan mulai lagi. Alisnya, barangkali. Cara telinganya menempel. Ia sendiri tidak punya dagu itu, tetapi ayahnya punya. Ia mencari dari dahi sampai ke rahang dengan ketelitian yang rakus, dua puluh tahun sekaligus, dan akhirnya sampai ke mata itu, dan berhenti di sana. Merahnya tenang. Di dalamnya ada nyala lilin yang tidak bergerak. Tidak ada satu orang pun di dalam lukisan mana pun yang bermata seperti itu.

“Dulu mataku seperti matamu,” kata Ysolde.

Ia mengatakannya dengan ringan, kepada lilin itu. Isaura membuka mulut dan tidak punya apa-apa. Dadanya penuh sekali. Ada kemarahan di dalamnya, dan ada lubang selebar sebuah nama, dan di bawah semuanya, yang membuatnya malu, naik pelan-pelan seperti air sumur sesudah hujan, ada kegembiraan. Ia dua puluh lima tahun, yatim piatu, dan ia punya kakak.

“Lagu itu,” katanya.

Ysolde tidak menoleh.

“Aku punya lagu dari sebelum aku bisa mengingat apa-apa. Kutanyakan kepada semua orang. Kata mereka pengasuh. Aku ingat pangkuannya. Aku ingat rambutnya masuk ke hidungku. Aku tidak pernah bisa melihat wajahnya; kukira karena aku masih terlalu kecil.” Suara Isaura mulai tidak menurut. “Itu kamu.”

“Kamu tidak mau tidur kalau tidak dinyanyikan,” kata Ysolde kepada lilin. “Kamu minta tiga kali. Kalau aku melewatkan satu bait, kamu tahu, dan kamu memukulku pakai boneka.” Ia diam sebentar. “Menyusahkan.”

*Kakakmu berjaga di ambang jalan.* Isaura selalu mengira itu Lucan.

Ia menimbangnya. Ia mau jujur soal itu nanti. Tidak ada yang menipunya pada saat itu. Ia melihat setiap hal yang tidak dijawab, berjajar rapi, melihat gadis di seberangnya, dan mengulurkan tangan. Ia tahu ia sedang memilih.

Tangan Ysolde dingin, dan kaku. Baru lama kemudian jari-jarinya balas menggenggam.

“Tunggu,” kata Isaura. Ia mulai menghitung dengan tangan yang satu lagi. Ibu jari, telunjuk. Kue pertama tahun 374. Ia kehabisan jari, dan mulai dari awal. “Tunggu. Berarti kamu tiga puluh delapan?”

“Sembilan belas,” kata Ysolde. “Jaga mulutmu.”

* * *

Sebelum gelap benar, Isaura kembali ke kapel untuk mengunci pintunya. Tadi ia lupa.

Pintu itu terbuka selebar badan anak. Wren berdiri di ambangnya, dengan ember katak di satu tangan, dan dari punggungnya saja Isaura bisa melihat anak itu sedang memberanikan diri. Sudah tiga minggu ia berkeliling di dekat kapel ini. Ia selalu punya alasan, siputnya lari ke sini, bolanya. Belum pernah ia sampai ke pintu. Di dalam, pamannya berdiri di antara bangku-bangku, tidak berani bergerak, dengan lengan sedikit terbuka, seakan yang datang itu seekor rusa.

“Aku mau tunjukkan Tuan Untung,” kata Wren. “Dia sudah besar. Terus Kak Isa bilang boleh kalau cuma sebentar. Terus habis ini aku mau ….”

Ia berhenti.

“Mau …,” katanya sekali lagi. Ia menunjuk ke arah istana. Dahinya berkerut. “Mau ke sana. Ke kamar. Yang itu, lho. Yang kalau sudah sore.” Mulutnya tetap sedikit terbuka. Ia menengok ke dalam embernya seolah ada yang jatuh ke sana, lalu mengangkat wajah lagi dan memandang laki-laki yang di dalam. “Kenapa diam saja,” katanya. “Kan aku panggil. Aku panggil ….”

Bibirnya sudah siap. Isaura melihatnya, bentuk sebuah kata yang sudah sembilan tahun ia ucapkan. Bibir itu menunggu di sana, dan tidak ada bunyi yang datang mengisinya.

Wren menutup mulutnya. Ia tampak bingung, lalu sedikit takut, lalu ia menggosok hidungnya dan rupanya memutuskan bahwa hal itu tidak penting.

“Pokoknya dia sudah besar,” katanya, dan berlari pergi, melewati Isaura, dengan air berceceran dari embernya.

Di dalam kapel, wajah pamannya seputih lilin.

*Dia masih marah pada ayahnya*, pikir Isaura, dan hatinya nyeri untuk mereka berdua. *Dia bahkan tidak mau memanggilnya.* Ia mengunci pintu itu pelan-pelan. Dari baliknya terdengar bunyi yang pendek, seperti orang yang dipukul di perut, dan sesudah itu hening yang sangat lama.`
},
{
  id: "b23", label: "Bab 23", title: "Siapa yang Kakak?",
  scene: "assets/images/scenes/s23.webp", mood: "dawn", ambient: ["wind"], music: "theme",
  text: `*Edwin Stoke, penjaga malam. Selalu menyebut jam sedikit lebih awal, supaya orang merasa masih punya waktu.*

“Aku mengganti popokmu,” kata Ysolde.

“Pelan-pelan,” kata Isaura.

“Dua kali. Sesudah itu aku menyuruh orang.”

“Ada *tamu*.”

Ilario Venn, duta Dewan Saudagar Tavrin, menurunkan cangkirnya dengan gerakan orang yang dilatih untuk tidak pernah menurunkan cangkir terlalu cepat. Ia berumur empat puluh lima, dengan sarung tangan sewarna gading dan senyum yang sudah dihitung bunganya, dan ia datang untuk sarapan resmi yang pertama dengan ratu Nythoria. Di sebelah kirinya duduk ratu itu. Di sebelah kanannya duduk seorang gadis berumur sembilan belas tahun, yang rupanya pernah mengganti popok ratu itu.

“Sebuah kiasan, tentu,” kata Ilario Venn.

“Tentu,” kata Isaura.

“Kiasannya bau sekali,” kata Ysolde, dan mengoleskan mentega.

“Di Vessaly,” duta itu mencoba lagi, dengan keberanian yang patut dihargai, “orang sudah mendengar tentang ladang-ladang Yang Mulia. Mereka bilang jelai tumbuh dalam semalam. Dewan Saudagar ingin tahu apa rahasianya.”

“Kerja keras,” kata Ysolde.

“Pupuk,” kata Isaura pada saat yang sama.

Mereka saling memandang. Ysolde menemukan sesuatu yang sangat menarik di dalam mangkuk garam.

Semuanya sudah berlangsung sejak fajar. Pertengkaran itu mulai di depan pintu kamar, ketika Ysolde masuk tanpa mengetuk dan menyuruh Isaura memakai selendang. Isaura berkata ia dua puluh lima tahun, dan Ysolde berkata justru itu masalahnya. Pertengkaran itu turun lewat tangga utama.

Di tangga itu Isaura mengajukan bahwa umur adalah jumlah tahun yang dijalani. Dalam hal itu Ysolde tiga puluh delapan, dan sebaiknya memegang pegangan tangga. Ysolde mengajukan bahwa umur adalah jumlah tahun yang *dipakai*, dan bahwa ia bisa saja mendorong seseorang dari tangga ini, hanya untuk melihat siapa yang lebih cepat sembuh.

Dua orang pelayan yang membawa cucian menempel ke dinding dan sesudahnya bersumpah bahwa Yang Mulia tertawa.

Istana menganggapnya sebuah permainan. Apa lagi? Gadis itu kelihatan sembilan belas, dan memanggil ratu mereka *anak itu*.

“Kamu bahkan belum setinggi aku,” kata Isaura di atas telur rebus.

“Kamu memakai hak.”

“Ini sandal.”

“Tuan Venn,” kata Ysolde, “siapa yang lebih tinggi?”

Duta itu telah menengahi dua perang dagang dan sebuah pembajakan. Ia melihat dari yang satu ke yang lain. Di dahinya, tepat di bawah garis rambut, muncul setitik keringat. “Di negeri saya,” katanya, “hal semacam itu ditentukan oleh penjahit.”

“Dia pandai,” kata Ysolde kepada Isaura, tanpa merendahkan suara. “Awasi dia.”

“Aku duduk di sini,” kata Isaura kepada duta itu. “Maaf. Dia dibesarkan … agak jauh.”

“Di dalam peti,” kata Ysolde.

Ilario Venn tertawa dengan sangat sopan. Sesudah itu ia menghabiskan telurnya dengan cepat dan mengingat sebuah janji di dermaga.

“Dia memegang utang enam ribu karung,” kata Isaura ketika pintu tertutup. Ia menutup muka dengan serbet. Bahunya bergerak. “Enam *ribu*, Ysolde.”

“Makanya kubuat dia berkeringat. Orang yang berkeringat lupa menagih.” Ysolde mengambil telur yang tersisa di piring duta itu. Kemudian, sambil mengupasnya, ia berkata, “Kamu ingat waktu di gua? Kamu bilang siapa kamu. Ratu, kabur, dan sebagainya. Aku tertawa.”

“Aku ingat. Aku sedang sekarat.”

“Itu sebelum aku tahu. Kukira kamu orang lain. Lalu aku tahu, dan waktu kuingat lagi, aku hampir tertawa sekali lagi, di tengah salju itu, dengan rambutmu di tanganku.” Ia menggigit telurnya. “Yang kutinggalkan itu bocah lima tahun yang takut angsa. Mana kutahu dia jadi ratu.”

Isaura menurunkan serbetnya.

“Aku tidak takut angsa,” katanya.

“Di kolam taman ada tiga.”

“Kolam itu dalam. Tidak ada alasan orang harus lewat situ.”

“Kamu memutar lewat kandang kuda. Setiap hari. Aku sudah dua bulan melihatnya.”

“Aku suka *kuda*,” kata Isaura, dan menolak membahasnya lebih jauh.

Tetapi ia tetap duduk di sana sesudah telur itu habis, tidak memanggil Oswin, dan tidak membuka surat yang paling atas. Ia sedang mencoba kata itu di dalam mulutnya, tanpa bunyi. Selama ini kata itu hanya milik orang lain. Gadis-gadis di dapur mengeluhkan kakak mereka; kakak meminjam baju dan tidak mengembalikannya, kakak mengadu. Isaura selalu mendengarkannya dari balik pintu, seperti orang lapar mendengarkan resep.

“Apa?” kata Ysolde curiga.

“Tidak apa-apa. Itu selendangku?”

“Itu selendang yang bagus,” kata Ysolde, yang memakainya.

* * *

Palang di pintu sayap timur harus dipotong dengan gergaji.

Isaura menyuruh tukang besi itu pergi sesudahnya, dan mendorong daun pintunya sendiri dengan bahu. Udara di baliknya sudah dua puluh tahun tidak dipakai siapa pun. Mereka berjalan berdampingan, dengan satu lampu, meninggalkan jejak di debu. Dua pasang kaki, sama besarnya. Di kiri dan kanan ada pintu. Pada pintu yang ketiga Ysolde berhenti dan tidak mengulurkan tangan, jadi Isaura yang membukanya.

Kosong. Seseorang bekerja dengan teliti di sini. Tidak ada ranjang, tidak ada tirai, tidak ada kait untuk tirainya. Dindingnya dikapur putih, tebal, sampai ke sudut. Dua jendela tinggi, buram oleh kotoran burung. Di tengah lantai ada empat lekukan kecil, tempat kaki ranjang pernah berdiri bertahun-tahun, dan hanya itu; mereka bisa membawa ranjangnya, tetapi tidak bisa membawa beratnya.

Ysolde berjalan ke tengah-tengah keempat lekukan itu dan berdiri di sana.

“Tirainya dulu kuning,” katanya. “Jelek sekali.”

“Siapa yang memilihnya?”

“Aku.”

Ia mengatakan beberapa hal lain, kepada dinding. Di sini ada rak. Di sana ada papan yang bisa diangkat, dan di bawahnya ia menyimpan hal-hal yang tidak perlu diketahui orang.

Isaura mengangkat lampu untuk melihat papan itu. Papannya masih baru, tentu saja. Mereka sudah mengganti papannya juga, dengan kayu yang lebih bagus daripada semua yang lain di kamar itu, dan memakunya dengan delapan paku. Orang tidak memaku papan sekuat itu kalau yang ditakutinya hanya debu.

Isaura berputar dengan marah, untuk mencari satu saja yang terlewat, dan cahaya itu jatuh ke bingkai pintu.

Orang yang mengapur dinding berhenti di sana, karena bingkai itu kayu. Kayu ek, gelap, dan di sisi dalamnya, dari setinggi lutut sampai lebih tinggi daripada kepala Isaura sendiri, penuh garis. Tiga deret garis pendek, ditoreh dengan pisau, masing-masing dengan tahun kecil di sampingnya. Di kaki deret yang pertama ada huruf-huruf tegak: *Lucan*. Di kaki yang ketiga, miring karena yang menorehnya harus berjongkok, *Isa*. Hanya ada empat garis di sana.

Di kaki yang tengah kayu itu cekung. Seseorang mengeroknya, lama, sampai ke daging yang pucat, lalu menggosoknya dengan minyak supaya tidak kelihatan. Garis-garisnya mereka biarkan. Barangkali mereka tidak tega. Barangkali mereka hanya tidak sadar bahwa garis pun bisa ditanyai.

Isaura menaruh lampunya di lantai. Ia mengusap garis tengah yang paling atas dengan ibu jari. Tahun 392. Garis itu hampir setinggi ubun-ubunnya sendiri.

“Ada yang mengganggu pikiranku,” katanya kepada kayu itu. “Sejak semalam. Aku tidak tidur.”

“Aku tahu. Kamu menendang. Tembok kamarku tipis.”

“Hak waris jatuh kepada anak tertua yang namanya ada di dalam silsilah. Kalau halamanmu dikembalikan, dan memang harus dikembalikan, itu bukan milik siapa pun untuk dipotong.” Ia berbalik. “Takhta itu milikmu.”

Angin menggeser debu di lantai. Ysolde melihat kepadanya dengan kepala miring. Ia menunggu lanjutannya; ketika yakin bahwa tidak ada, mulutnya mulai bergetar. Lalu ia tertawa. Tawa itu bukan yang kering, bukan yang sekali. Ia harus membungkuk dan berpegangan pada bingkai pintu.

“Kamu serius,” katanya. “Lihat wajahmu. Kamu mau *memberikannya*. Seperti sisa sup.”

“Itu hukum.”

“Aku tahu hukumnya. Aku menghafalnya sebelum kamu lahir.” Tawa itu sudah habis, dan yang tinggal di wajahnya sesuatu yang lebih tua. Ia mengusap deret garis yang pertama dengan punggung jari. “Lucan, lalu aku. Sembilan belas tahun aku berdiri satu langkah di belakangnya. Orang berlutut, dan dia menyuruh mereka bangun, dia malu, dia selalu *malu*. Aku tidak akan menyuruh mereka bangun secepat itu.”

Jari itu sampai ke garis yang paling atas. “Lalu dia mati, dan tidak ada siapa-siapa lagi di antara aku dan kursi itu selain Ayah. Aku yang pertama. Selama satu malam.”

Isaura teringat sebuah lereng, dan dua ratus dahi yang menyentuh tanah, dan bahu yang lurus karena di situlah tempatnya. *Ada orang lain yang berdiri di depan.*

“Kalau begitu—” katanya.

“Kursinya keras,” kata Ysolde. “Simpan saja. Setiap hari kulihat orang antre untuk menangis di lututmu tentang got. Kamu yang mengurus gotnya.” Sudut bibirnya naik. “Lututnya boleh kamu kirim kepadaku.”

“Lalu apa yang kamu inginkan?”

Pertanyaan itu biasa saja. Isaura baru lama kemudian menyadari bahwa tidak ada jawabannya. Pada saat itu Ysolde sudah mengambil lampu dan menaruhnya lebih dekat ke kayu, dan yang jatuh di dinding putih itu bayangan mereka berdua, yang satu sedikit lebih lambat daripada yang lain.

“Akan kukatakan kepada Dewan,” kata Isaura. “Semuanya. Siapa kamu, dan apa yang dilakukan Ayah.” Ia mendengar dirinya mengambil napas. “Sesudah panen. Hukum itu dulu.”

*Satu hal dulu.* Itu hal yang ketiga atau keempat yang ia taruh di balik panen. Di sana sudah mulai penuh.

* * *

“Berdiri yang tegak,” kata Ysolde. “Jangan jinjit.”

“Aku tidak jinjit.”

“Tumitmu.”

Mereka memakai pisau roti dari dapur, karena hanya itu yang ada. Isaura berdiri dengan punggung ke kayu, dan Ysolde menaruh pisau itu rata di atas kepalanya dan menoreh di belakangnya. Kemudian mereka bertukar. Isaura menekan rambut hitam itu dengan telapak tangan. Rambut itu melawan. “Itu curang,” katanya, “itu sanggul,” dan menekannya lagi, lebih keras daripada yang perlu.

Ketika mereka berdua mundur untuk melihat, kedua garis itu berdampingan di atas kayu yang gelap, baru dan putih, dan yang satu lebih tinggi daripada yang lain. Selebar satu jari.

“Nah,” kata Isaura.

“Lantainya miring.”

“*Nah*.”

“Kamu berumur dua puluh lima. Kamu punya enam tahun untuk menyusul. Itu bukan prestasi, itu *cuaca*.”

Isaura berlutut di depan deret yang tengah. Ia mencari kedalaman kerokan itu dengan ujung jari, sampai ke kayu yang masih keras di dasarnya, dan mulai mengukir. Pisau roti bukan alat yang baik untuk itu. Huruf yang pertama bergerigi. Serpihannya jatuh ke atas roknya. Ia meniupnya, lalu meneruskan.

“Siapa yang menemukan buku dapur itu?” tanya Ysolde di belakangnya. Ia sedang memeriksa jendela. Suaranya melayang, sambil lalu.

Pisau itu tidak berhenti. Isaura kelak heran kenapa. Tidak ada kecurigaan di dalam kepalanya saat itu; ia sedang bahagia. Tetapi ada sesuatu yang lebih tua daripada pikirannya, sesuatu yang pernah berdiri di sebuah pintu dan melihat seorang laki-laki ditanyai nama-nama dengan suara lembut, dan sesuatu itu yang menjawab.

“Catatan lama memang suka muncul sendiri,” katanya.

“Hm,” kata Ysolde. Sebentar kemudian ia datang dan berdiri di atasnya. “S-mu terbalik.”

“Tidak terbalik.”

“Mirip cacing. Kamu mengukir seperti menulis. Aku menunggu dua puluh tahun, dan yang kudapat cacing.” Ia berhenti. “O-nya lumayan,” katanya, dan suaranya pada kata yang terakhir melakukan sesuatu, seperti kaki yang menginjak papan lapuk. Ia pergi lagi ke jendela dan berdiri di sana, membelakangi ruangan, cukup lama untuk menghitung semua angsa.

*Ysolde*, kata kayu itu ketika Isaura selesai. Hurufnya tidak rata. Ia belum pernah membuat sesuatu yang lebih disukainya.

Ia duduk di atas tumitnya. Ada satu hal lagi. Ia sudah menundanya sejak sarapan, dan hal itu tidak menjadi lebih kecil.

“Pagi tadi,” katanya, “di koridor, kamu menyuruh Kapten Croy menurunkan tangga jaga. Dia melakukannya. Dia tidak bertanya kepadaku.”

“Dia lambat.”

“Dia kaptenku.” Isaura menyingkirkan serpihan dari pangkuannya, dan berdiri. “Dengar baik-baik. Di kamar ini kamu kakakku. Kamu boleh menyuruhku memakai selendang. Kamu boleh menghina ukiranku. Di balai itu kamu rakyatku. Di sana kamu tidak memberi perintah kepada siapa pun, dan kalau kamu bicara kepadaku di depan orang, kamu memanggilku Yang Mulia.”

Ysolde berbalik dari jendela. Sudut bibirnya sudah naik.

“Yang Mulia,” katanya, sambil membungkuk, dengan nada yang biasa dipakainya untuk memanggil keledai.

“Ulangi.”

“Yang *Mulia*.”

“Ulangi.”

Ysolde tertawa. Isaura tidak. Ia berdiri di dalam cahaya kotor dari jendela itu, dengan debu di lutut dan pisau roti di tangan, dan menunggu; ia tidak menaikkan suara, dan tidak mengalihkan mata. Begitulah ia menunggu para saudagar. Ia melihat tawa itu habis, dan ia melihat apa yang datang di belakangnya. Mula-mula sengit, sekejap saja. Lalu semacam perhitungan. Lalu, sangat jauh di bawah, sesuatu yang belum pernah ditujukan Ysolde kepadanya sebagai adik.

Isaura memikirkan seorang anak umur lima tahun yang memukul orang ini dengan boneka. Ia menginginkan anak itu kembali, sebentar saja, untuk meminjam keberaniannya. Pisau roti itu licin di tangannya.

“Yang Mulia,” kata Ysolde. Suaranya datar. Nadanya benar.

“Terima kasih.”

Lama mereka berdua diam. Seekor merpati mondar-mandir di ambang jendela.

“Ibu melakukan persis itu,” kata Ysolde akhirnya. “Dengan pisau dan semuanya.” Ia tampaknya tidak bisa memutuskan apakah ia tersinggung.

* * *

Mereka tidak kembali untuk makan malam. Isaura membawa ke atas dua selimut, sepotong keju, dan lilin yang paling besar yang bisa ditemukannya, dan mereka makan di lantai, di antara empat lekukan itu.

“Lucan seperti apa?” tanya Isaura kemudian.

Ia bertanya sambil berbaring telentang, kepada langit-langit, supaya lebih mudah untuk mereka berdua. Ysolde duduk memeluk lutut. Lilin itu condong ke arahnya. Mereka sudah tidak pernah lagi membicarakan lilin. Di balik jendela yang buram itu bulan naik, dan di bawah sana, di kolam yang tidak perlu dilewati siapa pun, seekor angsa mengatakan sesuatu yang kasar.

“Itu yang paling besar,” kata Ysolde. “Dia tahu kamu di sini.”

“Diam.”

“Berisik kalau makan,” kata Ysolde. “Percaya semua orang. Tidak bisa berbohong, telinganya merah.” Ia mengorek lelehan dengan kuku. “Dia akan datang kalau dipanggil. Selalu. Kamu tidak perlu bilang untuk apa.”

Kata-kata itu keluar tanpa hiasan. Isaura menoleh, sebab begitulah juga satu-satunya hal yang ia sendiri ingat. Malam, tempat tidur, memanggil, dan bahu yang tinggi di pintu.

“Aku sudah lupa suaranya,” katanya. Ia belum pernah mengatakannya kepada siapa pun. Tidak kepada Cassian, tidak kepada Joss. “Aku ingat ada suara. Aku ingat rasanya. Kira-kira empat tahun lalu aku mencoba mendengarkannya, dan di sana tidak ada apa-apa lagi. Aku mencarinya lama sekali. Kurasa aku yang menghilangkannya, entah di mana. Aku tidak pernah minta maaf kepadanya soal itu.”

Ysolde tidak berkata apa-apa. Ia menatap lilin, dan rahangnya bergerak. Kemudian ia bangkit.

“Lilinnya tidak akan sampai pagi,” katanya. “Aku cari satu lagi.”

“Yang ini setebal lenganku.”

“Aku cari satu lagi.”

Ia pergi agak lama. Kapel keluarga ada di bawah sayap ini; Isaura mendengar langkahnya di tangga batu, turun, turun, lalu tidak terdengar. Ia hampir tertidur. Ketika langkah itu kembali, tidak ada lilin baru. Ysolde duduk di tempatnya semula. Bibirnya basah, dan ia menyekanya dengan punggung tangan. Ada bau yang tipis di udara, seperti perapian yang dingin. Ia tidak melihat Isaura.

“Tutup matamu,” katanya.

“Kenapa?”

“Tutup saja.”

Isaura menutupnya. Ia mendengar orang berdeham. Ia mendengar napas ditarik. Lalu seorang laki-laki muda, dekat sekali, dengan suara yang hangat dan agak serak seakan baru dibangunkan, berkata, “Tidak apa-apa. Aku di sini.”

Seluruh tubuh Isaura mengenalinya. Ia tidak perlu mengingat; ia berumur empat tahun, ada sesuatu di bawah ranjang, dan ia aman. Air matanya sudah mengalir ke telinga sebelum ia tahu bahwa ia menangis. Bahkan tawa yang tertahan itu ada di sana, di ujung kata *sini*. Pelukis itu berhasil juga, pikirnya; mulutnya memang begitu.

Lalu ia teringat laki-laki lain, yang pernah bercanda dengan ramah di luar sebuah jendela sementara mulutnya tertutup di atas kursi.

Matanya terbuka.

“Dari mana suara itu?” tanyanya.

Ysolde menghadap ke dinding. “Aku cuma menirukan,” katanya. Suaranya sendiri, dan parau. “Aku mendengarnya sembilan belas tahun. Kamu kira itu susah?”

Isaura berbaring dengan jantung yang memukul-mukul. Untuk Corwin perlu rambut, dan sendok, dan cangkir. Di sini tidak ada cangkir. Lucan sudah dua puluh tahun menjadi abu, dan abu itu ada di dalam guci, di balik pintu besi, dan tidak ada orang yang akan …. Tidak ada orang yang akan melakukannya. Sembilan belas tahun. Tentu saja orang bisa menirukan suara yang sudah didengarnya sembilan belas tahun.

“Sekali lagi,” bisiknya.

“Tidak apa-apa,” kata Lucan. “Aku di sini.”

Isaura menangis sampai tertidur. Terakhir kali ia setengah terbangun, lilin itu tinggal separuh, berdiri di antara mereka seperti orang ketiga. Seseorang sedang menaikkan selimut ke dagunya sambil menggerutu tanpa kata, dan menahannya di sana.

Pada malam itu juga, di perbatasan sebelah barat, sebuah desa memutuskan dengan mengangkat tangan bahwa mereka lelah berperang. Mereka mengirim anak yang paling pandai berkuda untuk mengatakannya kepada ratu, dan menyuruhnya memakai kemeja yang bersih.`
},
{
  id: "b24", label: "Bab 24", title: "Dunmarrow",
  scene: "assets/images/scenes/s24.webp", mood: "ash", ambient: ["wind"], music: "dread",
  text: `*Marta Keel, penjaga penyeberangan. Menagih orang yang pergi dan menggratiskan orang yang pulang.*

Desa Dunmarrow menyerah pada hari pasar, supaya tidak perlu berkumpul dua kali.

Sella Marrin berpendapat bahwa kalimat itu bagus untuk pembukaan. Ia tujuh belas tahun, dan setiap kali sesuatu terjadi, ada bagian di dalam kepalanya yang langsung menyusunnya untuk diceritakan. Ibunya menyebutnya penyakit. Pada musim dingin orang membayarnya dengan kacang untuk penyakit itu.

“Yang ini masuk hitungan?” tanya Bapa Tuck, dan mengangkat sebatang garpu taman.

“Kalau Bapak menyerang orang dengan itu, ya,” kata Sella.

“Aku menyerang lobak dengan itu.”

“Taruh saja. Nanti kita minta lagi.”

Garpu itu jatuh ke atas tumpukan. Tumpukan itu tidak akan membuat takut siapa pun. Isinya sebelas busur, tombak babi hutan, sebilah pedang yang dipakai kakek seseorang dalam perang yang sudah tidak diingat namanya, dan sabit, banyak sekali sabit. Dengan itu mereka memberontak selama lima minggu. Mereka menahan dua gerobak pajak di jembatan dan memukuli seorang juru hitung. Sesudahnya mereka merasa tidak enak dan memberinya makan.

Mereka tidak ingin memberontak. Mereka hanya tidak ikut berhenti. Waktu Nyonya Adela berdamai dengan ratu, gudang Saltmere dibuka dan gandum dijanjikan ke setiap desa di perbatasan. Setiap desa di perbatasan mendapatkannya, kecuali Dunmarrow. Mungkin gerobaknya salah belok di jembatan. Mungkin seseorang di istana membalik dua lembar sekaligus. Mereka menunggu tiga minggu dengan tangan di atas alis, menghadap ke timur. Pada minggu keempat si kembar Harrow yang paling kecil dimakamkan, dan sesudah itu tidak ada lagi yang mau mendengar kata *gencatan*.

Sekarang ada surat.

Kepala desa membacakannya dari atas palungan. Ia membacanya pelan, karena ia bukan pembaca yang baik, dan karena setiap orang ingin mendengar setiap katanya. *Kalian lapar, dan janjiku terlambat sampai kepada kalian. Itu salahku, bukan salah kalian.* Orang-orang saling memandang. Belum pernah ada surat dari istana yang memakai kata itu. *Taruh senjata kalian, dan semuanya diampuni, tanpa kecuali. Juru hitungnya sudah kutanyai. Ia bilang supnya enak.* Di bawahnya ada segel berbentuk mahkota gandum, dan sebuah nama. Bukan *Kami, Ratu*. Hanya *Isaura*.

Nenek Harrow yang mulai menangis. Lalu suaminya, yang tidak menangis di pemakaman itu. Lalu semuanya, terisak, tertawa, saling memukul punggung. Seseorang mengeluarkan seruling, dan anjing-anjing menjadi gila. Adik Sella, Bram, umur tujuh tahun, menari dengan saringan di atas kepala. Ayahnya mengangkat ibunya dari tanah, di depan semua orang. Ibunya memukulnya dengan sendok kayu, dan tidak minta diturunkan.

“Kamu sudah menyusunnya, ya?” tanya ibunya ketika akhirnya turun, dengan rambut berantakan. Edda Marrin berbadan kecil, dan tidak pernah memuji sesuatu tanpa menambahkan satu cacat di belakangnya, supaya yang dipuji tidak besar kepala. “Mukamu begitu kalau sedang menyusun. Seperti ayam mau bertelur.”

“Sedikit.”

“Jangan masukkan yang barusan.”

“Yang Ibu diangkat?”

“Yang sendok itu,” kata ibunya. “Nanti orang mengira aku galak.” Ia melihat ke arah Bram, yang sekarang menabrak semua orang karena saringan itu turun menutupi matanya, ke arah suaminya, lalu ke arah tumpukan sabit. Kerutan di antara alisnya tidak hilang, tetapi melunak. “Ceritakan bahwa cuacanya bagus,” katanya. “Orang selalu lupa bilang cuacanya bagus.”

Memang bagus. Awal musim gugur di Dunmarrow berbau apel jatuh dan asap daun. Langitnya tinggi, dan bayangan setiap orang di alun-alun itu panjang dan jelas.

*Mereka menaruh senjata mereka di alun-alun*, kata Sella di dalam kepalanya, *dan yang paling berat di antaranya sebuah garpu taman.* Itu sudah hampir jadi. Ia tinggal memerlukan akhirnya.

* * *

Akhirnya datang menjelang sore, dengan tiga gerobak gandum.

Orang-orang bersorak sebelum melihat siapa yang duduk di depan. Karung-karung itu ditumpuk tinggi, putih, dan ada cap mahkota di setiap karung. Dua belas orang berjalan di sampingnya, laki-laki dan perempuan, dengan baju petani dan wajah yang ramah sekali. Salah seorang dari mereka, perempuan dengan lengan kemerahan, langsung mengambil si kecil yang rewel dari gendongan Joan Pask dan membuatnya tertawa.

Gadis itu turun tanpa bantuan. Ia tidak lebih tua daripada anak perempuan tukang roda. Gaunnya hitam, sepatunya abu-abu dan bagus, dan matanya merah.

Mereka sudah mendengar tentang mata itu. Siapa yang belum? Tidak ada seorang pun di alun-alun itu yang akan mengaku bahwa ia mundur setengah langkah. Kepala desa membuka topi.

“Ratu yang mengirim Nona?”

“Ratu meminta saya mengantarkannya,” kata gadis itu. “Dia ingin kalian melihat bahwa dia menepati janji. Dia sangat suka hal-hal seperti itu.” Ia memandang berkeliling, mengangguk kepada nenek Harrow, lalu kepada anjing-anjing. Kesopanannya itu kesopanan orang kota, tetapi matanya memperhatikan apa saja. “Boleh?”

Yang ia maksud tumpukan itu. Ia berjalan mengelilinginya, dengan tangan di belakang punggung, dan menghitung. Ia menghitung busur. Ia menyentuh garpu taman itu dengan ujung sepatu.

“Yang ini punya siapa?”

“Saya, Nona,” kata Bapa Tuck, dan wajahnya terbakar. “Untuk lobak.”

“Sebuah pemberontakan dengan lobak.” Sudut bibirnya bergerak. Itu lelucon, dan orang-orang tertawa, dengan rasa terima kasih yang besar. “Semuanya di sini? Tidak ada yang menyimpan satu di bawah ranjang?”

“Semuanya, Nona.”

“Dan orangnya? Semuanya di sini juga?”

“Kecuali yang di makam,” kata nenek Harrow.

Gadis itu memandanginya. Ia bertanya siapa. Dua anak, seorang bayi, dan seorang laki-laki yang berjalan ke arah timur untuk mencari gerobak itu dan ditemukan di parit. Ia mendengarkan dengan sungguh-sungguh; ia bertanya umur mereka. Pemuja yang berjalan di sampingnya mengangguk-angguk dengan air mata di pipi. Sesudahnya Sella banyak memikirkan air mata itu. Air mata itu sungguhan.

“Kapan gerobaknya seharusnya sampai?” tanya gadis itu.

“Dua belas hari sesudah gencatan, Nona. Itu yang tertulis.”

“Dan tidak ada yang datang menjelaskan.”

“Tidak ada.”

“Buruk sekali,” kata gadis itu, dengan suara orang yang menemukan debu di atas lemari. Untuk sesaat ia tampak lebih marah kepada gerobak itu daripada kepada mereka. “Kalau aku yang mengurusnya, orang yang membalik dua lembar itu sudah tidak punya jari untuk membalik yang ketiga.”

Tidak ada yang tahu apakah itu lelucon. Beberapa orang tertawa untuk berjaga-jaga.

“Enam puluh lima orang,” kata gadis itu kemudian. “Kalau hitungan saya benar.”

Kepala desa menghitung di dalam kepalanya, dan mengaku itu benar.

“Dan siapa di antara kalian yang paling pandai bercerita?”

Pertanyaan itu begitu tidak disangka-sangka, dan begitu menyenangkan, sampai semua orang menjawab bersamaan. Mereka semua menunjuk. Ibunya menunjuk juga, dengan sendok, dan dengan kebanggaan yang bertahun-tahun disembunyikannya dengan baik. Seseorang mendorong Sella dari belakang, dan ia tersandung ke depan, dengan pipi panas.

“Kamu?” kata gadis itu.

“Kata orang, Nona.”

“Mulai dari mana kamu biasanya?”

“Dari hal yang kecil,” kata Sella. “Kalau mulai dari yang besar, orang sudah pasang wajah.”

“Dan mereka percaya?”

“Mereka tidak perlu percaya. Mereka cuma perlu melihat.” Ia sudah lupa takut. Tidak pernah ada orang yang menanyakan ini kepadanya, seakan itu sebuah pekerjaan. “Kalau saya bilang ada seribu orang mati, tidak ada yang berhenti mengunyah. Kalau saya bilang ada satu sepatu di jalan, dan sepatunya masih hangat, mereka taruh sendoknya.”

Gadis itu menatapnya cukup lama. Matanya, dari dekat, tidak seperti api. Lebih seperti sesuatu yang dilihat lewat kelopak yang tertutup, kalau orang menghadap ke matahari.

“Bagus,” katanya. “Berdirilah di situ.”

* * *

Mereka menurunkan karung-karung itu dan membuka satu. Orang-orang mengantre untuk mencelupkan tangan. Gandumnya begitu gemuk dan begitu kering sehingga berbunyi. Matahari turun di belakang atap-atap. Lampu-lampu dinyalakan, seruling itu mulai lagi, dan ayah Sella sedang menjelaskan kepada seorang pemuja cara menahan kantuk di belakang bajak.

Lampu di dekat sumur yang pertama. Nyalanya merebahkan diri, seperti telinga kuda. Kemudian yang di pintu kedai. Kemudian semuanya, ke arah yang sama.

Seruling itu diam.

Sella mengira orang lain sudah mulai bernyanyi. Suaranya rendah, agak serak, dan tidak keras. Itu lagu untuk anak kecil. Sella tidak mengenalnya, padahal ia mengenal semua lagu. *Tidurlah, gandum kecil, malam belum tua.* Gadis itu berjalan perlahan di antara mereka, dengan tangan terulur sedikit di kedua sisinya, seperti berjalan di antara batang jelai. Ujung jarinya menyentuh orang yang dilewatinya di bahu, di rambut, di pipi. Bau madu ada di mana-mana. Di belakang suaranya ada suara-suara lain, anak-anak, sepasukan kecil, dan salah satunya tertinggal.

Nenek Harrow duduk di tepi sumur. Ia tersenyum. Ia membetulkan letak kerudungnya, seperti kalau ia hendak tidur sebentar sesudah makan siang.

“Nek?” kata Sella pelan.

Bapa Tuck duduk bersandar pada roda gerobak. Joan Pask, dengan bayinya yang sudah dikembalikan. Kepala desa melipat topinya menjadi bantal. Tidak ada yang jatuh. Mereka semua duduk, dengan hati-hati, seorang demi seorang, dan menggeser badan supaya orang di sebelahnya kebagian tempat. Pada bait yang terakhir bibir mereka mulai bergerak. Mula-mula Sella mengira mereka ikut menyanyi.

*Tidurlah, gandum kecil, jangan takut gelap,*

*berikan namamu, lalu terlelap.*

“Agnes Harrow,” kata nenek Harrow, dengan suara mengantuk dan patuh.

“Tuck Weller,” kata Bapa Tuck.

“Joan,” kata Joan Pask, “Joan Pask,” dan sesudah itu, dengan lembut, sebab yang satu itu belum bisa bicara, “Kit Pask.”

Sella berlari.

Ia berlari kepada ibunya. Ibunya duduk di atas palungan, dengan sendok kayu di pangkuan. “Ibu, bangun. *Bu*.” Ia mengguncangnya. Kepala ibunya terkulai, lalu kembali, dan wajahnya begitu tenang; Sella belum pernah melihatnya tanpa kerut di antara alis itu. “Edda Marrin,” gumam ibunya. Sella menampar ibunya. Ia mencintai ibunya, dan ia menamparnya dengan sekuat tenaga. Sebuah bekas merah muncul di pipi itu, perlahan-lahan memudar, dan tidak ada yang datang menggantikannya.

Ayahnya sudah tidak bersuara lagi. Tadi malam laki-laki itu memperbaiki pintu kandang sambil bersiul, dan pintu itu masih miring. Sella berlari ke rumah Weller, ke rumah tukang roda, karena mungkin ada yang di dalam, ada yang tidak mendengar.

Wilf Gant tua *tuli*. Sudah enam tahun orang harus menulis di papan untuknya. Sella menemukannya di ranjang dengan tangan terlipat, dan bibir yang masih menyelesaikan huruf terakhir namanya. Jadi telinga tidak ada hubungannya. Lagu itu tidak masuk lewat telinga.

Ia menuangkan seember air ke atas anak-anak Pask. Ia berteriak. Ia menarik tali lonceng kapel sampai telapak tangannya terkelupas. Lonceng itu berdentang ke segala arah, burung-burung naik dari ladang, dan hanya burung-burung itu yang bangun.

Anjing-anjing berbaring di antara kaki tuan mereka. Lampu-lampu itu masih rebah.

Bram ada di bawah meja kedai, tempat ia selalu bersembunyi kalau permainan belum selesai. Saringan itu masih di kepalanya.

“Sel,” katanya. Matanya setengah terbuka. “Aku ngantuk.”

“Jangan. *Jangan*, Bram. Lihat aku. Cerita apa? Kamu mau cerita apa? Yang beruang? Aku ceritakan yang beruang, sampai habis, aku janji tidak kupotong. Pada suatu hari—”

“Bram Marrin,” kata Bram.

Sella menggendongnya. Ia menggendongnya ke luar, ke udara, ke jalan, dan terus berjalan sambil menceritakan yang beruang itu kepadanya dari awal, dengan semua suaranya, tanpa memotong apa-apa. Bram makin lama makin berat. Ketika beruang itu akhirnya menemukan madu, tidak ada yang tertawa di bagian yang biasanya.

Sella duduk di tengah jalan dengan adiknya di pangkuan, dan lagu itu berhenti.

* * *

Sepatu abu-abu itu datang dan berdiri di depannya. Di gesper yang kiri, daun peraknya patah separuh.

“Mereka cuma tidur,” kata gadis itu. Suaranya agak lelah. “Tidak ada yang sakit. Tidak ada yang tahu. Tidak banyak orang yang seberuntung itu. Aku tidak.”

Sella mendongak. Ia mencoba mengucapkan sesuatu, dan yang keluar tidak mempunyai bentuk.

“Kalian diampuni,” kata gadis itu. Ia kedengaran seperti menerangkan pasal yang rumit kepada anak yang cerdas. “Itu bagus. Dia baik. Tetapi ampun itu cuma mengajari mereka mencoba lagi. Di sana,” ia menunjuk ke barat, ke arah pesisir, dengan dagu, “masih ada sebelas desa yang menahan gerobak. Mereka juga akan diampuni, juga yang sesudahnya, dan suatu hari ada yang memakai sesuatu yang lebih tajam daripada garpu lobak, dan mengenainya. Aku tidak mau.”

Ia berjongkok. Tangannya bergerak, seolah hendak menyisihkan rambut dari mata Bram. Ia tidak jadi. “Jadi harus ada satu orang yang pergi ke sana dan menceritakannya. Ceritakan dengan baik. Mulailah dari yang kecil.”

“Kenapa aku?”

“Mereka semua menunjukmu,” kata gadis itu. “Bukan aku yang memilih.”

Kemudian ia berdiri, membersihkan debu dari roknya, dan pergi mengurus gandum itu.

Mereka memuatnya kembali. Ketiga gerobak itu semuanya; bahkan karung yang sudah dibuka itu mereka jahit lagi. Sella melihatnya dari jalan. Ia tidak bergerak, sebab Bram di pangkuannya.

Para pemuja bekerja dengan suara rendah, seperti orang di kamar orang sakit. Mereka membaringkan orang-orang itu dengan rapi. Mereka membungkuk di atas setiap orang. Ada bunyi kecil, bunyi logam pada sesuatu yang keras, berulang-ulang, di seluruh alun-alun, dan Sella tidak bisa melihat dari mana asalnya. Mereka menyenandungkan sesuatu. Perempuan dengan lengan kemerahan itu mengusap dahi Joan Pask sebelum mulai.

Sesudahnya karung-karung kecil dimuat ke gerobak yang terakhir, hanya beberapa, tidak lebih besar daripada karung kacang. Dua orang laki-laki diperlukan untuk mengangkat setiap karung.

Di jalan yang menuju ke timur, ke Aurelyth, mereka menancapkan dua tiang dan menggantungkan kain hitam di antaranya. Seseorang menulis di papan dengan kapur. Dari tempatnya Sella bisa membacanya, meskipun terbalik.

*WABAH.*

Jalan ke barat mereka biarkan terbuka.

Sella menunggu sampai roda yang terakhir tidak terdengar. Bulan naik. Ia membawa Bram ke rumah, dan membaringkannya di antara ibu dan ayahnya. Butuh waktu berjam-jam, karena ayahnya laki-laki besar. Ia tidak menutup mulut siapa-siapa. Ia melihat dari mana bunyi logam tadi berasal. Ia melihatnya sekali. Ia menaruh kain di wajah mereka, berjalan ke luar, dan berpegangan pada pagar sampai pagar itu berhenti bergerak.

Di atas meja dapur masih ada mangkuk dari pagi tadi, bertumpuk, menunggu dicuci. Ibunya selalu berkata bahwa rumah yang ditinggal dengan mangkuk kotor akan mendapat tamu buruk. Sella mencucinya. Ia mengeringkannya satu per satu dan menaruhnya di rak, yang besar di belakang, yang kecil di depan. Mangkuk Bram sompek di pinggir, sebab pernah dipakai sebagai topi baja. Yang itu ia masukkan ke dalam buntalannya.

Akhir ceritanya sudah ada. Ia tahu persis bagaimana menceritakannya. Ia bisa membuat sebelas desa menggigil; ia bisa membuat orang membakar busur mereka sendiri, dan terbangun di malam hari selama dua puluh tahun. Memang ia sepandai itu. Dan gadis yang memintanya akan mendapat tepat apa yang dimauinya.

Dari hal yang kecil.

“Agnes Harrow,” kata Sella keras-keras. Suaranya pecah. Ia mencoba lagi. “Agnes Harrow. Dia membuat kaus kaki yang terlalu panjang, dan bilang nanti juga kamu tumbuh. Tuck Weller. Garpu itu untuk lobak.”

Ia tidak akan ke barat. Ia mengambil roti dari meja, pisau, dan selimut Bram. Lewat ladang orang tidak perlu melewati tiang-tiang itu, asal mau basah sampai ke pinggang. Di sebelah selatan ada rawa. Rawa itu besar, dan tidak ada orang waras yang melewatinya; di baliknya, entah berapa minggu berjalan kaki, ada sebuah kota, dan di kota itu ada perempuan yang menulis *itu salahku* kepada desa yang belum pernah dilihatnya.

Bisa jadi ratu itu berbohong. Bisa jadi ia yang menyuruh gadis itu. Sella ingin melihat wajahnya ketika mendengar nama-nama itu. Sesudah itu ia akan tahu.

“Joan Pask,” katanya, dan memanjat pagar. “Kit Pask, empat bulan. Dia baru bisa tertawa hari ini. Edda Marrin.” Lumpur masuk ke sepatunya. “Edda Marrin. Dia bangga padaku dan mengira aku tidak tahu.”

Enam puluh empat. Ia mengulanginya dari awal di setiap pagar, supaya tidak ada yang jatuh. Di belakangnya desa itu gelap dan rapi, dan di depannya, jauh di balik rawa, di kota yang tidak dikenalnya, orang sedang menggantung bendera untuk sebuah pesta.`
},
{
  id: "b25", label: "Bab 25", title: "Pesta Panen",
  scene: "assets/images/scenes/s25.webp", mood: "gold", ambient: ["wind"], music: "theme",
  text: `*Agnes Harrow, dari Dunmarrow. Merajut kaus kaki yang selalu kepanjangan, dan berkata nanti juga kakinya menyusul.*

Baris yang pertama butuh sepuluh detik untuk dibaca, dan yang kedua lima.

Isaura membacanya dari atas gerobak yang bunganya mulai layu, di tengah Ladang Hollin, dan suaranya harus melewati lebih banyak orang daripada yang pernah ia lihat di satu tempat. Mereka duduk di ikatan-ikatan jerami dan berdiri di sela-selanya, sampai ke pohon-pohon di tepi sungai. Di belakang mereka gandum yang belum dipotong setinggi dada, begitu berat sehingga batangnya melengkung. Belum pernah ada panen seperti ini. Para kakek sudah berhenti berpura-pura mengingat yang lebih baik.

“*Bila tiga musim tanah menolak memberi, kembalikanlah kepadanya yang paling mahal*,” ia membaca. “*Mahkota dan tunasnya.*”

Ia berhenti di situ supaya mereka bisa mendengarnya. Di deretan paling depan, Wren sedang mengajari Tuan Untung melihat keramaian.

“Itu saja,” kata Isaura. “Itu hukumnya. Empat ratus tahun, dan tidak ada seorang raja pun yang membacakan baris kedua kepada kalian. Aku juga baru mendengarnya ketika pisaunya sudah turun. Kemarin, di ruang sidang, aku membacakannya kepada Dewan Lumbung, dan aku bertanya siapa yang mau mempertahankannya.” Ia melihat Hesper Lorne di antara para bangsawan, tegak.

Kemarin pamannya berdiri di dekat pintu ruang itu, di antara dua penjaga, sebab Isaura sudah berjanji bahwa pamannya akan mendengarnya. Ketika Isaura sampai pada kata *tunasnya*, Cassian menutup wajah dengan kedua telapaknya. Hesper Lorne melihat itu. Perempuan tua itu mengetukkan tongkat, berkata bahwa ia tidak menarik suaranya, lalu berkata bahwa seseorang sebaiknya memberi laki-laki itu kursi.

“Tidak ada tangan yang naik. Jadi, atas nama mahkota yang menulisnya, dengan mulut yang seharusnya mati karenanya, aku mencabutnya. Kedua-duanya. Tidak akan ada seorang ratu lagi di atas batu itu, dan tidak akan ada seorang anak.”

Ia merobeknya. Kulit anak sapi tidak mudah robek, dan ia harus menginjak ujungnya. Beberapa orang tertawa. Kemudian perkamen itu menyerah dengan bunyi robek yang panjang, dan suara yang naik dari ladang itu mengangkat burung-burung dari seluruh lembah.

Di dekat lumbung berdiri para bruder Ordo Sabit, kira-kira tiga puluh, dengan jubah kelabu. Separuh dari mereka berbalik dan berjalan pergi tanpa menundukkan kepala. Seorang dari mereka tidak pergi. Wajahnya panjang, matanya bengkak, dan ia memanjat pagar.

“Lihat matanya!” teriaknya. “Kalian semua, lihat! Nenek kalian sudah memberi tahu kalian warna itu warna apa! Kalian kira siapa yang—”

“Dia kehilangan pekerjaan!” seru seseorang.

“Beri dia sabit! Yang tumpul!”

Gelombang tawa itu ramah dan kenyang. Seorang gadis melempar roti kepadanya, bukan untuk menyakiti. Roti itu mengenai dadanya dan jatuh ke jerami, dan bruder itu memandangi roti di dekat kakinya dengan ngeri, lalu mundur, seolah itu ular.

Perempuan bergaun hitam di sebelah gerobak itu menjilat garam dari ibu jarinya.

* * *

“Bagus tadi,” kata Adela Orsolan. “Yang menginjak itu.”

Dari Adela, itu sebuah pidato. Ia sudah mengangguk ketika perkamen itu robek, satu kali, pendek, dan wajahnya sesudah itu wajah orang yang menurunkan sesuatu yang berat dan belum tahu apa yang harus dilakukan dengan tangannya. Mereka berdiri di dekat meja-meja panjang. Tong-tong dibuka. Bau roti menutupi ladang itu.

“Kamu dapat hukummu,” kata Isaura. “Aku dapat gandummu. Kita masih saling membenci?”

“Aku pikirkan dulu.” Mata Adela mengikuti Wren di antara orang banyak. “Ada kabar dari keluarga Thale?”

“Tidak ada. Anaknya masih belum bicara. Kenapa?”

“Kudengar kapalnya tidak pernah sampai ke pelabuhan mana pun.” Adela mengambil sebuah apel, memutarnya, dan menaruhnya kembali. “Tidak apa-apa. Orang suka bergosip. Bir ini dari mana?”

Isaura mencatatnya. Ia mencatat bahwa kalimat yang terakhir terlalu cepat. Tetapi seorang kakek sudah menarik tangannya untuk menciumnya, sesudah kakek itu cucunya, dan sesudah itu ada tarian yang harus dibuka. Orang yang selama setahun membacakan daftar kematian kepadanya sekarang membacakan daftar takaran, dengan suara yang tidak bisa dijaganya tetap rata. Oswin memakai karangan jerami di kepala. Seseorang pasti memasangnya, dan Oswin pasti tidak tahu.

“Dua kali lipat dari tahun terbaik,” katanya. “Ladang ini saja *empat* kali. Hamba sudah menghitungnya tiga kali, Yang Mulia. Angkanya tidak mau turun.”

Ia menunjuk dengan pena ke arah sungai. Di sana, sampai pertengahan musim semi, orang masih mengupas kulit pohon untuk dimasak. Pohon-pohon itu masih berdiri, telanjang setinggi jangkauan tangan, dan di antara batang-batangnya yang putih anak-anak kecil sekarang berkejaran dengan mulut penuh. Tidak ada yang menengok ke pohon itu. Isaura juga hanya menengok sebentar.

“Kamu kedengaran cemas.”

“Hamba selalu cemas kalau dibayar lebih,” kata Oswin. Ia memandangi lembarannya. “Ada yang ingin hamba tunjukkan kepada Yang Mulia, kalau ada waktu. Bukan hari ini.”

“Bukan hari ini,” kata Isaura, dan mencium pipinya, dan karangan jerami itu miring.

Di dekat tong yang ketiga, seorang laki-laki pincang sedang menari dengan seorang tukang roti. Ia menari dengan sangat buruk. Nell Arden tertawa begitu keras sampai sendok kayu lepas dari sanggulnya, dan laki-laki itu memungutnya dan mengembalikannya sambil membungkuk. Isaura melihat bibir perempuan itu bergerak. *Nama yang bagus.* Lagu selesai. Nell mengipasi wajahnya dengan celemek, dan ketika menoleh lagi, ia sudah memandang melewati bahu Joss, dengan ramah, mencari orang yang tadi menari dengannya.

Joss menangkap mata Isaura dari seberang ladang. Ia menunjukkan sepuluh jari, lalu dua. Dua belas detik. Rekor baru.

Isaura menemukan Ysolde di ujung meja, di bawah sehelai kain peneduh. Di sekelilingnya ada tempat kosong yang bundar, selebar tiga langkah, dan di luar bundaran itu orang-orang berlutut.

“Sudah berapa lama mereka begitu?” tanya Isaura.

“Sejak roti pertama.”

“Suruh mereka berdiri. Mereka mau makan.”

“Mereka boleh berdiri kapan saja,” kata Ysolde. Ia duduk dengan punggung lurus di atas bangku kayu, dengan satu tangan di lengan kursi yang tidak ada. “Tidak ada yang mau. Kamu perhatikan?” Baru sesudah itu ia mengangkat dua jari, dan seluruh bundaran itu bangkit, dengan enggan, sambil berterima kasih. Ysolde mengikuti mereka dengan mata sampai yang terakhir tegak.

“Dunmarrow?” tanya Isaura. Sudah sejak pagi ia ingin menanyakannya. “Kamu belum cerita.”

“Gandumnya sudah sampai,” kata Ysolde. “Aku sendiri yang membuka karungnya.”

“Mereka mau menerimanya? Mereka tidak marah?”

“Desanya tenang sekali.”

Bahu Isaura turun satu jari. Ia sudah menulis surat itu empat kali. Ia ingat bahwa yang terakhir ia tulis dengan tangannya sendiri, tanpa juru tulis, dan bahwa ia ragu-ragu di bagian tentang sup. “Kamu melakukannya dengan baik,” katanya.

Ysolde menengadah kepadanya, dengan separuh wajahnya di dalam bayangan. Pujian selalu membuatnya diam sebentar.

“Iya,” katanya.

* * *

Adat menyuruh ratu makan lebih dulu.

Roti yang pertama itu besar dan bulat, dan di atasnya ada bulir yang dibentuk dari adonan. Semua orang menunggu. Isaura memecahnya. Uap keluar, dan di dalamnya roti itu putih, sungguh-sungguh putih, dan lembut seperti bagian dalam pergelangan tangan. Ia menggigitnya, dan rasanya menyentuh setiap hari dari tiga tahun itu satu demi satu, kulit kayu, abu, jelai basah. Ia mengunyah dengan mata terpejam, dan ketika membukanya, seluruh ladang itu kabur.

“Enak,” katanya. Suaranya pecah, dan mereka bersorak untuk itu.

Sesudah itu semua orang makan. Bunyinya seperti hujan.

“Rotiku ada batunya,” kata Wren.

Ia mengeluarkannya dari pipi dengan dua jari dan memeriksanya di cahaya. Benda itu kecil dan putih kekuningan. “Kecil sekali. Boleh buat koleksi?”

“Kerikil dari penggilingan,” kata Isaura. “Jangan ditelan.”

Ysolde mengulurkan tangan melintasi meja dan mengambilnya dari jari anak itu, tanpa tergesa, dan menjentikkannya ke dalam jerami. “Yang itu jelek,” katanya. “Nanti kucarikan yang lebih bagus.”

Wren hendak memprotes, tetapi sudah ada kue. Di seberangnya, di ujung meja yang paling jauh, duduk Emeric Thale. Seseorang menaruh sup di depannya, sup daun bawang. Ia tidak memegang sendoknya. Kedua tangannya ada di bawah meja, dan ia memandang ke mangkuk itu dengan wajah yang sama sekali tidak berisi apa-apa. Di antara dia dan Ysolde ada empat puluh orang. Ketika Ysolde pindah tempat duduk untuk menghindari matahari, anak itu pindah juga, ke sisi yang lain, sehingga jaraknya tetap. Ia bahkan tidak menengok untuk mengukurnya.

Isaura melihatnya. Ia melihatnya dengan jelas, seperti orang melihat pintu lemari yang terbuka sedikit dalam perjalanan ke tempat lain. *Besok kutanya*, pikirnya. Kemudian musik mulai. Ia menyingkirkan pikiran itu, dan mendengar dirinya menyingkirkannya.

* * *

Lampu-lampu sudah digantung di pohon ketika para pemuja maju.

Sekarang jumlah mereka ratusan. Mereka menyebut diri Anak-Anak Panen, dan mereka memakai sehelai jerami yang diikat di pergelangan. Isaura mengenal banyak di antara mereka. Mereka pernah tidur di lerengnya. Ibu yang makan jelai mentah itu ada di sana, dengan pipi yang bulat sekarang, dan di pelukannya ada seorang bayi yang waktu itu belum lahir.

Ibu itu masuk ke dalam bundaran kosong, tempat tidak ada orang lain yang berani masuk. Wajahnya bersinar. Ia berlutut, dan mengangkat bayinya dengan kedua tangan, tinggi-tinggi.

“Untuk Nona,” katanya. “Untuk tahun depan.”

Ada saat ketika orang bisa menganggapnya sebuah pemberkatan. Orang memang membawa bayi kepada ratu supaya dicium. Isaura sudah setengah tersenyum. Lalu ia melihat tangan ibu itu, yang tidak menunggu untuk menerima kembali. Kedua lengan itu terulur lurus, dan siap untuk kosong.

Ysolde melihat bayi itu, lalu melihat ibunya.

“Untuk apa?” tanyanya. Ia kedengaran benar-benar ingin tahu.

“Untuk apa saja yang Nona perlukan.”

Di belakangnya seorang laki-laki sudah maju dengan seorang anak perempuan di bahu. Kemudian seorang perempuan muda. Kemudian empat, sepuluh, sebaris panjang, dengan bayi dalam kain bedung dan anak-anak kecil bermahkota jerami, dan semuanya, semuanya, dengan wajah bahagia. Tidak ada yang menangis selain anak-anak itu. Mereka lelah dan lapar, lampu-lampunya terlalu terang, dan satu yang menangis membuat yang di sebelahnya menangis, sampai seluruh ladang penuh dengan tangis yang marah dan kecil.

Ysolde mengulurkan tangan dan mengambil bayi yang pertama.

Ia menggendongnya dengan benar. Itu yang membuat tengkuk Isaura dingin; sebelah tangannya langsung menemukan kepala itu. Ia menimbangnya sedikit. Ia menunduk, rambut hitamnya jatuh ke depan, dan ia bersenandung. Hanya dua nada, naik, turun.

Semua bayi di ladang itu berhenti menangis.

Mereka berhenti bersamaan, di tengah tarikan. Tidak ada yang tertidur. Mereka berbaring di dalam pelukan orang tua mereka dengan mata terbuka, puluhan pasang mata, basah dan tenang, dan semuanya menghadap ke arah yang sama. Nyala di pohon-pohon merunduk.

“Oh,” kata orang banyak, dengan takjub.

Isaura sudah berjalan. Ia tidak ingat mulai berjalan. *Bergerak dulu*, kata tubuhnya, *dan takutnya nanti*. Ia melangkah masuk ke dalam bundaran itu, dan menaruh tangannya di bawah kepala bayi itu, di atas tangan Ysolde.

“Berikan,” katanya.

Mata merah itu naik kepadanya. Sesaat tangan yang di bawah tangannya itu tidak melepaskan. Tidak mencengkeram; hanya belum.

“*Berikan*, Ysolde.”

Bayi itu lebih berat daripada yang ia kira. Hangat, dan basah di bagian bawah. Isaura menaruhnya di bahunya, dan merasakan jantung kecil itu berlari di balik kain. Ia berputar ke ibu itu.

“Siapa namanya?” tanyanya.

Perempuan itu berkedip. “Yang Mulia?”

“Namanya. Dia punya nama.”

“Nan,” kata ibu itu. “Dari … dari nama ibu saya.”

“Nan suka apa?”

Lama tidak ada jawaban. Sesuatu di wajah yang bersinar itu mulai bergerak, seperti wajah anak yang dibangunkan di tengah perjalanan. “Dia suka ditiup,” katanya. “Perutnya. Kalau ditiup dia—” Dagunya bergetar. Ia melihat kedua lengannya yang masih terulur, dan rupanya baru sekarang melihat bahwa lengan itu kosong.

Isaura menaruh Nan di sana dan menutupkan tangan ibu itu di sekelilingnya, dan tidak melepaskannya sampai merasakan tangan itu menggenggam.

“Bawa Nan ke rumah,” katanya. “Tiup perutnya.”

Ada bisik-bisik di belakangnya. Seorang pemuja tua berkata, tidak dengan marah, bahwa Yang Mulia menolak persembahan, dan bahwa tanah mendengar. Isaura menoleh kepadanya. Ia mengenal laki-laki itu. Dialah yang pertama berlutut di pagar pondok, dengan lutut yang buruk, dan menempelkan dahi ke tanah.

“Bapak punya cucu,” kata Isaura.

“Tiga, Yang Mulia. Dua meninggal di musim dingin yang kedua.” Matanya jernih. “Yang ketiga ini hidup karena Nona. Jadi dia milik Nona. Itu adil.”

“Dia milik dirinya sendiri,” kata Isaura. “Mana dia?”

Laki-laki itu menunjuk dengan enggan.

Lalu anak yang berikutnya. Isaura mengerjakannya satu per satu, seluruh barisan itu. *Siapa namanya. Suka apa.* Robin, yang suka tutup panci. Dua anak bernama Margery. Seorang anak laki-laki berumur empat tahun yang bisa menjawab sendiri, dan yang menjelaskan bahwa ia suka ibunya; ibunya mengeluarkan bunyi pendek, memeluknya, lalu lari.

Tidak semuanya begitu. Beberapa menerima anak mereka kembali dengan mulut kecewa. Seorang laki-laki berkata dengan sabar bahwa Yang Mulia mungkin tidak mengerti, mereka *mau*. Anaknya sedang bermain di dekat kakinya. Isaura menanyakan namanya, dan laki-laki itu harus memikirkannya sebentar.

Yang paling lama seorang gadis yang belum genap dua puluh tahun, dengan bayi yang masih merah. Ia tidak mau mengatakan namanya, karena bayi itu belum diberi nama; ia mengira tidak perlu, katanya, kalau toh akan dipersembahkan.

Isaura duduk di jerami di sampingnya. Mereka mencoba beberapa nama. Bayi itu bersin pada nama yang keempat, dan mereka berdua menganggapnya sebagai jawaban, dan gadis itu tertawa, kemudian ketakutan mendengar tawanya sendiri.

Di luar bundaran itu Ysolde menonton, dengan tangan terlipat dan kepala miring, seperti orang yang menonton permainan dari negeri lain dan mencoba menebak aturannya.

Seluruhnya empat puluh tiga anak. Ketika yang terakhir sudah dikembalikan, musik tidak mulai lagi, dan orang mengambil lampu dari pohon satu demi satu. Lutut Isaura bergetar. Ia haus sekali.

* * *

“Mereka menawarkan,” kata Ysolde. “Aku tidak meminta.”

Mereka duduk berhadapan di dalam kereta. Wren tertidur dengan kepala di pangkuan Isaura dan gula di pipi. Di luar jendela, ladang-ladang lewat, pucat di bawah bulan, dan masih ada yang bernyanyi di kejauhan.

“Aku tahu,” kata Isaura.

“Kamu lihat betapa mudahnya?” Ysolde mencondongkan tubuh ke depan. Sudah lama Isaura tidak melihatnya seperti ini; ia waspada seluruhnya. “Tidak ada yang memaksa mereka. Tidak ada pisau, tidak ada imam. Mereka makan satu kali sampai kenyang, dan mereka datang sendiri, dan *mengucapkan terima kasih*. Paman menyembunyikan baris kedua itu karena mengira rakyat akan marah. Dia salah. Mereka akan antre. Kamu baru saja mencabut hukum itu, dan sebelum makan malam mereka sudah membuat yang baru.”

Kedengarannya hampir sayang. “Kamu masih mengira hukum itu datang dari mahkota.”

Isaura memandangi telapak tangannya. Masih ada bekas basah dari popok seorang anak di sana. Ia ingin membantahnya. Ia mencari orang di ladang itu yang berteriak *jangan*, di antara ribuan orang, mengingat wajah-wajah itu sebaris demi sebaris, dan hanya menemukan seorang bruder di atas pagar. Mereka melemparinya dengan roti.

“Apa yang akan kamu lakukan dengannya?” tanyanya. “Bayi itu. Kalau aku tidak datang.”

Ysolde tidak menjawab. Untuk beberapa lama yang terdengar hanya roda.

“Itu bukan pertanyaan yang sulit,” kata Isaura. “Orang menyerahkan bayi kepadamu. Kamu bilang, *tidak, terima kasih*.”

“Kamu mengucapkannya empat puluh tiga kali. Kelihatannya melelahkan.” Ysolde bersandar ke belakang, dan wajahnya masuk ke dalam gelap, sehingga yang kelihatan tinggal matanya.

“Aku belum memutuskan,” katanya.

Sesudah itu mereka tidak bicara lagi. Dingin naik dari lantai kereta, melewati sol sepatu Isaura, ke pergelangan kaki, ke lutut. Ia menarik selimut Wren supaya anak itu tertutup, dan mendengar giginya sendiri berbunyi. Aneh; malam itu tidak begitu dingin. Di seberangnya Ysolde memeluk kedua lengannya, dengan alis berkerut, dan melihat kepadanya.

“Kenapa kamu menggigil?” tanyanya.

“Aku tidak menggigil.”

Di gerbang Isaura memberikan Wren kepada seorang pelayan. Ia mengucapkan selamat malam kepada para penjaga, masing-masing dengan namanya. Tangga istana itu dua puluh dua anak tangga, dan ia sudah menaikinya sepanjang hidup. Pada yang kesembilan lampu-lampu di atas itu menjadi sangat besar dan sangat jauh.

*Lucu*, pikirnya.

Ia mendengar sepatu berlari. Ia mendengar namanya, bukan gelarnya, diteriakkan oleh orang yang tidak pernah berteriak. Lalu anak tangga itu naik untuk menemuinya.`
},
{
  id: "b26", label: "Bab 26", title: "Tiga Malam",
  scene: "assets/images/scenes/s26.webp", mood: "night", ambient: ["night", "rain"], music: "theme",
  text: `*Tuck Weller, dari Dunmarrow. Hanya pernah berperang melawan lobak, dan lobaknya sering menang.*

Ada orang yang menaruh batu di atas dadanya, dan ada orang lain yang bertengkar di dekat batu itu.

“Darahnya panas,” kata suara yang tua. “Sudah tiga musim beliau kurang makan, Nona, dan sepanjang malam beliau memegang anak orang. Penyakit ini berjalan dari gang ke gang sejak minggu lalu. Kebanyakan sembuh.”

“Kebanyakan,” kata suara yang satu lagi.

“Hamba sudah memberinya semua yang ada. Sekarang tinggal menunggu.”

“Menunggu apa?”

“Siapa yang lebih kuat, beliau atau penyakitnya.”

“Keluar,” kata suara yang satu lagi.

Pintu. Isaura membuka mata, dan ternyata itu pekerjaan yang berat. Kamarnya sendiri. Langit-langitnya terlalu dekat. Setiap lilin di ruangan itu mempunyai pinggiran berbulu, dan semuanya membungkuk ke arah yang sama, ke kaki ranjang, tempat Ysolde berdiri dengan kedua tangan mencengkeram papan. Buku-buku jarinya putih.

“Kamu dengar itu?” kata Ysolde. “*Menunggu*. Untuk itu dia dibayar.”

“Haus,” kata Isaura.

Ia mendapat air. Sebagian besar masuk ke lehernya. Tangan yang memegang cangkir itu gemetar dan panas, dan Isaura memikirkannya dengan susah payah sebelum ingat kenapa.

“Kamu juga,” katanya.

“Aku tidak apa-apa. Dengar.” Ysolde duduk di pinggir ranjang. Suaranya turun, cepat dan masuk akal. Isaura mengenal suara itu. “Itu penyakit biasa. Tidak ada orangnya, jadi tidak bisa kutakut-takuti. Tetapi bisa kupindahkan. Ada seorang laki-laki di penjara kota yang membunuh istrinya. Dia akan digantung juga. Tidak perlu yang bagus. Beri aku seperempat jam.”

Batu itu bergerak ketika Isaura menarik napas.

“Tidak,” katanya.

“Kamu belum mendengar namanya. Aku sudah menanyakan namanya. Aku *memberitahumu*.”

“Tidak.”

“Dia *membunuh istrinya*.”

“Tidak dia. Tidak siapa pun.” Ruangan itu berputar perlahan dan ia menunggu sampai berhenti. Ia mencari tangan Ysolde di atas selimut, meleset, lalu menemukannya. “Bersumpahlah. Kalau aku tidur, dan kamu melakukannya, aku akan bangun dan tahu. Aku akan tahu dari kulitku sendiri. Aku tidak akan pernah lagi makan sesuatu yang kamu masak.”

“Kamu memang tidak pernah *mau* makan yang—”

“Bersumpahlah, Ysolde.”

Isaura tidak tahu berapa lama. Demam itu datang dan pergi, dan setiap kali surut Ysolde masih di sana, dengan rahang terkatup, menatapnya seakan ia kunci yang patah di dalam lubangnya.

“Kalau kamu mati,” kata Ysolde akhirnya, “aku ikut mati. Kamu ingat bagian itu?”

“Ingat.”

“Jadi kamu menyuruhku duduk di sini dan tidak melakukan apa-apa.”

“Aku menyuruhmu melakukan yang dilakukan orang lain,” kata Isaura.

Mata merah itu bergerak ke baskom, ke kain, ke lipatan-lipatan linen yang ditinggalkan si tabib. Isaura belum pernah melihat Ysolde takut kepada kain.

“Aku bersumpah,” kata Ysolde, dan menyebut namanya, dan semua lilin tersentak.

* * *

Malam yang pertama berisi air.

Kain di dahinya terlalu basah. Air mengalir masuk ke telinga, ke tengkuk, ke bantal, dan sebentar kemudian ia berbaring di sebuah danau kecil, dan sebuah suara yang marah berkata, “Kenapa jadi begini?” Kain itu diangkat, dicelupkan, dan ditaruh kembali, masih meneteskan air.

“Peras,” gumam Isaura.

“Apanya?”

“Kainnya. Peras.”

Hening. Kemudian bunyi air yang banyak sekali jatuh ke dalam baskom. “Orang tidak bilang,” kata Ysolde.

Di antara dua gelombang panas Isaura mendengar pintu dibuka dan ditutup. Suara Wren terdengar di dekat lantai, berbisik dengan bisikan yang bisa didengar sampai ke kandang. Kakinya juga dingin tidak? Kalau kakinya dingin kasih batu hangat. Dibungkus dulu. Dibungkus, Kak Merah, nanti kebakar. Ibuku begitu. Terus dinyanyikan, tapi jangan lagu yang sedih. Terus kasih Tuan Untung.

“Untuk apa?”

“Dilihat saja,” kata Wren.

Untuk beberapa lama ada seekor katak di atas meja di samping ranjang. Katak itu memandang Isaura dengan sangat serius. Mungkin itu bagian yang tidak nyata. Batu yang hangat itu nyata; batu itu ada di bawah telapak kakinya, dibungkus kain yang mahal sekali.

Isaura bangun dan ruangan itu kosong. Ia bangun lagi dan Ysolde sedang mondar-mandir, dengan selembar kertas, membacanya dengan curiga, seakan itu perjanjian dengan negara yang pernah menipunya.

“Perempuan roti itu bilang kaldu ayam,” katanya, ketika melihat mata Isaura terbuka. “*Bukan supnya, kaldunya.* Aku bertanya apa bedanya, dan dia bicara setengah jam. Dan jangan garam dulu. Dan jangan dibangunkan untuk minum, kecuali kalau bibirnya pecah, dan kalau bibirnya pecah harus dibangunkan. Aku bertanya bagaimana kalau dua-duanya. Dia tertawa. Tidak ada yang lucu.”

“Kamu pergi sendiri? Ke Gang Ragi?”

“Tukang kuda juga kutanya. Dia pernah merawat kuda yang demam dua minggu. Kudanya hidup.” Ia melipat kertas itu. “Dia bilang, digosok kakinya, dan diajak bicara. Tidak penting apa.”

Maka Ysolde menggosok kaki Isaura dan mengajaknya bicara. Ia memilih menghitung cacat setiap anggota Dewan Lumbung, dari kanan ke kiri. Ia melakukannya sampai suaranya habis. Pada malam yang kedua ia mulai lagi dari kiri ke kanan.

Di sela-selanya ia juga berdebat dengan kaldu. Rupanya ia tidak memercayai siapa pun di dapur untuk urusan itu. Ia menyuruh orang membawakan tungku kecil ke dalam kamar, dan sepanjang sore terdengar ia memarahi seekor ayam yang sudah lama tidak bisa menjawab. Yang pertama gosong. Kaldu, sejauh yang Isaura tahu, tidak bisa gosong. Yang kedua rasanya seperti air bekas mencuci sepatu. Isaura berusaha menelannya. Ia melihat wajah di atas sendok itu, yang tegang menunggu putusan, dan berkata, “Lebih baik.”

“Bohong,” kata Ysolde. “Aku ikut merasakan perutmu.” Ia menuangkannya ke dalam pot bunga, dan mulai lagi.

Dari balik pintu, dua kali sehari, terdengar tiga ketukan pendek dan suara Maren Holt yang melaporkan keadaan negeri. Panen masuk. Ada wabah di perbatasan barat, kata sebuah laporan pendek, dan tabib yang dikirim ke sana disuruh pulang di jalan oleh orang-orang yang ramah. Hesper Lorne mengirim apel, dengan catatan yang kali ini hampir ramah, dan segelnya dari lilin hitam; cucunya rebah di tangga pada musim panas, kata Maren, dalam usia sembilan belas tahun, dan tidak ada yang tahu kenapa.

Di kapel, Bapa Cassian tidak mau makan sebelum ada kabar. Oswin Dray datang sendiri. Ia berdiri di lorong dan tidak mengetuk. Isaura mengenali batuknya. “Apa beliau akan sembuh?” tanya Oswin kepada pintu itu, dengan suara yang tidak pernah dipakainya di dalam ruang kerja.

“Pergi,” kata Ysolde. Tetapi sebentar kemudian ia membuka pintu sedikit dan menyerahkan mangkuk yang kedua itu ke luar. “Kamu punya lidah. Kurang apa?”

Hening yang lama.

“Ayam, Nona,” kata Oswin.

Sesudah itu mangkuk ketiga mendapat ayam, dan mangkuk keempat mendapat terlalu banyak ayam. Isaura tertidur di antaranya, dan setiap kali bangun, bau di kamar itu sedikit lebih dekat kepada makanan. Sekali ia mendapati Ysolde duduk di bangku dengan sendok di tangan, tidak bergerak, memandangi permukaan panci yang diam.

“Ibu selalu memasukkan sesuatu yang terakhir,” kata Ysolde tanpa menoleh. “Aku dan Lucan pernah sakit bersamaan. Aku tujuh tahun, dia lima—tidak. Dia sepuluh. Kamu belum ada.” Ia mengernyit, dan tampaknya marah kepada angka-angka itu. “Pokoknya ada baunya. Hijau. Aku tidak pernah bertanya itu apa. Orang mengira masih banyak waktu untuk bertanya.”

“Daun bawang?” kata Isaura.

“Bukan.” Tetapi Ysolde pergi mengambil daun bawang.

Petangnya Wren datang lagi. Kali ini ia tidak membawa katak. Ia berdiri di dekat pintu, dengan topi di tangan, dan tidak mau mendekat ke ranjang.

“Kak Isa mau mati?” tanyanya.

“Tidak,” kata Ysolde.

“Orang dewasa selalu bilang tidak.”

“Aku bukan orang dewasa. Aku sembilan belas.” Terdengar bunyi rok di lantai; rupanya Ysolde berjongkok. “Dengar, Tikus. Kalau aku bilang sesuatu tidak boleh terjadi, itu tidak terjadi. Kamu pernah lihat aku kalah?”

“Sama tungku,” kata Wren sesudah berpikir. “Terus sama roti. Terus sama Kak Isa.”

“Selain itu.”

“Tidak pernah.”

“Nah,” kata Ysolde. Tetapi ketika anak itu sudah pergi Ysolde tetap berjongkok di sana. Lewat celah bulu matanya Isaura melihat bahwa jari kakaknya sedang menghitung denyut di pergelangannya sendiri, dan bahwa bibir itu pucat. *Kalau kamu mati, aku ikut mati.* Itu benar. Itu selalu benar, sejak di gua. Isaura mencoba menebak yang mana yang ditakutkan orang ini, ranjang itu kosong, atau dirinya sendiri di ujung tali yang sama. Kepalanya terlalu panas untuk memisahkan keduanya. Mungkin Ysolde juga tidak bisa.

Malam kedua lebih buruk. Api berjalan di dalam tulangnya. Isaura menendang selimut, dan selimut itu kembali. Pada suatu saat ia mendengar bunyi yang ganjil, rapat, kecil. Ia mengira itu tikus, dan memaksa kepalanya menoleh di atas bantal. Ysolde duduk di lantai dengan punggung ke dinding, di tempat yang tidak bisa dilihat dari ranjang kalau orang tidak bersusah payah. Ia menggigit lipatan lengan bajunya sendiri. Seluruh tubuhnya berguncang. Keringat membuat rambutnya menempel di pipi, dan giginya, meskipun ada kain di antaranya, beradu.

Ysolde sadar bahwa Isaura melihatnya. Ia melepaskan kain itu dari mulut.

“Tikus,” katanya. “Tikus yang sungguhan. Istanamu ini jorok. Tidurlah.”

Ia bangkit, berpegangan pada dinding, lalu memeras kain dahi itu, dan kali ini perasannya benar.

* * *

Pada malam yang ketiga batu itu menjadi rumah, dan rumah itu ditaruh di atasnya.

Isaura tidak lagi haus, dan tidak lagi panas. Ia menduga itu tidak baik. Ia melayang sedikit di atas ranjang, atau di bawahnya, dan semuanya sampai kepadanya lewat air. Sudah lama tidak ada yang bicara. Ia mendengar napasnya sendiri. Ia mendengar jarak di antara yang satu dan yang berikutnya, dan memperhatikannya dengan perasaan bersahabat. Jarak itu cukup besar untuk ditinggali.

Seseorang ada di ruangan itu bersama Ysolde.

Itu yang ia rasakan, meskipun ia tidak melihat siapa-siapa. Ysolde berlutut di lantai, di tengah permadani, menghadap ke sudut yang tidak terkena cahaya. Lilin-lilin sudah rebah sampai hampir padam. Bayangan Ysolde jatuh ke belakang, panjang, ke dinding di atas kepala ranjang, dan bayangan itu tidak berlutut. Bayangan itu berdiri. Kepalanya sedikit menunduk, sopan, seperti seorang juru tulis yang menunggu dengan pena.

“Tidak ada yang membayar malam ini,” kata Ysolde ke arah gelap.

Tidak ada yang menjawab. Tetapi Ysolde mendengarkan, dan bahunya mengeras seperti ada yang menjawab.

“Aku tahu berapa harganya. Aku tidak minta diajari harga.” Suaranya serak dan sangat rendah. “Aku sudah bersumpah. Dia menyuruhku bersumpah, dengan nama. Kamu boleh menunggu di situ sampai pagi. Tidak ada satu orang pun. Kamu dengar? Tidak yang di penjara. Tidak anjing.” Sebuah jeda. Sesudahnya kata-katanya kehilangan pinggirannya, dan Isaura, di dalam air itu, mengira ia salah dengar. “Tolong. Yang lain boleh. Yang ini jangan. Aku baru saja …. Tolong.”

Isaura belum pernah mendengar Ysolde memakai kata itu. Ia tidak tahu bahwa Ysolde mempunyainya.

Lilin itu berdetak. Di dinding, sangat pelan, bayangan itu mengangkat kepala, seakan tidak ada yang mendesak, seakan ia punya semua waktu di dunia. Lalu Ysolde berdiri, dan bayangan itu, sesaat sesudahnya, berada di tempat yang seharusnya.

Ranjang itu melesak. Isaura merasakan kepalanya diangkat, dan sesuatu yang lebih keras daripada bantal ditaruh di bawahnya. Pangkuan. Rambut menyentuh pipinya. Baunya keringat, kaldu, cengkih.

“Jangan pergi ke mana-mana,” kata suara di atasnya. “Aku belum selesai dengan Hesper Lorne. Masih ada giginya.”

Kemudian Ysolde mulai menyanyi.

Isaura menunggu rasa takut. Ia ingat, jauh sekali, bahwa ada alasan untuk itu, sebuah dapur, sebuah kursi. Rasa takut itu tidak datang. Mungkin terlalu jauh jalannya. Tidak ada bau madu di sini, dan tidak ada anak-anak yang menyahut. Suara itu sendirian, serak, dan dua kali sumbang.

*Tidurlah, gandum kecil, malam belum tua,*

*angin menghitung bulirmu, satu, dua.*

Jari-jari itu bergerak di rambut Isaura, tersangkut pada simpulnya, dan mengurainya.

*Yang jauh akan pulang, yang lapar akan makan,*

*kakakmu berjaga di ambang jalan.*

*Tidurlah, gandum kecil,* mulai suara itu, *jangan takut* ….

Ia berhenti.

Isaura menunggu. Masih ada lagi sesudah itu. Ia tahu masih ada, seperti orang yang turun di tangga gelap tahu ada satu anak tangga lagi; kakinya sudah terulur untuk itu. Di dalam kepalanya sudah ada tempat untuk kata berikutnya, dan kata itu tidak datang. Tangan di rambutnya juga berhenti.

“Terusnya?” gumamnya. Mungkin hanya bibirnya yang bergerak.

“Tidak ada terusnya,” kata Ysolde.

Lama tidak terdengar apa-apa. Kemudian ia mulai lagi dari awal, dua bait, berhenti di tempat yang sama, dan mulai lagi.

Isaura teringat boneka. Ada seorang anak yang akan memukul siapa pun yang melewatkan satu bait, dan anak itu terlalu lemah untuk mengangkat tangan. Ysolde terus melakukannya. Setiap kali sampai di sana suaranya mengitari tempat itu, seperti orang mengitari sebuah lubang di lantai kamar yang dikenalnya.

Isaura berhenti menunggu. Ia berpegangan pada suara itu dengan kedua tangan, dan di bawah kakinya jarak yang nyaman itu merapat sedikit demi sedikit.

* * *

Pagi. Ada burung.

Batu itu sudah tidak ada. Isaura berbaring dan mencari-cari di mana batu itu ditaruh orang. Seprainya basah kuyup. Ia lapar, begitu lapar sampai hampir lucu. Cahaya yang datar dan bersih jatuh di atas permadani. Di atas meja berdiri tujuh mangkuk dengan kaldu yang gagal, berjajar menurut tingkat kesalahannya. Yang ketujuh kosong. Ada sedikit rasa ayam di mulutnya.

Ysolde tidur di lantai.

Ia tidur sambil duduk, dengan pipi menempel di kasur dan mulut sedikit terbuka. Gaunnya kaku oleh keringat kering dan tumpahan. Ada bekas luka bakar di dua jarinya, dari panci, dan tidak seorang pun menanggungkannya untuknya. Di tangan yang satu lagi, dibelitkan dua kali supaya tidak lepas kalau ia tertidur, ada ujung selimut Isaura. Begitu orang memegang tali perahu.

Di sudut yang tadi malam gelap itu tidak ada apa-apa. Hanya permadani, dan sepasang sepatu yang dilepas tergesa. Isaura mencoba mengingat apa yang didengarnya di sana. Ada seseorang yang sopan. Ada harga. Ingatan itu sudah mulai terurai, seperti semua yang dilihat orang dari bawah demam, dan ia membiarkannya.

Ia memandangi orang yang tidur itu lama. Ia mencoba menghitungnya. Tiga malam, dan tidak ada yang mati. Ia tahu tanpa bertanya; kalau ada, kulitnya sendiri akan bercerita. Penyakit itu dilawan dengan kain, dengan batu hangat, dan dengan daftar cacat Dewan Lumbung, oleh orang yang bisa menghentikan jantung dengan satu tangan dan yang selama tiga malam tidak melakukannya. Jadi itu bisa. Ternyata selama ini itu bisa.

Kalimat yang terakhir itu akan dipikirkannya lagi nanti, pada musim gugur yang sama, dan ia akan berdarah olehnya. Pagi ini ia hanya merasa hangat.

Ia menggerakkan satu jari. Ujung selimut itu menegang, dan Ysolde langsung terbangun.

Mata merahnya bengkak. Di pipinya ada cetakan jahitan kasur. Ia melihat Isaura, dan tangannya melompat ke dahi Isaura, lalu ke dadanya sendiri, lalu ke dahi itu lagi, dan tinggal di sana, menekan, seolah masih ada yang bisa kabur dari situ.

“Kamu kelihatan jelek sekali,” kata Ysolde.

“Kamu juga.”

“Aku punya alasan.” Suaranya pecah menjadi dua. Air mata itu jatuh begitu saja, besar-besar, dari wajah yang sama sekali tidak ikut serta, dan ia tampak lebih terkejut daripada Isaura. Ia mengusapnya dengan pangkal telapak, dan ada lagi. “Lilin ini,” katanya dengan marah. “Asapnya. Siapa yang membeli lilin semacam ini?”

Semua lilin di ruangan itu sudah lama mati.

“Lemak kambing,” kata Isaura. “Kita berhemat.”

“Aku cuma tidak mau ikut mati,” kata Ysolde.

“Aku tahu.”

“Itu saja.”

“Aku tahu, Kak.”

Itu tergelincir begitu saja. Mereka berdua mendengarnya. Ysolde diam dengan tangan di dahi Isaura. Kemudian ia berpaling ke jendela dan menyuruh burung-burung itu diam. Burung-burung itu tidak menurut.`
},
{
  id: "b27", label: "Bab 27", title: "Dua Puluh Hadiah",
  scene: "assets/images/scenes/s27.webp", mood: "dawn", ambient: ["fire"], music: "theme",
  text: `*Joan Pask, dari Dunmarrow. Hafal semua nama bintang, dan mengarang nama untuk yang belum punya.*

“Tutup matanya,” kata Ysolde.

“Mataku *sudah* tertutup.”

“Tikus, dia mengintip.”

“Kakak mengintip,” kata Wren, dan dua telapak tangan yang lengket menempel di wajah Isaura dari bawah.

Mereka berjalan begitu sepanjang lorong. Isaura berumur dua puluh lima tahun, memerintah atas empat ratus ribu orang, dan memakai kaus kaki wol serta selendang yang tidak ia pilih. Sudah lima hari sejak demam itu turun. Kakinya masih seperti kaki anak kuda. Di sebelah kirinya sebuah bahu menahan berat badannya tanpa berkomentar, dan setiap kali ia tersandung, bahu itu tersandung juga.

Udara berubah. Kapur, debu, kayu tua. Sayap timur.

“Ada anak tangga,” kata Ysolde.

“Di mana?”

“Yang barusan.”

Telapak tangan itu diangkat.

Seseorang sudah mencuci jendelanya. Matahari pagi masuk ke kamar yang kosong itu dan jatuh ke lantai. Di lantai, dalam sebuah barisan yang sedikit bengkok dari jendela sampai ke pintu, ada bungkusan-bungkusan. Kertas dapur. Kain perca. Selembar peta lama. Tidak satu pun dibungkus dengan baik. Yang besar kelebihan tali, dan yang kecil jelas dibungkus oleh orang yang kehabisan kesabaran di sudut yang ketiga. Pada setiap bungkusan terselip secarik kertas dengan sebuah angka, dalam tulisan tegak yang sangat bagus.

Yang paling dekat dengan kaki Isaura *6*. Isaura mengikuti barisan itu dengan mata. *7. 8. 9.* Yang paling ujung, di bawah bingkai pintu yang bergaris-garis itu, *25*.

“Kamu ketinggalan beberapa ulang tahun,” kata Ysolde. Ia berdiri di dekat dinding dengan kedua tangan di belakang punggung. Ia memakai suara yang dipakainya untuk mengumumkan bahwa tungku sudah mati. “Aku yang ketinggalan. Terserah. Ada dua puluh. Kamu boleh mulai.”

Wren sudah menghitungnya. “Dua puluh,” katanya, dengan hormat seorang pedagang.

“Ysolde,” kata Isaura.

“Jangan pasang muka itu. Belum dibuka saja sudah begitu. Duduk.”

* * *

Umur enam sebuah boneka.

Boneka itu dari kain, dijahit dengan tangan, tusukannya rapat dan sama panjang. Rambutnya benang hitam. Salah satu matanya sedikit lebih tinggi daripada yang lain, dan ia mengenakan gaun kecil dari beludru merah tua. Isaura membalik kelimnya. Tiga jahitan, satu di atas yang lain, seperti pada gaun yang dipanjangkan berkali-kali untuk seorang anak yang terus tumbuh.

“Yang dulu kepalanya lepas,” kata Ysolde kepada jendela. “Kamu memukul orang dengan itu. Aku berjanji akan menggantinya. Lalu ada urusan lain.” Ia menggaruk sesuatu di kaca. “Gaunnya kutiru dari gaunku. Yang kupakai terakhir kali. Waktu aku bangun, yang ada cuma selembar kain, dan tidak ada orang yang bisa ditanyai ke mana perginya. Itu gaun yang *bagus*.”

Isaura menekan boneka itu ke wajahnya dan menangis. Ia masih lemah sehabis sakit, dan tidak ada yang bisa ia lakukan untuk mencegahnya. Ia menangis seperti seharusnya anak umur enam tahun menangis pada pagi ulang tahun yang tidak didatangi siapa-siapa. Tahun itu istana masih memakai pakaian hitam. Ayahnya lupa. Cassian ingat, dan datang dengan mangkuk. Isaura makan sup itu di dalam lemari, sebab di dalam lemari tidak kelihatan bahwa kamar itu begitu besar. Ia tidak pernah menceritakannya kepada siapa pun.

“Itu yang *pertama*,” kata Ysolde dengan ngeri. “Masih ada sembilan belas.”

“Lanjutkan, Kak,” kata Wren, dan menepuk punggungnya. “Nanti ada yang bagus.”

Umur tujuh kapur warna, enam batang, yang biru sudah patah. *Supaya kamu berhenti memakai arang.* Umur delapan sebuah gasing. Umur sembilan peluit, dan peluit itu langsung disita, karena Wren mencobanya.

Umur sepuluh sebuah kunci tanpa pintu. “Umur sepuluh orang perlu punya sesuatu yang rahasia,” kata Ysolde. “Pintunya cari sendiri.”

Sebelas, sepasang sarung tangan yang terlalu kecil sekarang; Isaura memakainya juga, sampai ke buku jari. Dua belas, cermin saku.

Tiga belas sebuah buku tipis tanpa judul, dengan tulisan tegak itu di setiap halaman, disusun menurut abjad. Isaura membukanya di tengah. Ia membaca satu baris, menutupnya, dan telinganya panas.

“Apa?” kata Wren. “Apa isinya?”

“Tanaman obat,” kata Isaura.

“Itu semua yang kuketahui pada umur tiga belas,” kata Ysolde dengan tenang. “Aku menambahkan beberapa dari Adela Orsolan. Perempuan itu punya bakat.”

Begitu mereka meneruskannya. Matahari bergerak satu jengkal di lantai.

Isaura mulai mengerti bagaimana semua ini dibuat. Tidak ada satu pun yang mahal. Orang di hadapannya itu bisa membuat ladang tumbuh dalam semalam, dan bisa menyuruh ratusan orang membawakan apa saja, tetapi untuk ini ia pergi ke pasar. Ia menawar. Pada gasing itu masih ada bekas harga dengan kapur.

Umur empat belas pita. Umur lima belas sebilah pisau lipat, dengan catatan, *untuk orang yang bilang kamu manis.* Umur enam belas tidak dibungkus kertas, tetapi saputangan, dan di dalamnya jepit rambut dari tulang.

“Umur segitu aku mulai menyebalkan,” kata Ysolde. “Barangkali kamu tidak. Barangkali kamu duduk di perpustakaan.”

“Aku duduk di perpustakaan.”

“Sudah kukira. Lihat yang tujuh belas.”

Yang tujuh belas pembatas buku.

Isaura menaruhnya di pangkuan, di antara yang lain. Ada sesuatu yang aneh dengan semua barang itu, dan baru pada umur delapan belas, sebuah tempat tinta kecil berbentuk siput, ia tahu apa.

Barang-barang ini tidak ditujukan kepadanya. Ysolde tidak mengenal anak umur delapan yang suka bersembunyi, atau yang sebelas tahun, yang mencatat setiap kalimat Adela di pesta pertunangan. Ia membelinya untuk seorang gadis yang dikarangnya sendiri. Ia membuat gadis itu tumbuh setahun demi setahun, di dalam gelap, sambil menebak-nebak apa yang akan disukainya. Sebagian besar tebakannya benar.

“Kamu menghitungnya,” kata Isaura. “Di dalam sana. Setiap tahun.”

“Tidak banyak yang bisa dikerjakan di sana.”

“Bagaimana kamu tahu kapan? Tidak ada siang, tidak ada—”

“Ada yang berhitung,” kata Ysolde.

Ia mengucapkannya begitu cepat sampai Isaura baru menangkapnya ketika sudah lewat. “Siapa?”

“Aku. Siapa lagi.” Ysolde mendorong bungkusan yang berikutnya dengan ujung sepatu. “Sembilan belas. Ini lucu.”

Memang lucu. Itu seekor angsa dari kayu. Isaura melemparkannya kepadanya.

* * *

Umur dua puluh kaus kaki. “Tidak semua tahun bisa istimewa.” Isaura langsung memakainya.

*21* dibungkus lebih baik daripada yang lain. Kertasnya putih, talinya sutra, dan semua sudutnya kena. Bungkusan itu ringan. Isaura melepas talinya perlahan, membuka lipatan yang pertama, lalu yang kedua, membalik kertas itu, dan melihat ke lantai kalau-kalau ada yang jatuh.

“Kosong,” kata Wren. “Kak Merah lupa.”

“Aku tidak lupa.”

Ysolde sudah berhenti bersandar di dinding. Ia berjongkok di seberang barisan itu, dengan lengan di atas lutut, dan memandang kertas putih itu.

“Tahun itu kamu sudah dapat hadiah,” katanya. “Hadiah yang buruk. Kupikir jangan ditambah.”

Mahkota yang melorot sampai ke alis. Tangan di atas tengkorak itu. Sembilan hari sesudah pemakaman ayahnya, dan seluruh kerajaan berdiri di Balai Tengkorak untuk melihat apakah Isaura akan menjatuhkannya. Pada malamnya semua orang mengucapkan selamat. Tidak satu orang pun yang melihat kepadanya dan berkata bahwa itu sebuah hadiah yang buruk.

Isaura melipat kertas itu kembali menurut lipatannya. Ia melakukannya dengan hati-hati, lalu menyelipkannya ke dalam Buku Nama, di antara halaman-halaman yang belum terpakai.

“Itu yang paling bagus,” katanya.

“Itu *kertas*.”

“Aku tahu.”

Ysolde menggosok hidungnya. “Orang ini gampang sekali disenangkan,” katanya kepada Wren. “Seharusnya aku membungkus dua puluh kertas.”

Umur dua puluh dua sebuah sisir. Umur dua puluh tiga sekantong kecil lada dari seberang laut, karena sup istana, menurut Ysolde, adalah sebuah kejahatan yang dilakukan setiap hari. Umur dua puluh empat sebuah lonceng tembaga sebesar kacang, dengan tali untuk digantungkan di leher.

“Lonceng kucing,” kata Isaura.

“Supaya aku tahu kamu di mana,” kata Ysolde. “Istana ini terlalu besar. Kamu selalu ada di ruangan lain.”

Itu dikatakan dengan ringan. Isaura mengikatkan lonceng itu di pergelangan tangannya dan menggoyangkannya, dan Wren meminta giliran. Bunyinya jernih sekali. Untuk sesaat ia melihat tahun-tahun itu seperti yang seharusnya, dua puluh pagi berturut-turut di kamar ini, dengan tirai kuning yang jelek, dan seseorang yang lebih tua mendorong bungkusan ke arahnya dengan ujung kaki dan menyuruhnya jangan pasang muka begitu. Ia akan bertengkar dengan orang itu tentang gaun. Ia akan mencuri jepitnya. Pada malam penobatan itu ia akan punya seseorang untuk didatangi.

Orang mengambil itu darinya, dan ia tidak pernah tahu bahwa ia dirampok. Ia bisa marah kepada ayahnya untuk itu. Ia sudah mulai. Dan setiap kali kemarahan itu sampai ke pertanyaan berikutnya, yaitu kenapa, ia mendapati bahwa ia lebih suka menggoyangkan lonceng.

Yang terakhir, *25*, hanya sebesar ibu jari. Kertasnya bekas surat. Di dalamnya ada enam butir biji apel, cokelat dan mengilap.

“Dari sepupunya sepupu,” kata Ysolde. “Untuk kebun apelmu, Ratu.”

Isaura menuangkannya ke telapak tangan. Ia tertawa, dan harus menyeka wajahnya dengan boneka itu. *Punya kebun apel di suatu tempat.* Itu salah satu kalimat pertama yang pernah diucapkan Ysolde tentang dia, di dalam gua, dengan mulut penuh penghinaan. “Butuh sepuluh tahun sebelum berbuah,” katanya.

“Memangnya kamu mau ke mana?” kata Ysolde.

* * *

Oswin menemukan mereka sebelum tengah hari.

Ia berhenti di ambang pintu, sebab tidak ada tempat untuk menaruh kaki di antara kertas-kertas itu. Di pelukannya ada dua bundel catatan, yang satu diikat tali hijau dan yang satu tali hitam. Matanya merah, dan ada jerami di mantelnya. Rupanya ia baru dari Ladang Hollin.

“Yang Mulia tampak sehat,” katanya. Kelegaan itu begitu telanjang sampai Oswin sendiri tampak malu. Lalu ia melihat siapa yang duduk di lantai di sebelah Isaura, dan mengencangkan pelukannya pada bundel-bundel itu. “Hamba mohon waktu. Setengah jam. Berdua saja.”

“Soal panen?”

“Ya. Dan … soal yang lain. Sebaiknya jangan ditunda, Yang Mulia. Hamba sudah memeriksanya empat kali.”

Isaura melihat ke lantai. Ada gasing di sana, angsa kayu, dan matahari. Selama empat tahun setiap pagi dimulai dengan laki-laki ini dan dengan sesuatu yang sebaiknya tidak ditunda. Ia mencintainya. Dan untuk satu pagi, satu saja, ia ingin menjadi orang yang membuka hadiah.

“Besok,” katanya. “Pagi-pagi sekali. Aku janji, Oswin.”

Kanselir itu tidak langsung pergi. Bibirnya bergerak. Tali hitam itu bergeser di bawah ibu jarinya. Isaura sudah pernah melihatnya berdiri seperti itu di antara dua kewajiban, dan biasanya ia memilih yang membuat orang marah. Kali ini ia membungkuk.

“Besok,” katanya. “Selamat … hamba tidak tahu ini perayaan apa. Selamat, Yang Mulia.”

Langkahnya menjauh, dengan irama orang yang lututnya buruk.

Isaura menjatuhkan diri ke belakang di antara bungkusan-bungkusan itu dan menutup mata dengan lengan.

“Dia melelahkan,” keluhnya.

Ysolde sedang menggulung tali. Ia menggulungnya dengan rapi, dari siku ke ibu jari. “Si tua itu selalu begitu?” tanyanya, sambil lalu.

Isaura tertawa. “Selalu.”

Tali itu terus berputar. Di luar jendela seekor angsa berteriak, dan Wren menawarkan untuk mengajaknya bicara, dan percakapan beralih ke hal lain.

* * *

Baru ketika mengumpulkan kertas-kertas itu Isaura melihatnya.

Kertas pembungkus biji apel itu bekas surat dapur, sebuah daftar belanja, dan di atasnya ada tanggal. Tanggal hari ini. Isaura membacanya, dan ada sesuatu yang berdeham di belakang ingatannya. Tulisan yang bulat dan senang. *Kue ulang tahun, besar. Gula dua kali lipat, atas permintaan beliau.* Maren menunjuk angka-angka itu dengan pena patah, satu demi satu, tahun demi tahun. Tanggalnya tidak pernah berubah.

Ia mengangkat wajah. Ysolde sedang berjongkok di depan bingkai pintu, dengan punggung ke ruangan, dan mengusap huruf O.

“Hari ini tanggal berapa?” tanya Isaura.

“Mana kutahu.”

“Ysolde.”

“Aku dua puluh tahun di dalam *kotak*. Aku tidak mengikuti kalender.”

“Ini ulang tahunmu.”

“Oh, ya?” kata Ysolde. Telinganya menjadi merah. Ysolde tidak pernah tahu bahwa ia punya telinga Lucan. “Kebetulan sekali.”

Isaura menatapnya. Dua puluh bungkusan. Ysolde membagikan dua puluh hadiah pada hari ulang tahunnya sendiri. Ia tidak akan mengatakan apa-apa, dan malam ini akan pergi tidur dengan hal itu di dalam mulutnya seperti biji buah. Isaura memungut selendangnya. “Jangan bergerak,” katanya. “Wren, duduki dia.”

Isaura berlari. Tabib akan pingsan. Ia berlari dengan kaus kaki baru di atas ubin, terpeleset di tikungan para duta besar, turun lewat tangga dapur, dan berkata kepada juru masak, yang sudah dipecat sebelas kali musim ini, “Adonan. Apa saja. Dan jangan bertanya.”

Butuh hampir satu jam. Sebagian besar dari waktu itu ia berdiri di depan tungku, menghitung, dan dengan sengaja tidak mengeluarkan roti itu. Asapnya mulai dari pinggir. Juru masak itu berkata, “Yang Mulia,” dengan lembut, kemudian dengan kurang lembut. Ketika kulit roti itu menjadi cokelat tua, lewat, lalu menjadi hitam, juru masak itu sampai harus dipegangi dua orang. “Belum,” kata Isaura kepadanya. “Sedikit lagi.”

Isaura membawanya ke atas dengan kedua tangan. Asapnya mengikuti sepanjang tangga. Di sayap timur, Ysolde masih duduk di lantai dengan Wren di atas kakinya, seperti yang diperintahkan; ia mencium bau itu lebih dulu. Kepalanya terangkat. Ia melihat benda di tangan Isaura, hitam seluruhnya, dari atas sampai ke bawah, dengan satu lilin kecil yang ditancapkan miring di tengahnya.

“Selamat ulang tahun,” kata Isaura terengah-engah. “Umurmu tiga puluh sembilan.”

“*Sembilan belas*.”

“Aku yang bikin. Aku gosongkan sendiri. Supaya kamu merasa di rumah.”

Ysolde tidak menjawab. Mulutnya terbuka, dan tertutup. Nyala lilin yang kecil itu condong kepadanya, dan kali ini tampaknya hanya karena ingin melihat. Ia menerima roti itu dengan dua tangan, menaruhnya di pangkuan, dan mematahkannya. Bunyinya seperti genting. Ia memasukkan sepotong ke dalam mulut dan mengunyah lama sekali.

“Kurang gosong,” katanya dengan suara tersumbat.

“Tahun depan kuperbaiki.”

Mereka makan bagian dalamnya, yang hampir seperti roti. Wren memberinya cangkang siput yang paling bagus, yang disimpannya untuk keadaan darurat. Mereka duduk bertiga di antara empat lekukan di lantai, dengan bibir hitam. Cahaya sudah menjadi kuning. Ysolde bersandar pada kedua tangannya, kelihatan kenyang, dan hampir seperti umur yang diakuinya.

“Kamu tahu apa yang tidak ada?” katanya sambil mengunyah. “Waktu aku bangun. Aku cari dengan lidah. Kupikir pasti terselip. Semua yang lain ada, garam, minyak, abu, madu, sampai kuku pun dibersihkan. Gandumnya tidak ada.” Ia menelan. “Satu butir. Mereka punya berkarung-karung di biara itu. Ibu sendiri tidak mau tanah menerimaku.”

Ia tertawa.

Tawa itu cukup sungguhan. Ysolde menganggapnya lucu, atau pernah menganggapnya begitu, bertahun-tahun yang lalu, dalam gelap, lalu mengasahnya sejak itu sampai tidak ada lagi sisi yang tajam. Ada arang menempel di dagunya. Isaura tidak tertawa. Ia mengulurkan tangan dan mengusap arang itu dengan ibu jari, dan tangan itu tinggal sebentar di sana.

Isaura bisa bertanya. *Siapa yang membersihkan kukumu? Dari apa?* Pertanyaan itu tergeletak di lantai di antara mereka, jelas sekali, di tengah semua kertas itu. Bungkusan yang kedua puluh satu dari hari ini, pikirnya, dan yang ini ada isinya. Ia tidak mau membukanya.

“Makan lagi,” katanya. “Masih separuh.”

Di lantai bawah, di ruang kerja di ujung koridor, lampu Oswin Dray masih menyala. Lampu itu menyala sampai jauh malam, tegak dan kuning. Penjaga yang lewat pada lonceng kesebelas melihat garis cahaya di bawah pintunya. Ketika ia lewat lagi pada lonceng kedua belas, garis itu masih ada, tetapi seluruhnya miring ke satu sisi.`
},
{
  id: "b28", label: "Bab 28", title: "Hadiah Kedua Puluh Satu",
  scene: "assets/images/scenes/s28.webp", mood: "archive", ambient: ["rain"], music: "grief",
  text: `*Kit Pask, empat bulan. Baru bisa tertawa.*

Isaura datang pagi-pagi sekali, seperti janjinya, dan membawa sisa roti.

Lorong itu masih biru oleh subuh. Lonceng kecil di pergelangannya berbunyi pada setiap langkah, dan ia menahannya dengan jari supaya tidak membangunkan para penjaga yang seharusnya tidak tidur. Di bawah pintu ruang kerja ada garis cahaya. Tentu saja ada. Selama empat tahun ia belum pernah berhasil datang lebih dulu daripada laki-laki ini.

“Aku membawa sarapan,” katanya sambil mendorong pintu dengan pinggul. “Sebagian besarnya arang. Kamu harus memakannya, ini perintah, dan sesudah itu kamu boleh menceritakan semua yang—”

Oswin duduk di belakang mejanya.

Ia duduk tegak. Mantelnya dikancing sampai ke leher, dan tidak ada satu kancing pun yang salah. Rambutnya sudah disisir, yang tidak pernah dilakukannya sebelum siang. Kacamatanya terlipat di atas buku tulis. Kedua tangannya ada di pangkuan, yang kanan di bawah, yang kiri di atas.

Isaura menaruh roti itu di atas peti kertas. Ia menaruhnya dengan hati-hati, sebab peti itu sudah penuh.

“Oswin,” katanya.

Lampu di meja itu berdiri lurus. Minyaknya hampir habis. Isaura berjalan mengitari meja, lonceng di tangannya berbunyi, dan ia menyentuh pipi laki-laki itu dengan punggung jarinya. Ia sudah menyentuh begitu banyak pipi. Ia tahu suhu ini. Enam jam, atau tujuh. Tidak ada luka. Tidak ada kerutan. Ia belum pernah melihat Oswin Dray tanpa kerutan, dan untuk sesaat, dengan bodoh, ia berpikir bahwa ini bukan dia.

Ada bau yang sangat tipis di ruangan itu, hampir tertutup oleh debu dan tinta. Manis.

Ia tidak menjerit. Ia menarik bangku ke sebelah kursi itu, duduk, dan memegang tangan yang di atas. Tangan itu dingin dan sudah mulai tidak mau dibengkokkan. Ada tinta di jari tengahnya, di tempat pena sudah membuat benjolan sejak sebelum Isaura lahir.

Di hadapan mereka berdua terbentang meja itu, seperti pada seribu pagi yang lain, dan di atasnya, di tempat yang selalu dikosongkan Oswin untuk hal yang paling mendesak, ada dua buku. Yang satu bertali hijau. Yang satu bertali hitam. Keduanya terbuka, dan disusun berdampingan, dengan penggaris di bawah baris yang sama.

Ia membacanya karena matanya perlu berada di suatu tempat.

*Ladang Hollin, petak 1 sampai 40. Hasil empat kali tahun terbaik.* Dan di sebelahnya, dalam buku yang hitam, *Hollin dan sekitarnya. Meninggal mendadak, tanpa sakit, sejak musim semi*, dan angka. *Penn, dua kali. Marl, dua kali setengah.* Dan angka. *Wend Hulu, tidak berubah.* Dan di sebelahnya sebuah nol yang rapi.

Halaman demi halaman. Di pinggir kertas, Oswin menulis catatan untuk dirinya sendiri dengan huruf-huruf kecil. *Tidak mungkin. Periksa lagi. Diperiksa. Periksa lagi.* Dan pada halaman yang terakhir, di bawah semuanya, ada satu baris yang dimulai dan tidak selesai.

*Yang Mulia pernah bertanya siapa yang memba*

Hurufnya bagus. Tidak ada coretan. Penanya ditaruh kembali di tempatnya, dan sudah dibersihkan.

* * *

“Aku sudah merapikannya,” kata Ysolde.

Ia berdiri di pintu dengan gaun hitamnya, segar, dan rambutnya basah karena baru dicuci. Kedua tangannya di belakang punggung. Isaura mengenal cara berdiri itu. Kemarin, di samping dinding, dengan dua puluh bungkusan di lantai, Ysolde berdiri persis begitu. Ada cahaya yang ditahan-tahan di wajahnya.

“Bajunya kusut sekali,” katanya. “Aku tidak mau kamu menemukannya kusut.”

Isaura mendengar kata-kata itu dan tidak dapat menyusunnya. “Apa yang kamu lakukan?” tanyanya.

“Kamu bilang dia melelahkan.”

Di luar, di halaman, seekor ayam jantan mulai berkokok, lalu berhenti.

“Kemarin,” kata Ysolde. Senyumnya masih di sana, tetapi mulai mencari-cari, seperti tangan yang mencari gagang pintu. “Kamu berbaring di lantai, dan kamu bilang dia melelahkan. Kutanya, *selalu?* dan kamu bilang *selalu*. Kamu tertawa. Setiap hari dia membuat kerut di dahimu. Aku memperhatikannya. Aku tidak tahu mau memberimu apa lagi, semua yang lain cuma barang.” Ia maju selangkah ke dalam ruangan. “Dia tidak merasakan apa-apa. Aku bernyanyi untuknya. Dia bilang lagunya bagus. Dia bertanya siapa yang mengarangnya.”

Roti di atas peti itu masih mengeluarkan bau hangus.

“Yang kedua puluh satu,” kata Ysolde. “Kemarin kertasnya kosong. Kupikir sekarang bisa kuisi.”

* * *

Sesudahnya Isaura tidak ingat bagaimana ia sampai ke seberang ruangan.

Ia ingat berteriak. Ia ingat bahwa kata-katanya bukan kata-kata yang bagus. Ia ingat memegang bahu Ysolde dan mengguncangnya sampai giginya sendiri beradu. Wajah di hadapannya itu, dengan mulut sedikit terbuka, sama sekali tidak melawan, hanya bingung. Kebingungan itu begitu murni. Itu wajah anak yang membawa burung mati ke meja makan dan tidak mengerti kenapa orang bangkit dari kursi.

“Dia *temanku*,” kata Isaura. “Dia mengajariku membaca neraca. Dia tidak pernah pulang sebelum aku pulang. Dia punya—dia memelihara kucing yang tidak mau mengaku kucingnya siapa. Aku lelah, Ysolde! Orang bilang begitu kalau mereka *lelah*!”

“Lalu aku harus tahu dari mana?” Suara Ysolde akhirnya naik juga, setengah nada. “Kamu tidak pernah bilang apa yang kamu mau. Tidak pernah. Kamu bilang, *tidak apa-apa*. Kamu bilang, *nanti sesudah panen*. Lalu satu kali kamu bilang dengan jelas ada yang membuatmu lelah—”

“Kamu bersumpah! Di tebing itu! *Tidak memakai nyawa siapa pun tanpa memberitahuku!*”

“Aku memberitahumu.” Ysolde menunjuk ke ruangan itu, ke mereka berdua, ke pagi. Di antara alisnya muncul garis kecil itu. Ia tersinggung. “Ini aku sedang memberitahumu. Itu janji kita. *Memberi tahu.* Kamu sendiri yang memilih katanya. Aku bahkan memintamu mengulangnya.”

*Memberi tahu. Itu katanya?*

*Itu katanya.*

Matahari di atas tebing itu. Angin di dalam roknya. Ysolde duduk di atas batu dengan mata separuh terpejam, dan bibirnya bergerak mengikuti setiap kata, seperti pembeli yang meraba jahitan. Isaura sudah tahu waktu itu. Bahkan waktu itu, dengan kaki yang masih gemetar, ia sudah tahu. Ia lega, dan ia membiarkan rasa lega itu menyelimutinya.

“Memberi tahu itu *sebelum*,” katanya. Suaranya sudah habis. “Orang memberi tahu supaya bisa dijawab.”

“Kamu tidak bilang begitu.”

“Kamu tahu maksudku.”

“Tentu saja aku tahu maksudmu,” kata Ysolde, dengan sungguh-sungguh, hampir dengan sayang. “Aku selalu tahu maksudmu. Tapi maksud tidak bisa dipakai mengikat apa-apa, Isa. Kalau bisa, aku tidak akan menghabiskan dua puluh tahun di dalam gua.”

Isaura melepaskan bahu itu. Kain hitam itu kusut di dua tempat, berbentuk tangannya, dan pada bahunya sendiri sepuluh titik sudah mulai berdenyut.

Ia berbalik ke jendela dan berdiri di sana sampai ia bisa melihat apa yang ada di luarnya. Halaman. Sumur. Seorang anak dapur membawa dua ember. Di pergelangannya lonceng itu berbunyi, kecil dan jernih, karena tangannya gemetar. *Supaya aku tahu kamu di mana.* Ia melepaskannya dan menaruhnya di ambang jendela, dan lonceng itu diam.

*Dia melelahkan. Selalu.* Tiga kata. Orang tua itu berdiri di pintu dengan tali hitam di bawah ibu jarinya, dan Isaura berkata, *besok*.

Ketika Isaura berbalik kembali, wajahnya sudah kering.

“Kapten Croy,” katanya, “Nyonya Crane di rumah tangga istana, dan juru tulis Dewan akan menerima perintah tertulis dariku dalam satu jam. Kamu tidak boleh memasuki ruang Dewan. Kamu tidak boleh memasuki ruangan ini. Kamu tidak boleh memberi perintah kepada seorang pun yang makan dari dapurku, tidak kepada penjaga, tidak kepada juru masak. Kamu tidak boleh bicara atas nama mahkota di mana pun, juga di jalan. Kalau ada yang berlutut kepadamu, kamu akan menyuruhnya berdiri.”

Ia mendengar suaranya sendiri. Suara itu tenang, dan setiap katanya selesai.

“Isa,” kata Ysolde.

“Yang Mulia.”

Sudut bibir Ysolde mulai naik, karena kebiasaan. Senyum itu berhenti di tengah jalan. Ia melihat ke pintu, ke dinding, seakan memeriksa. Ini bukan kamar di sayap timur. Di belakang Isaura ada meja, peta, segel mahkota di dalam kotaknya, dan seorang laki-laki yang mati.

“Yang Mulia,” katanya.

Tidak ada ejekan di dalamnya. Itu yang pertama kali. Isaura pernah mengira bahwa ia akan merasa menang kalau mendengarnya.

* * *

“Beliau punya keluarga?” tanya Dorcas Crane, kepala rumah tangga istana, dengan pena di atas kertas.

Isaura membuka mulut dan tidak tahu. Empat tahun. Ia tahu bagaimana orang itu mengasah pena, dan bahwa ia bersin kalau ada bunga bakung, dan apa pendapatnya tentang setiap jembatan di Nythoria. Ada seorang kakak perempuan di Marl, kata seorang juru tulis akhirnya, sambil menghapus hidung dengan lengan baju. Mereka saling berkirim surat setiap bulan tentang harga lobak. Istrinya meninggal pada musim dingin tahun 380. Beliau tidak pernah membicarakannya; hanya setiap tahun pada hari itu beliau datang siang.

“Dan kucingnya,” kata juru tulis itu.

“Itu bukan kucingnya,” kata Isaura dan juru tulis itu bersamaan, dan sesudah itu mereka berdua tidak bisa bicara untuk beberapa lama.

Kanselir Oswin Dray meninggal karena jantungnya berhenti. Begitu yang dibacakan kepada istana pada tengah hari, dan itu benar, sejauh itu.

Isaura yang menulis kalimatnya. Ia mencoba tiga kalimat yang lain, dan setiap kali sampai pada kata berikutnya ia melihat massa di Jalan Garam, melihat pintu yang dibakar, dan bertanya siapa yang akan mati dulu kalau mereka mencoba membakar yang ini. Oswin berumur enam puluh satu. Orang-orang menangis di lorong. Mereka semua sudah lama mengira akan begini akhirnya, di belakang meja itu, dan beberapa berkata bahwa ia pasti akan menyukainya.

Isaura menyuruh orang membawa kedua buku itu ke kamarnya, dengan alasan bahwa ia ingin mempunyai sesuatu dari tangannya. Ia membungkusnya dengan selendang. Kalau Ysolde mengira ia hanya berduka, Ysolde tidak akan bertanya apa yang tertulis di sana, dan ia harus tahu apa yang tertulis di sana. *Dia yang mengajariku ini*, pikirnya, dan yang ia maksud bukan Oswin. Ysolde yang mengajarinya berdiri membelakangi pintu dan mengatakan yang benar.

Di Buku Nama ia tidak berdiri membelakangi apa pun. *Oswin Dray, kanselir. Dibunuh oleh kakakku, karena aku bilang ia melelahkan.* Ia melihat bahwa ia menulis *kakakku*. Ia tidak mencoretnya. Kemudian ia mencoba menulis apa yang disukai orang itu, dan harus menaruh penanya, sebab ada terlalu banyak.

Ilario Venn datang sebelum jenazah itu dimandikan.

Ia memakai pita hitam di sarung tangannya yang sewarna gading, dan ia sungguh menyesal. Kanselir Dray seorang laki-laki yang pandai menghitung; orang seperti itu dihormati di Vessaly. Dan karena itulah, dengan berat hati, ia harus menyebut pasal kesembilan. Penundaan utang itu dijamin oleh pelabuhan Graywick, dan oleh tanda tangan Kanselir Dray, secara pribadi, selama hidupnya. Hidupnya sudah selesai.

“Panennya bagus,” kata Isaura. “Kalian akan dibayar.”

“Kami senang sekali mendengarnya. Enam ribu karung.” Ilario Venn membungkuk. “Awal musim dingin, Yang Mulia. Sebelum laut ditutup. Kalau tidak, dermaga itu akan memakai bendera yang lain.” Di pintu ia berhenti, dan sesuatu yang bukan urusan dagang lewat di wajahnya. “Bulan lalu saya sarapan dengannya. Beliau berkata kepada saya bahwa Yang Mulia satu-satunya orang yang pernah membuatnya kalah berdebat dua kali dalam sehari. Beliau menceritakannya kepada semua orang.”

Isaura mengucapkan terima kasih. Enam ribu karung. Ia memandang lewat jendela ke arah Hollin, yang masih kuning, dan memikirkan sebuah penggaris di bawah dua angka.

Sesudah duta itu pergi, Isaura duduk di kursi Oswin. Ia belum pernah mendudukinya. Kursi itu lebih rendah daripada yang ia kira, dan bantalannya sudah berbentuk orang lain.

Dari sini kelihatan apa yang dilihatnya setiap hari, pintu itu, dan sepotong lorong, dan di dinding di samping pintu, pada setinggi mata orang yang sedang duduk, sebuah gambar anak-anak dengan arang yang ditempel dengan empat paku kecil. Seekor siput yang gemuk memakai mahkota. Di bawahnya, dengan huruf-huruf yang tidak sama besar, *untuk Paman Oswin dari Wren*.

Selama tiga bulan Isaura keluar masuk ruangan ini dan tidak pernah berbalik untuk melihat dinding itu.

Di laci yang paling atas ada setengah potong roti kulit kayu, sekeras batu, yang dibungkus kertas. Pada kertas itu ada sebuah tanggal, dari musim dingin yang kedua, dan satu kata. *Ingat.*

Yang terakhir datang Adela.

Ia tidak datang untuk bicara. Ia sudah memakai mantel perjalanan. Wren sudah ada di atas pelana di depannya, dengan ember katak di pelukan, dan sepuluh pengawal Orsolan menunggu di halaman. “Orang tua itu sehat kemarin,” katanya. “Aku melihatnya menaiki tangga menara. Aku tidak bertanya apa-apa kepadamu, Isaura. Aku bawa anakku ke Saltmere, sekarang juga.”

“Ya,” kata Isaura. “Bawa dia.”

Adela sudah menarik napas untuk berteriak. Ia melihat wajah Isaura, dan mengembuskannya lagi.

Mereka berjalan ke gerbang barat, Isaura di samping kuda itu. Wren menangis sedikit, mengatur soal ayam, lalu soal siapa yang harus menyiram bebek. Di bawah lengkung gerbang, ketika bayangan batu itu lewat di atas kepalanya, anak itu berkata, “Ibu, aku pusing.”

Lalu ember itu jatuh.

Adela menangkap Wren sebelum anak itu menyusul jatuh. Wajahnya seputih kapur. Bibirnya biru, napasnya bersiul, dan matanya berputar ke atas; tangan kirinya, yang berbenang merah, mencengkeram udara. Mereka membawanya kembali ke halaman. Mereka membaringkannya di atas rumput di dekat sumur. Sebelum tabib sampai di sana, warna wajahnya sudah kembali, dan Wren duduk dan bertanya di mana Tuan Untung.

“Dia terlalu banyak menangis,” kata Adela. “Dia belum sarapan.”

Tidak ada yang membantahnya. Mereka memberi anak itu roti dan madu. Ia menghabiskannya, lalu menceritakan kepada seorang pengawal Orsolan bagaimana cara mengubur katak dengan pantas. Mereka menunggu satu jam.

Kemudian mereka mencobanya lagi, dalam kereta, dengan bantal, dan Adela sendiri yang memangkunya dan menutup jendelanya supaya anak itu tidak melihat di mana mereka berada. Isaura berjalan di samping roda. Ia mendengar suara anak itu dari dalam, menerangkan sesuatu tentang siput.

Lengkung gerbang. Bayangan. Suara itu berhenti di tengah kata. Ketika pintu kereta dibuka, ada darah dari hidung Wren. Mantel Adela basah oleh darah itu sampai ke siku, dan kusir tidak menunggu perintah untuk memutar kudanya.

Tabib tidak menemukan apa-apa. Ia memakai kata *aneh* tiga kali. Dan ketika Wren sudah tidur di kamar di atas taman, dengan pipi merah dan napas yang teratur, Adela Orsolan berbalik di lorong, dan Isaura melihat apa yang sudah selesai dihitungnya.

“Kau,” kata Adela.

“Bukan aku.”

“Kau menahannya. Entah dengan apa. Kau dan makhluk itu.” Suaranya sangat rendah. “Musim panas lalu kau bilang, *mereka tidak akan datang ke tempat dia berada*, dan aku menghitungnya, dan aku membawa anakku sendiri ke rumah ini. *Aku* yang membawanya. Aku duduk di bangkumu di pesta itu dan minum birmu.”

“Adela, aku bersumpah kepadamu, aku tidak tahu apa ini. Aku akan mencari tahu. Beri aku—”

“Kau selalu akan mencari tahu,” kata Adela. Matanya basah dan sama sekali tidak lembut. “Orang di sekitarmu mati sementara kau mencari tahu. Aku tidak bisa membawanya keluar lewat gerbang itu. Baik. Kalau begitu aku pergi mengambil sesuatu yang bisa merobohkan gerbangnya.” Ia mengikat mantelnya. “Gencatan kita sampai panen. Panen sudah selesai.”

Ia mencium anaknya. Itu lama. Kemudian ia pergi. Derap sebelas kuda itu terdengar di atas batu, lalu di jembatan, dan sesudah itu hanya terdengar karena Isaura masih mendengarkan.

* * *

Lampu di lorong belum dinyalakan. Ysolde berdiri di depan pintu kamar Isaura. Sepertinya sudah lama. Ia sudah mengganti gaunnya dan menyisir rambutnya sekali lagi. Di tangannya ada sepiring sesuatu yang ditutup serbet.

“Kamu belum makan,” katanya.

Isaura berhenti di hadapannya. Punggungnya sakit, dan matanya pedih. Kemarin, di ujung lain bangunan ini, ia mengusap arang dari dagu orang ini. Ia masih bisa merasakannya di ibu jarinya. Tidak ada satu bagian pun dari dirinya yang sudah berhenti mencintainya. Ia melihat ke sana, dan mendapati bahwa itu tidak mengubah apa pun.

“Marahlah,” kata Ysolde. Suaranya hampir seperti biasa. “Kamu belum selesai tadi. Aku menunggu. Kamu bahkan belum memanggilku—”

Isaura menghapus sesuatu dari bawah matanya, dengan dua jari, dengan hati-hati, sebagaimana ia melakukannya di balik pintu balai. Ia menegakkan bahu. Lalu ia menundukkan kepala, sedikit saja, tepat sedalam yang ditentukan adat untuk seorang anggota wangsa yang tidak berhak memerintah.

“Terima kasih sudah memberi tahu, Tuan Putri,” katanya.

Piring itu bergeser di tangan Ysolde.

Isaura pernah melihat orang ini berdiri di depan lima belas orang bersenjata dan tidak berkedip. Ysolde mundur selangkah. Punggungnya menyentuh dinding. Isaura mengucapkan selamat malam, masuk ke kamarnya, dan menutup pintunya tanpa bunyi.`
},
{
  id: "b29", label: "Bab 29", title: "Sopan Santun",
  scene: "assets/images/scenes/s29.webp", mood: "court", ambient: ["fire"], music: "theme",
  text: `*Oswin Dray, kanselir. Tidak pernah mau mengaku bahwa kucing itu kucingnya.*

“Rambutmu seperti sarang,” kata Ysolde di atas meja sarapan.

“Terima kasih,” kata Isaura.

“Itu bukan pujian.”

“Baik.”

Isaura menuangkan teh. Ia menawarkan garam lebih dulu kepada orang di sebelah kanannya, kemudian mengambilnya sendiri, dan menanyakan apakah Tuan Putri tidur nyenyak. Ia mendengarkan jawabannya. Ia sudah mengerjakannya selama sembilan hari dan sudah mahir. Caranya sederhana saja. Orang melakukan semua yang diharuskan oleh kesopanan dan tidak melakukan satu hal pun selebihnya. Di antara keduanya ternyata ada ruang yang begitu luas sampai orang bisa hilang di dalamnya.

Pada hari pertama Ysolde mencoba gaun. Pada hari kedua ia mencoba mahkota, yang menurutnya membuat Isaura mirip tutup panci. Hari keempat ia duduk di seberang meja dengan senyum yang terlalu lebar dan berkata bahwa Isaura mewarisi betis ibu mereka, dan bahwa itu sayang sekali, sebab Ibu selalu menyembunyikannya. Isaura belum pernah mendengar satu hal pun tentang betis ibunya. Ia sangat ingin tahu. Ia merasakan keinginan itu bangkit di dalam dirinya seperti anjing yang mendengar namanya dipanggil.

“Menarik,” katanya, dan melipat serbetnya.

Pintu tertutup di belakangnya, dan ia berjalan lurus sampai ke tikungan. Di sana ia menyandarkan dahi ke batu yang dingin dan menghitung sampai dua puluh.

Itu bukan hukuman. Ia berusaha jujur kepada dirinya sendiri soal ini, dan mengakui bahwa sebagian memang hukuman.

Tetapi selama Ysolde mengejarnya dari ruangan ke ruangan, dengan hinaan yang makin hari makin kurang bagus, Ysolde tidak bertanya di mana buku-buku Oswin. Kakaknya juga tidak memperhatikan bahwa juru arsip itu tidak pernah lagi terlihat di istana pada siang hari.

Di loteng Rumah Tinta, Maren Holt menyalin angka dari buku yang bertali hitam ke atas sebuah peta. Seorang laki-laki yang tidak diingat siapa pun berjalan dari dusun ke dusun, menanyakan di setiap pintu apakah ada yang mati musim ini dan kapan, lalu menulis jawabannya di lengan baju.

Mereka memerlukan waktu. Isaura membelinya setiap pagi, dengan teh.

Pada malam kelima mereka bertemu di belakang toko roti Nell Arden, di gudang tepung, bertiga, dengan satu lampu. Lampu itu tegak. Isaura selalu melihat ke lampu lebih dulu sekarang.

“Dua puluh dua dusun,” kata Joss Arden. Ia menggulung lengan bajunya dan membacakan lengannya. “Di jalan utara tidak ada yang mati selain dari hal-hal yang biasa. Di timur ….” Ia berhenti. Ia masih suka bercanda, dan orang bisa melihatnya mencari-cari satu dan pulang dengan tangan kosong. “Di Hollin ada perempuan yang menyapu halamannya waktu aku datang. Suaminya, dua anaknya yang besar, dan bapaknya. Empat, dalam satu bulan, semuanya waktu tidur. Ladangnya, Isa. Kamu harus lihat ladangnya. Gandumnya lebih tinggi daripada aku. Dia bilang dia tidak tahu harus marah kepada siapa, jadi dia menyapu.”

Maren Holt menusukkan sebatang jarum ke peta. Jarumnya sudah banyak. Di sebelahnya, dengan tinta hijau, ia mewarnai ladang.

“Saya belum mau menyebutnya,” katanya. “Kanselir juga tidak. Beliau menulis *periksa lagi* sebelas kali. Saya baru tiga.”

“Berapa lama lagi?” tanya Isaura.

“Sampai saya tidak bisa salah.”

Isaura mengangguk. Ia sudah melihat peta itu. Orang tidak perlu menjadi juru arsip untuk melihatnya. Jarum-jarum itu berdiri hampir seluruhnya di atas warna hijau. Ada sebagian dari dirinya yang sudah selesai menghitung sejak pagi di ruang kerja itu, sejak sebuah penggaris di bawah satu baris yang sama. Tetapi ia sudah satu kali menghukum orang sebelum buktinya lengkap, dan orang itu pandai menghafal nama. *Sampai kita tidak bisa salah*, pikirnya, dan tahu bahwa itu kata seorang hakim, dan kata seorang adik.

Ranjang Wren sudah ia pindahkan ke kamarnya sendiri, pada malam yang pertama sesudah Oswin meninggal. Anak itu sering sakit, katanya kepada Dorcas Crane. Itu benar. Itu satu-satunya pintu di istana ini yang ia kunci.

“Kak Isa marahan sama Kak Merah, ya?” tanya Wren dalam gelap.

“Tidak.”

“Kakak bilang *terima kasih* terus,” kata Wren. “Itu lebih seram.”

* * *

Orang tidak menguburkan seorang kanselir dengan tergesa. Mereka menunggu sampai semua yang berutang kepadanya selesai datang, dan itu butuh waktu lama.

Oswin dimandikan dengan air garam di kamar dingin di bawah menara, dan Isaura yang memegang kain. Isaura mengusapkan minyak ke dahi yang tidak berkerut, damar rawa, cengkih, akar pahit. Pada hari terakhir mereka membawanya ke luar gerbang selatan, ke bukit tempat orang-orang yang melayani mahkota dimakamkan. Separuh kota berjalan di belakangnya. Wren tidak ikut. Ia sudah tidak mencoba lagi melewati gerbang mana pun; ia berdiri di atas tembok, dengan topi di tangan, dan melambai kepada peti itu.

Upacara itu dipimpin oleh seorang Penjaga Abu. Oswin yang memintanya, bertahun-tahun lalu, dalam surat wasiat yang lebih panjang daripada perjanjian dagang. *Bukan imam*, tulisnya. *Mereka selalu menawar.* Perempuan yang datang dari Fenholt itu bernama Odile Marsh. Umurnya tujuh puluh tahun, tubuhnya kecil, dan ia memakai mantel yang sewarna dengan rawa. Bicaranya sedikit. Tangannya seperti akar. Orang-orang memberinya jalan dengan hormat yang tidak enak hati, sebab semua orang pernah memerlukan Penjaga Abu, dan tidak ada yang suka mengingat kapan.

Ia menaruh segaris abu. Ia membuka tempat madu dari tanduk, dan mengusapkannya di bibir Oswin Dray.

Angin datang dari arah peti itu, dan Isaura menghirupnya.

Abu dan madu.

Bau itu sampai kepadanya tanpa kata-kata. Ia berada di dapur pondok, dan nyala tungku terbaring rata. Ia berada di Celah Orrin. Ia berada di depan ladang yang tumbuh dalam semalam, di pesta itu, di ruang kerja enam jam sesudahnya. *Cengkih murah*, kata Ysolde kepada seorang janda. Selama ini Isaura mengira bau itu bau sihir. Ternyata itu hanya bau pemakaman. Setiap kali Ysolde mengangkat tangan, yang tercium oleh orang adalah Ysolde sendiri, dua puluh tahun lalu, terbaring di atas batu, sementara seseorang membersihkan kukunya.

Ia melihat ke seberang makam. Ysolde berdiri di sana, di belakang para bangsawan, sendirian, sebab orang tidak berani berdiri di dekatnya. Kerudungnya turun sampai ke dagu. Ia tidak melihat kepada Oswin. Ia menahan napas. Kemudian abu itu masuk ke tenggorokan Isaura, dan ia terbatuk, sekali, dan di balik kerudung itu Ysolde terbatuk juga.

“Oswin Dray,” panggil Odile Marsh. Suaranya mengejutkan. Suara itu besar dan bulat, dan orang di barisan paling belakang menegakkan punggung. “Oswin Dray. Oswin Dray. Kami sudah menghitungnya. Ia lunas.”

Wajahnya ditutup. Lilin itu diberikan kepada Isaura, lilin lebah, dengan sumbu yang putih. Adat menyuruh lilin itu ditaruh di dekat bahu, tanpa dinyalakan. Api hanya untuk yang hidup. Orang mati tidak takut pada apa pun.

Bagaimana mereka tahu?

Isaura berdiri dengan lilin itu. Orang-orang menunggu. Ia memikirkan sebuah garis cahaya di bawah pintu. Selama empat tahun, setiap kali ia pulang larut dengan perasaan bahwa seluruh negeri ini akan runtuh kalau ia tidur, ada garis itu, dan ia akan berpikir, *ada yang masih bangun.* Ia mengeluarkan batu api dari sakunya.

Goresan itu sangat keras di atas bukit yang sunyi. Orang menarik napas. Seorang bibi dari wangsa Lorne membuat tanda di dadanya, dan Hesper menyikutnya.

“Dia bekerja sampai malam,” kata Isaura kepada mereka semua. “Dia akan perlu lampu.”

Lalu ia membungkuk, begitu rendah sampai rambutnya menyentuh kain itu, dan mengatakan sesuatu yang bukan untuk siapa-siapa selain orang yang di dalamnya. “Pagi-pagi sekali,” bisiknya. “Aku datang pagi-pagi sekali. Aku membawa roti. Setengah jam itu masih milikmu, kapan pun kamu mau menagihnya.” Ia tidak menangis. Ia takut bahwa kalau ia mulai di sini, seseorang di seberang makam akan tahu di mana tempatnya.

Nyala itu naik, kecil, kuning, dan berdiri selama satu detik di udara yang tidak bergerak. Lalu nyala itu merebahkan diri ke arah para bangsawan. Orang-orang yang dilewatinya menyingkir tanpa tahu kenapa, dan di ujung lorong yang terbuka itu berdiri Ysolde.

Kedua tangannya ada di sisi tubuhnya. Ia tidak melakukan apa-apa. Isaura, yang sudah hafal tanda-tandanya, bisa melihatnya dengan jelas. Tidak ada nyanyian. Tidak ada madu selain madu Oswin. Untuk pertama kali ia melihat bahwa nyala itu tidak menunjuk ke wajah kakaknya, tetapi sedikit melewatinya, ke atas bahu Ysolde, ke tempat yang tidak ada siapa-siapa.

Odile Marsh melihatnya juga.

Perempuan tua itu seharusnya sudah selesai. Doa penutup sudah diucapkan.

Tetapi ia mengangkat tangannya yang tua, dan memulai doa yang lain. Kata-katanya begitu tua sampai Isaura hanya menangkap separuh. *Engkau yang berdiri di belakang yang berutang. Engkau yang bertanya siapa. Di sini tidak ada yang menunggak. Lewatlah, Penagih, dan jangan berhenti.*

Sepanjang doa itu mata Odile tidak lepas dari kerudung hitam di seberang makam, dan ada yang terjadi di wajahnya. Wajah itu tidak marah dan tidak takut. Wajah itu mencari-cari. Isaura mengenalnya. Begitulah wajah Bet Hollis dengan secarik beludru, menurut cerita Maren. Begitulah wajah Nell Arden dengan sebuah mangkuk.

“Maaf,” kata Odile Marsh kepada Ysolde, ketika orang-orang mulai turun. Ia harus mendongak. “Nona pernah ke Fenholt?”

“Banyak nyamuknya, kudengar,” kata Ysolde.

“Aku merasa ….” Perempuan tua itu mengusap jari-jarinya, satu demi satu. “Sudahlah. Mataku.”

Ysolde mengangguk dengan sopan. Kemudian ia berpaling, sedikit terlalu cepat. Ujung kerudungnya tersangkut di semak, dan ia menariknya sampai robek daripada berhenti untuk melepaskannya.

“Suruh dia tinggal,” kata Maren Holt di dekat telinga Isaura. Ia juga memperhatikan. Tugasnya memang itu. “Ada kamar di Rumah Tinta. Bilang ada catatan pemakaman yang harus diperiksa. Memang ada.”

* * *

Pada hari kelima belas Ysolde membawa roti.

Hari sudah gelap. Isaura duduk di kamarnya dengan surat-surat Vessaly, dan Wren tidur dengan mulut terbuka di ranjang yang kecil. Ketukan itu begitu pelan sehingga ia tidak langsung mengenalinya. Ysolde tidak pernah mengetuk.

“Masuk,” kata Isaura.

Roti itu ada di atas papan. Bentuknya bulat dan tinggi, cokelat keemasan dari pinggir sampai ke tengah. Kulitnya merekah di atas dalam satu garis yang indah. Tidak ada setitik pun yang hitam; Isaura mendapati dirinya mencarinya, di pinggir, di bawah, dan tidak menemukannya. Bau itu memenuhi kamar, bau yang lengkap, ragi, mentega, garam. Kaki Isaura hampir berdiri sendiri.

“Tiga belas kali,” kata Ysolde. Ada tepung di alisnya. Di punggung tangannya ada bekas luka bakar baru, sejajar dengan yang lama. Ia menaruh papan itu di atas meja, di atas surat-surat, mundur, dan menunggu dengan tangan di belakang punggung. “Perempuan di Gang Ragi itu bilang aku membuka tungkunya terlalu sering. Ternyata harus *ditinggal*. Orang harus percaya saja.” Ia berhenti. “Yang ini tidak gosong.”

Isaura melihat itu. Ia melihat roti yang pertama di hadapannya, musim semi yang basah itu, hitam di luar dan mentah di dalam, dan orang yang mempertahankannya seperti mempertahankan sebuah perbatasan. Ia melihat separuh musim panas berisi roti yang buruk. Kakaknya bisa membuatnya dengan benar. Ia belajar. Ia pergi ke Gang Ragi, menerima teguran tiga belas kali, membuat roti yang sempurna, dan membawanya ke sini. Isaura mendapati bahwa ia sendiri ingin menaruh kepala di atas meja, di sebelah roti itu, dan meraung.

“Terima kasih,” katanya. “Indah sekali.”

“Kamu belum mencicipinya.”

“Aku sudah makan. Akan kusuruh orang mengantarnya ke rumah sakit. Mereka pasti senang.”

Mereka berdua diam. Uap naik dari rekahan itu, lurus sebentar, lalu miring.

“Itu untukmu,” kata Ysolde.

“Terima kasih,” kata Isaura lagi, dengan ramah, dan mengambil penanya.

Isaura tidak mendongak sampai kakaknya pergi. Ia tidak menyuruh orang mengantar roti itu ke mana pun. Ia membiarkannya di sana sepanjang malam dan melihatnya menjadi dingin. Pada pagi hari roti itu sudah keras. Ia menyimpannya di dalam lemari, di balik mantel musim dingin, karena ia tidak sanggup membuangnya dan tidak sanggup melihatnya.

* * *

Sesudah itu datang hujan. Daun-daun turun, dan musim gugur lewat pertengahannya.

Ysolde menjadi lebih kurus. Ia melepaskan satu demi satu semua yang biasa dipakainya sebagai senjata. Ia tidak lagi menghina siapa-siapa. Ia menaati setiap larangan sampai ke hurufnya; ia berdiri di luar pintu Dewan, tepat di belakang ambangnya, dan menyuruh orang yang berlutut supaya berdiri. Mereka berdiri, dan menangis. Kadang-kadang Isaura terbangun pada malam hari dan tahu bahwa ada orang duduk di lantai di balik pintunya yang terkunci. Tidak ada bunyinya. Hanya di bawah pintu itu nyala lilinnya sendiri, dari dalam, miring ke sana.

Yang mengejutkan Isaura adalah bahwa ia merasakannya. Ikatan itu dua arah. Ada nyeri yang tumpul di bawah tulang dadanya yang bukan miliknya, atau bukan hanya miliknya, dan nyeri itu tidak pernah berhenti, juga ketika ia sedang menulis tentang ongkos jembatan. Kakaknya bisa ditikam, dimaki, dan dilempar ke dalam peti. Ysolde pernah dibenci oleh ahlinya. Dalam hal kebencian ia tahu ke mana harus menaruh kakinya. Ia sama sekali tidak tahu apa yang harus dilakukan dengan pintu yang ditutup pelan-pelan.

*Jadi di situ*, pikir ratu yang di dalam dirinya, yang berhati dingin dan tidak pernah tidur. *Di situ tempatnya.* Adik yang di dalam dirinya mengunyah bibirnya sampai berdarah.

Pada suatu malam, ketika Wren sudah tertidur, suara itu datang lewat kayu.

“Panggil aku monster.”

Isaura menaruh sisirnya.

“Ayolah,” kata Ysolde di balik pintu. Ia mencoba membuatnya terdengar seperti olok-olok. Suaranya serak dan terlalu dekat; ia pasti menempelkan mulutnya di celah. “Kamu pintar soal itu. Di gunung itu kamu menamparku. Kamu ingat? Merahnya tidak hilang sampai sore. Kita berdua, seperti badut. Itu bagus.” Ada bunyi kuku di kayu, sekali. “Lakukan lagi. Aku tidak akan membalas. Aku bahkan tidak akan bilang apa-apa.”

Hujan di atap. Isaura membuka kunci, dan menarik pintu itu selebar bahunya.

Ysolde bangkit dengan cepat dari lantai. Rambutnya tidak dikepang. Di dalam cahaya yang miring itu ia kelihatan enam belas, atau seratus. Ia tidak membawa apa-apa kali ini, tidak ada piring, tidak ada roti. Kedua tangannya terbuka. Isaura melihat bahwa ia sudah kehabisan benda untuk dibawa.

“Sudah larut, Tuan Putri,” kata Isaura.

“*Jangan*.”

“Sebaiknya Tuan Putri tidur.”

“Isa.” Bibir itu gemetar, digigit, lalu gemetar lagi. “Kumohon—”

Kata itu berdiri di udara di antara mereka. Isaura pernah mendengar yang seperti itu diucapkan kepada kegelapan. Kepada orang yang hidup, belum pernah.

Kalau ia menjawab, sekarang, dengan satu kata saja, dengan *Kak*, semuanya akan selesai. Ia akan mendapatkan kembali selendang itu, tujuh mangkuk kaldu, dan tangan di rambutnya. Oswin akan tetap ada di bukit. Dan musim dingin nanti seseorang akan membuatnya lelah, seorang duta, seorang bangsawan, dan ia akan mengeluh di lantai sebuah kamar. Seluruh tubuhnya condong ke arah pintu itu seperti nyala. Ia berpegangan pada kayunya.

“Selamat malam,” katanya, dan menutup pintu itu pelan-pelan, sampai lidah kuncinya masuk.

Malam itu Isaura bermimpi.

Padang di Fernhallow, saat senja. Ia berdiri di depan pintu dapur itu, di tangga batu, tanpa alas kaki. Cahaya kuning keluar dari celah di bawah pintu. Ia mencium bau roti di dalam, yang gosong, yang benar. Ia mendengar kursi digeser. Seseorang berjalan mondar-mandir di atas batu, berhenti, lalu berjalan lagi. Isaura tahu bahwa mejanya sudah diatur untuk dua orang. Orang di dalam itu sedang mendengarkan, dan tahu bahwa ada yang berdiri di luar.

Tangan Isaura sudah terangkat. Buku-buku jarinya hanya sejengkal dari kayu itu.

Ia berdiri di sana sampai pagi, dan tidak mengetuk.

Ketika mereka bertemu di meja sarapan, mata Ysolde bengkak, dan ada tepung di bawah kukunya. Isaura menarik lengan bajunya sendiri untuk menutupi pergelangan tangan. Di sana juga ada tepung. Mereka berdua melihatnya. Isaura menuangkan teh, dan menanyakan apakah Tuan Putri tidur nyenyak.

“Ya, terima kasih,” kata Ysolde. Suaranya kecil, dan ia menunduk ke cangkirnya. “Yang Mulia.”

Tiga hari kemudian setiap orang di istana menerima undangan, dari duta besar sampai ke pencuci piring. Kertasnya tebal, dan ditulis tangan satu per satu. *Taman istana, esok sore. Ada yang ingin kuperlihatkan.* Orang-orang menduga-duga dengan gembira apa itu. Undangan yang untuk Isaura sama persis dengan yang lain, sampai ke titiknya. Hanya tintanya melebar di satu tempat, pada kata *kuperlihatkan*, seperti kalau seseorang menahan penanya di atas kertas dan memikirkan orang yang akan membacanya.

Isaura menaruh kertas itu di meja. Dua ratus undangan, dan ia tahu bahwa semuanya untuk satu orang.`
},
{
  id: "b30", label: "Bab 30", title: "Suara Pip",
  scene: "assets/images/scenes/s30.webp", mood: "garden", ambient: ["night"], music: "dread",
  text: `*Anselm Vey, imam. Menulis surat yang bagus.*

Maren Holt tidak suka taman. Benda-benda di sana tidak berlabel, dan mati tanpa memberi tahu siapa-siapa.

Tetapi undangan itu ditulis untuk semua orang, jadi ia berdiri di antara semua orang, di belakang bahu kiri ratu, sebab dari sana ia bisa melihat tangan. Dua ratus orang memenuhi teras dan tangga. Para duta besar memakai bulu. Para pencuci piring berjinjit.

Di bawah mereka terbentang taman istana pada paruh kedua musim gugur, dan tidak ada gunanya memperhalusnya. Semak mawar tinggal kawat. Kolamnya berisi daun. Musim panas yang ajaib itu entah kenapa melewatinya, seakan tanah di sini sudah punya urusan lain. Yang paling buruk petak di sepanjang dinding sayap timur. Di sana, kata tukang kebun, sudah lebih dari dua puluh tahun tidak ada yang mau tumbuh dengan benar.

Orang-orang mengusap hidung, dan saling bertanya apa yang akan diperlihatkan, dan di mana kuenya.

Maren melihat ke manset kirinya. *Ysolde*, bunyi tulisan di sana, dengan tinta, di sisi dalam. *Kakak ratu. Rambut hitam, mata merah.* Ia menyalinnya setiap pagi. Pada malam hari kata itu masih ada di kain tetapi sudah tidak ada di kepalanya, dan wajah itu menyusul sesudahnya. Orang lain di istana menyebutnya *Nona* dan tidak merasa ada yang hilang. Maren merasa. Menurutnya itu satu-satunya kelebihan yang ia punya, dan ia tidak menikmatinya.

Ysolde Velmere berjalan turun ke tengah rumput. Ia memakai gaun hitam yang polos. Tidak ada yang ditahan-tahan di wajahnya hari ini. Ia kelihatan seperti orang yang sudah menaruh seluruh isi rumahnya di atas satu lemparan dadu. Ia melihat ke teras, ke satu orang saja, dan menunggu sampai yakin orang itu melihat.

Lalu ia berlutut dan menaruh kedua telapak tangannya di tanah.

Mula-mula yang datang bau. Madu, dan di bawahnya abu. Obor-obor di tangga merebah.

Kemudian sebatang ranting mawar di dekat kolam menjadi hijau, dari pangkal sampai ke ujung, secepat orang menarik benang. Sebuah kuncup. Sepuluh. Seseorang memekik. Rumput itu bangkit seperti bulu punggung kucing, dan dari rumput itu keluar bunga-bunga yang musimnya tidak pernah bertemu, bakung, bunga lonceng, aster, dan bintang-bintang kuning yang kecil yang hanya tumbuh di pegunungan pada bulan pertama musim semi.

Mawar memanjat dinding. Mawar memanjat patung Raja Orrin sampai ke dagunya. Pohon apel yang tua di sudut, yang sudah tiga kali diperintahkan untuk ditebang, bergetar dan meledak menjadi putih, dan kelopaknya jatuh perlahan ke atas dua ratus wajah yang menengadah.

Tidak ada yang bersuara. Sesudah itu semua orang bersuara. Kepala juru masak menangis. Duta Vessaly melepaskan topinya. Seorang anak dapur berlari ke tengah-tengahnya dengan tangan terbuka, dan tidak ada yang menyuruhnya kembali.

Ysolde sudah berdiri. Ada tanah di lututnya. Ia berjalan naik menembus tepuk tangan itu, tanpa melihat kepada siapa pun yang bertepuk, dan berhenti satu anak tangga di bawah ratu.

“Nah?” katanya. Napasnya agak pendek. Ada kelopak di rambutnya.

“Indah,” kata Isaura Velmere.

Ratu mengatakannya dengan datar dan sopan, seperti orang memuji taplak. Maren melihat tangannya. Tangan itu memegang tepi pagar teras, dan buku-buku jarinya putih.

Cahaya di wajah Ysolde goyah.

“Siapa yang membayarnya?” tanya Isaura. Suaranya cukup keras untuk tiga baris pertama.

Senyum itu lenyap. Lenyapnya hanya sekejap, dan dari teras mungkin orang mengira ada awan lewat. Tetapi pekerjaan Maren adalah memperhatikan tempat-tempat yang kosong, dan ia berani bersumpah bahwa pada saat itu gadis itu tidak mendengar suara ratu. Ia mendengar suara orang lain, menanyakan hal yang sama, dengan kata-kata yang sama, di tempat yang lain. Mulutnya sedikit terbuka. Ia kelihatan sangat muda, dan ketakutan.

Kemudian senyum itu kembali, dan kali ini ada giginya. Ysolde naik satu anak tangga lagi. Ia membungkuk, seakan hendak mencium pipi adiknya, dan mulutnya berhenti di dekat telinga.

“Tukang kebunmu,” bisiknya. “Dia yang bertanya apa taman ini bisa hidup lagi. Kemarin. Tiga musim dia menyiram ranting, katanya. Kasihan sekali.” Hening sebentar. “Aku memberitahumu, Yang Mulia.”

Di bawah sana orang masih bertepuk tangan.

Tidak ada yang mendengarnya selain Isaura, dan perempuan di belakang bahu kirinya, yang tidak diperhitungkan Ysolde karena dianggapnya tidak penting. Maren mencari topi jerami. Ada satu yang selalu ada di antara semak-semak itu, setiap musim, dengan orang tua yang menggerutu di bawahnya. Ia menemukannya. Topi itu tergantung pada gagang sekop di sebelah pondok perkakas, dan di sekelilingnya mawar sedang mekar.

Isaura tidak menjerit. Hanya satu orang yang cukup dekat untuk melihat bahwa ia menutup mata, dan berapa lama.

“Terima kasih sudah memberi tahu, Tuan Putri,” katanya.

* * *

Orang tidak mau pulang. Mereka berjalan-jalan di antara bunga itu, memetiknya, menyelipkannya di telinga masing-masing, dan ada yang mengambil kecapi. Maren seharusnya pergi mencari jenazah. Ia sudah sampai di anak tangga yang paling bawah ketika ia mendengarnya.

Mula-mula Maren mengira itu anak-anak dapur. Suaranya tipis dan jauh, beberapa anak, bernyanyi bersama. Lagu itu tidak ia kenal. Atau ia kenal; ada satu kalimatnya yang melintas seperti wajah di jendela. Ia menoleh ke arah dapur. Anak-anak dapur sedang makan kue, semuanya, dengan mulut penuh.

Nyanyian itu datang dari bawah mawar.

Ia berjalan ke sana. Ia melakukannya seperti ia melakukan semua hal, dengan teratur, dari satu petak ke petak berikutnya. Di dekat kolam nyanyian itu melemah. Di bawah pohon apel nyanyian itu hilang. Di sepanjang dinding sayap timur, di tempat bunga-bunga paling lebat, lagunya menjadi jelas. Maren berlutut di atas rumput, dengan rok arsipnya yang bagus, dan memiringkan kepala.

Seorang perempuan bangsawan bertanya apakah ada yang hilang. Maren berkata, “Jarum.”

Sepuluh suara, atau sebelas, atau dua belas. Mereka bernyanyi dengan baik. Seseorang telah mengajari mereka, dan mereka sudah berlatih lama sekali. Nadanya bersih dan tidak ada yang mengambil napas. Itu yang pertama kali disadarinya, bahwa tidak ada yang mengambil napas.

Bait itu berputar sampai ke ujungnya dan mulai lagi. *Tidurlah, gandum kecil, jangan takut gelap.*

Dan di belakang semua suara yang bersih itu ada satu yang tidak ikut barisan. Ia bernyanyi lebih keras daripada yang lain. Ia bernyanyi dengan sepenuh hati. Pada setiap awal baris ia tertinggal, sedikit saja, dan pada setiap akhir baris ia tiba dengan gembira, sendirian, ketika semua orang sudah selesai.

Setengah ketukan.

Maren tidak bergerak.

Ada sebuah panci, yang besar, yang untuk kaldu, dan seorang anak perempuan yang harus masuk sampai ke pinggang supaya bisa menggosok dasarnya. Suaranya keluar dari sana bergema seperti suara raja. *Kamu terlambat lagi*, kata Maren. Maren sebelas tahun waktu itu, dan malu kepada para koki. *Aku tidak terlambat*, kata panci itu. *Kalian yang buru-buru.*

Selama dua puluh tiga tahun Maren sudah mencari ke mana-mana. Ia mencari di daftar pelabuhan, di buku catatan rumah yatim, di antara nama para perempuan yang digantung. Setiap kali melewati tukang cuci di jalan ia melihat apakah telinga orang itu mencuat. Pip akan berumur tiga puluh satu tahun. Maren sudah tahu bagaimana akan memarahinya. Ia sudah menyusun kalimatnya, dan memperbaikinya setiap tahun. *Sebentar itu berapa lama, menurutmu?* begitu mulainya.

Suara itu masih delapan tahun.

“Pip,” kata Maren kepada tanah. Tidak ada suara yang keluar. Ia mencoba lagi. “Pip. Ini Mar.”

Bait itu berputar. Mereka tidak bisa mendengarnya, atau tidak boleh berhenti. Suara yang terlambat itu sampai ke ujung baris, senang sekali, dan mulai lagi dari permulaan.

Maren sadar ia sedang mencengkeram rumput dengan kedua tangan. Akarnya terangkat sedikit. Tanah di bawahnya gelap, gembur, dan hangat. Ia melepaskannya. Ia menepuk-nepuk rumput itu kembali ke tempatnya, dengan sangat hati-hati, seperti orang membetulkan selimut.

Bayangan seseorang jatuh di atas tangannya.

“Kamu kehilangan sesuatu?”

Maren tidak mengangkat kepala, karena kalau ia mengangkatnya, wajahnya akan kelihatan. Karena itulah yang dilihatnya hanya bagian bawah. Ysolde Velmere sedang mengangkat ujung roknya supaya tidak basah oleh rumput. Kulit abu-abu yang lembut. Gesper perak berbentuk daun. Yang kiri patah separuh.

Ujung sepatu itu menghadap ke arah Maren.

“Jarum, Nona,” kata Maren Holt. Suaranya sangat biasa. Ia akan bangga akan hal itu kelak, kalau sudah sanggup. “Sudah ketemu.”

Sepatu itu menunggu sebentar. Lalu sepatu itu berbalik dan pergi, dengan langkah yang tenang, tidak terburu-buru. Maren mengenal bunyinya di atas batu.

* * *

Di Rumah Tinta ia menyalakan ketiga lampunya.

Ia mencuci tangan. Ia menyingkirkan peta dengan jarum-jarum itu. Kemudian ia menggelar kertas yang bersih, menarik garis, dan bekerja, sebab kalau ia tidak bekerja ia akan mulai mengeluarkan bunyi, dan di ruang sebelah Odile Marsh sedang tidur.

Di sebelah kiri ia menulis tanggal-tanggal hilangnya. Ia hafal. Idony Pell, malam tanggal empat, bulan ketiga, 390. Wat Sedge. Merrin Tate. Tiga belas malam dalam dua tahun lebih sedikit.

Di sebelah kanan ia menulis dari buku belanja dapur, yang selama ini ia simpan karena bubur tanpa kismis. Ia belum pernah menaruh keduanya bersebelahan. Untuk apa? Yang satu daftar anak. Yang satu daftar lobak.

*Madu, satu tempayan, untuk kamar anak-anak, atas permintaan Putri*. Kata terakhir itu hilang, tentu; yang ada di sana hanya kertas yang tergores. Tetapi tanggalnya ada. Tanggal lima, bulan ketiga. Tempayan yang berikutnya, sehari sesudah Wat Sedge. Yang berikutnya, sehari sesudah Merrin.

Orang tidak menghapus madu, sebab madu itu tidak berarti apa-apa.

Tiga belas malam, tiga belas tempayan. Ia memeriksanya dari bawah ke atas, kemudian dari atas ke bawah, kemudian ia menutup salah satu kolom dengan penggaris dan melakukannya lagi. Ia ingin salah satu di antaranya meleset. Satu saja sudah cukup. Orang bisa hidup lama sekali dari satu tanggal yang meleset.

Lalu sepatu itu. Ia pernah melihat daftar barang sayap timur yang disusun pada musim gugur 392, ketika seseorang diperintahkan mengosongkan sebuah kamar dan tidak diberi tahu kamar siapa. Tempat tidur, dibakar. Gaun, sebelas, dibakar. Buku, mainan, sisir. Orang itu bekerja dengan teliti. Tetapi di bagian belakang, dengan tulisan lain, ada catatan dari penjaga gudang, yang agaknya tidak suka pemborosan. *Satu peti pakaian lama, tidak jelas milik siapa. Kulitnya masih bagus. Disimpan.*

Kaki Ysolde tidak berubah. Perempuan itu turun ke gudang pada suatu hari di musim panas ini, membuka sebuah peti, dan menemukan sepatunya. Masih pas.

Maren bersandar.

Ia mencoba melihat malam itu sekali lagi. Pintu itu, setengah terbuka. Lampu yang tidak menyala. Sepatu, rok, tangan. Naik, naik. Dan untuk pertama kali dalam dua puluh tiga tahun ada sesuatu di atas sana. Ia tidak ingat. Tempat itu masih kosong, dengan tepinya yang rata. Tetapi kini ia tahu wajah yang mana yang harus ditaruh di dalamnya, dan wajah itu tersenyum, berumur enam belas tahun, dengan mata yang mungkin belum merah. *Aku tidak suka sendirian.*

Jadi bukan ingatan Maren yang rusak. Tidak pernah ada yang rusak padanya.

Maren selalu mengira bahwa kalau hari ini datang, ia akan merasa lega.

* * *

Ratu sedang duduk di lantai kamarnya, di antara ranjang yang besar dan yang kecil. Di pangkuannya ada topi jerami.

“Mereka menemukannya di pondok perkakas,” kata Isaura Velmere. “Di atas karung benih. Orang mengira dia tertidur, dan membiarkannya, supaya tidak ketinggalan musiknya.” Ia mengatakannya kepada topi itu. “Namanya Garret Lowe. Dia pernah membiarkanku memakan semua buah berinya, dan mengatakan kepada Ayah bahwa itu burung. Aku tidak tahu kalau dia—aku tidak tahu dia ingin sekali tamannya hidup lagi. Dia tidak pernah bilang kepadaku. Dia bilang kepada *dia*.”

Anak itu tidur di ranjang kecil. Maren menunggu sampai yakin. Ia mengeluarkan daftar itu dari sakunya, yang asli, yang sudah empat kali ia salin sejak berumur dua belas dan yang lipatannya sudah hampir putus. Ia tidak memberikannya. Ia menaruhnya di lantai, dan memutarnya, supaya bisa dibaca.

“Tiga belas,” katanya. “Tahun 389 sampai 391. Anak-anak pelayan istana ini. Kepala rumah tangga yang waktu itu mengatakan mereka kabur.”

Isaura membacanya. Maren melihat matanya turun dari baris ke baris, dan kembali ke atas. *Pip Holt, 8.* Mata itu berhenti pada nama yang kedua.

“Holt,” kata Isaura.

“Ya.”

“Kamu tidak pernah—”

“Yang Mulia tidak pernah bertanya. Tidak ada yang bertanya. Tidak apa-apa.” Ia mengatakan sisanya dengan urut, tanggal, madu, sepatu. Ia tidak menyebut nama siapa yang memakainya. Ketika sampai kepada nyanyian itu, ia harus berhenti dan memeriksa jahitan di mansetnya. “Suaranya setengah ketukan terlambat. Dia memang selalu begitu. Saya tidak salah dengar. Saya berharap saya salah dengar.”

Lama tidak terdengar apa-apa selain napas anak itu.

Isaura sudah menjadi sangat pucat. Maren bisa melihatnya menghitung. Ia melihat gua itu di matanya, dan sebuah pondok, dan setiap malam ketika sekumpulan anak bernyanyi di balik dinding dan ia menarik selimutnya lebih tinggi. *Dia mendengarnya juga*, pikir Maren. *Dia sudah mendengarnya sejak musim semi.* Itu seharusnya membuatnya marah. Mungkin nanti.

“Maren,” kata Isaura. Tangannya bergerak di atas lantai, ke arah tangan Maren. “Aku—”

“Jangan.”

Tangan itu berhenti.

“Saya tidak memerlukan itu,” kata Maren. “Orang sudah menghibur saya. Saya diberi kue.” Ia mendengar suaranya sendiri, kering seperti rak. “Saya juga tidak minta dia digantung. Saya tahu apa yang terjadi pada Yang Mulia kalau dia digantung, dan saya tahu siapa yang mati sesudah itu. Saya bisa membaca. Saya cuma ingin tahu dia di mana.”

Isaura menarik tangannya kembali, dan menaruhnya di atas topi.

“Saya sudah menyusun banyak pertanyaan, selama ini,” kata Maren. “Kenapa. Apa dia takut. Apa dia memanggil saya. Lama-lama saya buang satu-satu, karena tidak ada jawabannya yang bisa saya bawa pulang. Tinggal yang itu. Ibu kami menanyakannya sampai mati. *Di mana.* Orang yang tidak dikubur itu tidak pernah selesai, Yang Mulia. Setiap malam harus dicari lagi.”

“Aku akan menanyakannya kepadanya,” kata Isaura.

“Dia tidak akan menjawab. Tidak kalau Yang Mulia berkata *terima kasih* sesudahnya.”

Untuk pertama kali malam itu ratu mengangkat wajahnya. Maren tidak memalingkan mata. Mereka bukan teman. Mungkin mereka tidak akan pernah berteman; ada satu orang yang berdiri di antara mereka, dengan sepatu yang bagus. Tetapi dua orang yang sama-sama tidak bisa tidur dapat juga memakai satu meja.

“Aku perlu tahu semuanya,” kata Isaura pelan. “Semuanya, Maren. Bukan cuma yang bisa kutanggung. Peta itu, buku Oswin, anak-anak ini. Berapa lama lagi?”

“Beberapa hari. Kalau tidak ada yang meninggal.”

“Kalau begitu, jangan ada yang meninggal,” kata Isaura Velmere. Itu separuh perintah, dan separuh yang lain bukan.

Ia membuka Buku Nama di lantai, di dalam cahaya lampu kecil. Ia menulis *Garret Lowe, tukang kebun. Bohong kepada Raja soal burung.* Ia menunggu tintanya kering.

Kemudian ia menarik daftar yang hampir putus itu ke dekatnya, tanpa menyentuh lipatannya, dan mulai menyalin. Pip Holt. Tilda Wray. Hob Fenner. Nessa Croft. Ia menulis pelan, dengan tulisan yang paling bagus yang ia punya. Sesudah setiap nama ia melihat kepada Maren, dan Maren menyebutkan satu hal. Bisa bersiul lewat lubang gigi. Takut pada angsa. Tidak bisa tidur tanpa celemek. Dua belas nama.

Pada baris yang ketiga belas penanya berhenti.

“Tidak ada yang tahu,” kata Maren. “Baru seminggu di dapur. Rambutnya dikepang.”

Isaura tidak menulis *seorang anak*. Ia tidak menulis tanda tanya. Ia memindahkan penanya satu baris ke bawah, dan membiarkan yang satu itu kosong, selebar sebuah nama.

* * *

Pada jam yang sama, di gerbang timur, para penjaga sedang memainkan dadu di bawah lengkung batu ketika seseorang keluar dari kabut.

Mereka mengira itu anak laki-laki. Rambutnya dipotong dengan pisau, dan tidak rata. Selembar selimut dililitkan di badannya, dan dari pinggang ke bawah ia sewarna dengan rawa. Ia berjalan seperti orang yang sudah lama tidak lagi merasakan kakinya, dan tangannya memegang sebuah mangkuk kecil yang sompek pinggirnya, dengan dua tangan, seperti kalau di dalamnya masih ada isinya.

“Dapur umum tutup,” kata salah seorang penjaga, tidak dengan kasar. “Balik besok pagi, Dik.”

Gadis itu melihat ke lampu di atas kepalanya. Ia memeriksa ke mana nyalanya condong. Baru sesudah itu ia melihat kepada mereka.

“Aku mau bertemu Ratu,” katanya.

Seseorang tertawa. Gadis itu menunggu sampai tawa itu selesai. Ia tampaknya punya banyak waktu.

“Bilang kepadanya aku dari Dunmarrow,” katanya. “Bilang aku hafal semuanya.”`
},
{
  id: "b31", label: "Bab 31", title: "Dua Saksi",
  scene: "assets/images/scenes/s31.webp", mood: "town", ambient: ["rain", "night"], music: "theme",
  text: `*Edda Marrin, dari Dunmarrow. Tidak pernah memuji orang tanpa menyebut satu cacatnya, supaya yang dipuji tidak besar kepala.*

Di atas meja dapur Nell Arden ada satu roti yang tidak dijual.

Isaura melihatnya karena ia mencari sesuatu yang bisa dilihat. Roti itu kecil dan bulat, dan ditaruh di ujung meja di atas selembar kain bersih, jauh dari yang lain. Seorang pembeli tadi mengulurkan tangan ke sana, dan Nell menepuk tangan itu dengan sendok.

“Yang itu sudah ada yang punya,” katanya.

“Siapa, Bu?” tanya Joss. Ia baru masuk lewat pintu belakang, dan ada jerami di bahunya.

Nell membuka mulut. Ia melihat ke roti itu, lalu ke laki-laki pincang yang rasanya belum pernah dilihatnya. “Setiap pagi kusisihkan satu,” katanya. “Tidak tahu untuk siapa. Kalau tidak kulakukan, seharian aku merasa ada yang tertinggal di tungku.” Ia mengangkat bahu, malu. “Kamu lapar? Kelihatannya kamu lapar. Ambil saja.”

Joss mengambilnya. Ia memegangnya dengan dua tangan, dan sebentar tidak dapat mengunyah.

“Ada yang mau kukenalkan,” katanya kepada Isaura ketika Nell sudah kembali ke depan. “Dia datang dua malam lalu. Penjaga di gerbang timur mengusirnya, jadi dia duduk di depan gerbang, dan dia masih duduk di sana waktu aku lewat dengan gerobak kulit kentang. Kubilang aku kenal Ratu. Dia bertanya apa buktinya. Kubilang tidak ada.” Ia menyeka tepung dari dagunya. “Rupanya itu jawaban yang benar. Dia di gudang. Jangan berdiri di antara dia dan pintu.”

* * *

Gadis itu tujuh belas tahun, atau empat puluh.

Ia duduk di atas karung tepung dengan punggung ke dinding. Seseorang memberinya baju Nell, yang bisa memuat dua orang seperti dia. Kakinya terbungkus kain sampai ke lutut. Di pangkuannya ada sebuah mangkuk kecil yang sompek, dan tangannya tidak pernah melepaskannya, juga ketika ia melihat siapa yang masuk, melihat kerudung itu dibuka, dan mengenali wajah yang ada di uang.

“Kau yang menulis surat itu,” katanya.

“Iya.”

“Yang ada *itu salahku*.”

“Iya,” kata Isaura. “Aku—”

“Jangan bicara dulu.” Suara itu serak dan sangat datar. “Aku sudah menghafalnya sejak desa. Kalau diajak bicara, urutannya hilang. Kau punya buku? Orang bilang kau punya buku.”

Isaura duduk di lantai, di atas tepung yang tumpah. Ia membuka Buku Nama di atas lututnya. Joss menaruh lampu di dekatnya dan membuka tempat tinta. Tidak seorang pun bertanya desa mana.

“Agnes Harrow,” kata Sella Marrin.

Ia mengatakannya kepada mangkuk itu. Ia tidak cepat dan tidak lambat. Sesudah setiap nama ia menunggu bunyi pena berhenti.

Suaminya, Osric Harrow. Si kembar yang besar. Tuck Weller, yang punya garpu itu untuk lobak. Joan Pask, Kit Pask, empat bulan. Wilf Gant, yang tuli.

Pada nama yang kedua belas Isaura melihat bahwa tidak ada tanda tanya di antara mereka, tidak ada orang yang *barangkali*. Pada nama yang ketiga puluh pergelangannya mulai sakit, dan ia menulis lebih rapat. Kepala desa yang bukan pembaca yang baik. Tukang roda, anak perempuannya yang sembilan belas tahun, dan bakal suaminya. Seorang laki-laki yang bersiul.

Gadis itu tidak menangis. Hanya satu kali suaranya berubah, pada nama yang keenam puluh tiga, menjadi suara orang lain, tinggi dan mengantuk.

“Bram Marrin,” katanya. “Tujuh. Dia punya topi baja.”

Isaura menulisnya. Ia melihat ke mangkuk itu.

“Edda Marrin,” kata Sella. “Sudah. Enam puluh empat. Boleh dihitung.”

Isaura menghitungnya. Ia menghitungnya dengan ujung jari, baris demi baris, sebab itu yang diminta, dan sebab selama ia menghitung ia belum perlu tahu. *Desanya tenang sekali.* Bir yang dingin, orang menari, sehelai kain peneduh. *Kamu melakukannya dengan baik*, kata Isaura, dan bahunya turun satu jari.

“Enam puluh empat,” katanya. “Sekarang boleh kutanya?”

Gadis itu mengangguk. Lalu ia menceritakannya, dan mulai dari hal yang kecil.

* * *

Ia bercerita tentang garpu taman. Ia bercerita tentang karung-karung gandum dengan cap mahkota, tentang seorang gadis bergaun hitam yang bersopan santun seperti orang kota, dan yang bertanya siapa di antara mereka yang paling pandai bercerita. Ia bercerita tentang ibunya yang diangkat dari tanah di depan semua orang, lalu berhenti, dan mengerutkan kening. “Yang sendok itu jangan ditulis,” katanya. “Dia tidak mau.”

Sesudah itu ia bercerita tentang lampu-lampu yang rebah padahal tidak ada angin, dan bagaimana orang-orang itu bergeser duduknya supaya tetangganya kebagian tempat. Joss berhenti mengunyah. Ia menaruh roti itu.

“Aku disuruh ke barat,” kata Sella. “Ke desa-desa di pesisir, supaya mereka takut. Jadi aku ke selatan. Semua jalan ke sini dijaga orang yang tersenyum, dengan jerami di pergelangan. Aku lewat rawa.”

Ia mengerutkan kening kepada kakinya, seolah kaki itu bercerita bagian yang salah. “Aku tidak tahu berapa lama. Aku makan akar. Lalu ada orang dengan perahu tipis, dan mantelnya sewarna air. Mereka tidak bertanya apa-apa. Mereka mencium bajuku dan berkata, *berapa?* Kubilang enam puluh empat. Mereka memberiku tempat tidur, dan malam itu empat perahu berangkat ke utara, tanpa lampu.”

“Penjaga Abu,” kata Isaura.

“Mereka memandikan semuanya. Mereka mengerjakannya malam-malam, supaya tidak ketahuan. Seminggu lebih. Ada yang pulang dan menceritakannya kepadaku, satu per satu, siapa sudah.” Untuk pertama kali tangannya bergerak di atas mangkuk itu, mengusap pinggir yang sompek. “Mereka bilang tidak bisa memakai gandum. Tidak ada tempat menaruhnya.”

“Tidak ada tempat?” tanya Isaura.

Sella melihat kepadanya. Mulutnya terbuka, dan tertutup lagi. “Nanti,” katanya. “Yang itu belum bisa.”

Di pinggir jalan ke timur ada papan dengan tulisan kapur, katanya. Isaura sudah tahu apa bunyinya sebelum gadis itu mengucapkannya. Ia mendengarnya lewat pintu, ketika ia demam, di antara takaran gandum dan apel dari Hesper Lorne, dan sesudah sembuh ia memegang lembarannya, setengah halaman. *Wabah di Dunmarrow. Jalan ditutup oleh warga setempat.*

Seorang tabib sudah dikirim. Tabib itu pulang empat hari kemudian dan berkata bahwa orang-orang yang menjaga jalan sangat ramah, dan menyuruhnya kembali demi keselamatannya sendiri. Isaura membubuhkan parafnya. Ia bahkan menulis di pinggirnya, *Kasihan. Kirim selimut.*

*Wabah.* Itu kata yang bagus. Orang berhenti mendekat kalau mendengarnya. Orang tidak meminta melihat jenazahnya. Umur lima tahun, dengan sepatu yang kesempitan dan tangan di dalam tangan pamannya, Isaura berdiri di depan sebuah guci. Seseorang mengatakan kata itu kepadanya, dan ia menurut, dan tidak bertanya lagi selama dua puluh tahun.

Sesuatu mulai bergeser di belakang kepalanya, sangat berat, seperti batu besar yang selama ini ia kira dinding.

“Kau yang menyuruhnya?” tanya Sella Marrin.

Ia bertanya dengan sangat tenang. Joss setengah berdiri. Isaura mengangkat tangan, dan Joss duduk lagi.

“Aku menyuruhnya mengantar gandum,” kata Isaura. “Aku menulis surat itu empat kali. Setiap kata di dalamnya sungguh-sungguh. Dan ketika dia pulang aku bertanya bagaimana keadaan kalian. Dia bilang desanya tenang sekali. Aku melihat bahwa itu bukan jawaban.” Ia tidak mengalihkan mata. “Aku melihatnya. Aku senang, dan aku tidak bertanya lagi.”

Gadis itu mempelajari wajahnya lama sekali. Isaura membiarkannya. Untuk ini rupanya Sella berjalan melewati rawa.

“Nah,” kata Sella akhirnya. Napasnya keluar dengan gemetar. “Kau tidak bohong. Kukira aku akan lebih senang kalau kau bohong.”

* * *

“Bagaimana lagunya?” tanya Joss.

Sella tidak mau. Lalu ia berkata bahwa seseorang harus tahu, supaya kalau mendengarnya mereka lari. Ia membasahi bibir. Suaranya rendah, dan ia menirukan bukan hanya nadanya tetapi juga orangnya, seraknya yang malas, caranya menyeret huruf yang terakhir; ia memang sepandai itu, dan Isaura merasakan setiap helai rambut di lengannya berdiri.

*Tidurlah, gandum kecil, jangan takut gelap,*

*berikan namamu, lalu—*

Di pintu sesuatu jatuh dan pecah.

Emeric Thale berdiri di ambang, di antara pecahan mangkuk adonan. Ada tepung sampai ke sikunya. Sejak musim panas ia sering dikirim ke sini, sebab Nell tidak pernah merasa perlu menyuruhnya bicara, dan sebab ia pandai memotong roti dengan sama tebal. Pisaunya masih ada di tangannya. Umurnya dua belas. Wajahnya tidak berisi apa-apa, seperti biasa, kecuali bahwa bibirnya bergerak-gerak, seperti kalau orang mencoba sebuah kunci yang berkarat, ke kiri, ke kanan.

“Dia juga makan sup di rumah kami,” kata Emeric.

Suara itu parau dan pecah di tengah. Ia sendiri tampak terkejut mendengarnya.

Tidak ada yang bergerak.

“Sup daun bawang,” katanya. “Dia bilang enak. Dia bertanya kami belajar apa.” Kata-kata itu datang satu demi satu, dengan jarak yang besar di antaranya, dan setiap kata kelihatannya harus diangkat dari sumur. “Ayah punya surat. Dia membacakannya di meja. Lalu dia bilang Ayah boleh menyimpan satu.”

“Satu surat?” kata Isaura. Ia tahu bukan surat.

“Satu anak.”

Joss memejamkan mata.

“Ayah tidak mau. Ayah menawar. Dia bilang ambil rumahnya. Dia bilang ambil dia saja. Ayah lama sekali tidak mau.” Emeric mengatakannya cepat-cepat; tampaknya itu bagian yang penting baginya, yang harus sampai lebih dulu. “Lalu Ayah bilang namaku. Dia bilang pelan-pelan. Ke piringnya. Linnet duduk di sebelahku. Kursinya satu, kami berbagi. Dia dengar.” Pisau itu mulai gemetar. “Dia dengar namaku duluan.”

“Emeric—”

“Dia hampir sembilan. Dia bilang, *Ayah? Aku di sini.* Dia kira Ayah lupa.” Bibirnya mencari, dan menemukan. “Tangannya kupegang. Lalu aku disuruh menutup mata. Aku menutup mata.” Air mata mengalir di wajahnya tanpa mengubahnya. “Ayah tidak pergi. Tidak ada yang meninggalkanku. Mereka di kebun.”

*Siapa yang tega meninggalkan anaknya sendiri?*

Isaura mendengar suaranya sendiri mengatakannya, dengan sangat baik, sambil merapikan selimut wol. Ia mengumpulkan yang lain. Tidak butuh lama. Semuanya sudah ada di sana, dan tidak satu pun disembunyikan; ia menaruhnya sendiri di tempat yang mudah ditemukan, seperti orang menaruh tagihan. Sebuah lingkaran tinta di atas meja sidang. Sepiring sup yang tidak disentuh. Seorang anak di ujung meja yang paling jauh, yang pindah tempat duduk setiap kali seseorang pindah. *Besok kutanya.*

Ia sudah berdiri, lalu berlutut, dan lengannya terulur melingkari bahu yang kecil itu.

Emeric menolaknya.

Anak itu mendorong dengan kedua tangan, dengan sekuat tenaga, dan tangan yang satu masih memegang pisau. Mata pisau itu lewat dekat sekali. Isaura terduduk di antara pecahan mangkuk.

“Kenapa Yang Mulia memberiku selimut?” kata anak itu. Dadanya naik turun. “Setiap minggu. Ada selimut lagi. Ada mantel. Ada sepatu. Kenapa Yang Mulia terus *memberiku* barang?”

“Karena kamu kedinginan,” kata Isaura. “Karena aku tidak tahu harus—”

“Yang Mulia tahu!” Itu sebuah teriakan. Di depan, suara Nell berhenti di tengah tawar-menawar. “Yang Mulia melihat aku. Waktu dia masuk, Yang Mulia melihat aku. Di sidang itu. Waktu panen. Tiga kali. Aku menghitungnya. Aku tidak bisa bilang, mulutku tidak mau, tapi kalau Yang Mulia *tanya*—” Napasnya tersangkut. “Kalau ditanya aku bisa mengangguk.”

Isaura tidak mempunyai jawaban, jadi ia tidak memberikannya. Ia sudah siap untuk dibenci. Ia tidak siap untuk ini, untuk sesuatu yang begitu mudah. Satu pertanyaan. Seorang anak yang bisa mengangguk. Enam puluh empat orang yang membetulkan letak kerudung dan topinya, dan seorang laki-laki tua di mejanya dengan pena di tangan, semuanya sesudah itu, semuanya di sisi yang lain dari satu anggukan.

“Iya,” katanya. “Aku melihatmu. Aku melihatmu tiga kali, dan aku tahu ada sesuatu, dan aku memberimu selimut supaya tidak perlu tahu apa.” Ia tidak menghapus wajahnya. “Itu jahat, Emeric. Aku tidak akan bilang aku tidak sengaja.”

Anak itu memandanginya. Kemarahannya masih ada, tetapi tampaknya tidak menemukan tempat untuk mendarat.

Sella Marrin sudah turun dari karungnya. Ia berjalan di atas kaki yang terbungkus itu melewati pecahan-pecahan dan berdiri di depan Emeric, dan tidak menyentuhnya. “Siapa namanya tadi?” tanyanya. “Adikmu.”

“Linnet.”

“Adikku Bram. Dia suka bersembunyi di bawah meja.” Ia berpikir. “Linnet suka apa?”

Lama tidak ada jawaban. “Kursi yang ada bekas giginya,” kata Emeric. “Itu bekas gigi*ku*. Dia bilang itu yang paling bagus.”

Sella mengangguk. Ia menyodorkan mangkuknya, dan Emeric melihat ke dalamnya. Sesudah beberapa saat Emeric mengambil dari sakunya sebuah pita kuning yang digulung kecil dan memperlihatkannya. Mereka berdua berdiri di sana, dan tidak ada orang dewasa yang diperlukan.

“Sup yang di pesta itu,” kata Emeric sesudah lama, tidak kepada siapa-siapa. “Aku tidak makan. Aku pikir kalau aku makan, Linnet yang dicicipi orang.” Kalimat itu tidak masuk akal, dan Joss, yang mendengarnya dari dekat tong tepung, memalingkan wajah ke dinding.

Kemudian Nell Arden masuk dengan sapu. Ia melihat pecahan itu, ratu yang duduk di lantai, dan dua anak yang menangis. Ia tidak bertanya. Ia hanya menuangkan susu ke dalam panci. Ia menghitung kepala di ruangan itu, lalu menambah segayung lagi. Belakangan, waktu ia membereskan papan roti, ia mendapati pisaunya tidak ada, pisau bergerigi yang bagus, dan mengira ia sendiri yang salah menaruhnya.

Isaura melihat ujung gagangnya di balik kemeja Emeric. Anak itu melihat bahwa ia melihat. Isaura memikirkan semua hal yang akan dikatakan orang dewasa yang baik kepada seorang anak dengan pisau, dan bahwa untuk sekali ini ia berutang sebuah pertanyaan.

“Kamu mau menyimpannya?” tanyanya.

Emeric mengangguk.

* * *

“Mereka tidak boleh kembali ke istana,” kata Isaura kepada Joss di lorong belakang. “Dua-duanya. Tidak semalam pun.”

“Kamar di atas bengkel. Kunciku dua.” Joss mengusap wajahnya. “Dia bisa mencariku di sana. Tapi dia tidak pernah. Dia pasti mengira aku sudah tidak ada gunanya.”

“Mereka tidak boleh dekat lampu.”

“Isa,” kata Joss. “Apa yang akan kamu *lakukan*?”

Isaura tidak tahu. Ia duduk di atas tong abu, tong yang sama seperti pada musim panas, dan membuka Buku Nama jauh ke belakang, sampai ke halaman dengan sebuah garis melintang. Di bawah garis itu, dengan tulisannya sendiri yang rapi dan bangga, ada tiga baris. Ia menulisnya pada sore di tebing itu, sesudah rumput rebah dan bangkit kembali. Waktu itu ia merasa seperti orang yang memasang pagar.

*Tidak akan menyakiti anak-anak.* Ysolde tidak menyentuh Emeric. Ia menyuruh ayah anak itu memilih, dan dengan begitu bukan ia yang memilih. Dan Linnet? Linnet hampir sembilan. Isaura memutar kalimat itu ke sana kemari, dan melihat di mana jari yang teliti bisa masuk. *Mereka cuma tidur. Tidak ada yang sakit.* Kit Pask, empat bulan. Tidak menyakiti. Ysolde bertanya sampai umur berapa anak-anak itu. Ia tidak bertanya apa artinya menyakiti, dan Isaura waktu itu tidak memperhatikan bahwa ia tidak bertanya.

*Tidak memakai nyawa siapa pun tanpa memberitahuku.* Oswin. Dan kalau nyawa itu diambil, tetapi tidak *dipakai*? Kalau tidak ada yang dibeli dengannya selain rasa takut sebelas desa?

*Setiap orang dicatat dengan nama.* Ia sudah melihat yang itu lubangnya paling awal. Dicatat. Tidak dikatakan kapan. Tidak dikatakan di mana. Tentu mereka sudah dicatat. Mereka mengucapkannya sendiri, satu demi satu, dengan suara mengantuk.

Tiga janji, tiga pintu, dan setiap pintu selebar badan orang. Isaura sendiri yang membuatnya. Ia ratu yang mempelajari hukum selama empat tahun, dan bisa menemukan celah dalam perjanjian garam dari Tavrin hanya dengan membaliknya ke cahaya. Orang tidak meninggalkan pintu sebanyak itu karena bodoh.

*Dia menipuku*, Isaura mencoba berpikir. Kalimat itu begitu nyaman. Orang bisa berbaring di dalamnya. Ia melihatnya sebentar, dan menaruhnya.

Ia menutup buku itu.

“Yang Mulia.”

Sella berdiri di pintu belakang dengan susu di atas bibirnya. Ia sudah pucat sejak tadi, tetapi sekarang pucatnya lain.

“Yang tadi belum bisa itu,” katanya. “Kenapa mereka tidak bisa menaruh gandumnya.” Ia memegang bingkai pintu. “Ada karung-karung kecil. Aku melihatnya dimuat. Kukira kacang. Kecil, tapi dua orang mengangkat satu. Orang-orang berperahu itu mengikuti jejak rodanya, sebab mereka mau tahu.” Ia menelan ludah. “Jejaknya tidak ke barat. Semuanya ke satu tempat. Ladang yang ada pestanya itu.”

“Hollin,” kata Isaura.

Di ujung meja dapur, di atas kain yang bersih, tinggal separuh roti. Bagian dalamnya putih.`
},
{
  id: "b32", label: "Bab 32", title: "Taman Gigi",
  scene: "assets/images/scenes/s32.webp", mood: "night", ambient: ["night", "wind"], music: "dread",
  text: `*Bram Marrin, dari Dunmarrow, tujuh tahun. Punya dua topi baja, sebuah saringan dan sebuah mangkuk. Yang mangkuk untuk hari besar.*

“Malam,” kata Joss kepada penjaga itu. “Aku tersesat.”

Penjaga itu masih muda, dengan sehelai jerami di pergelangan tangan dan lentera di kakinya. Ia menunjukkan jalan ke Gang Ragi dengan sangat sopan. Joss berterima kasih. Ia berjalan dua puluh langkah ke dalam gelap, melewati ujung pagar tempat Isaura dan Maren berjongkok, menghitung sampai dua belas dengan jari-jarinya, dan berbalik.

“Malam,” katanya kepada penjaga itu. “Aku mengantar bir.”

“Bir?” Penjaga itu mengangkat lentera ke wajahnya, dan tidak menemukan apa-apa di sana yang pernah dilihatnya. “Birnya mana?”

“Itu dia masalahnya. Rodanya patah di dekat jembatan. Kalian berapa orang malam ini?”

“Enam,” kata penjaga itu dengan menyesal. “Empat di sisi sungai, aku, dan Bapa Ned di pondok, tapi Bapa Ned tidur.”

“Kasihan. Akan kubawakan enam.”

Dua puluh langkah. Dua belas jari. Di samping Isaura, Maren Holt menulis angka enam di mansetnya, di bawah sebuah nama yang ditulisnya pagi itu, seperti setiap pagi. Napasnya mengepul. Malam itu dingin dan tidak berangin. Bulan tinggal separuh, dan jauh di sisi sungai orang sedang bernyanyi, pelan, dua nada, naik, turun.

“Malam,” kata Joss untuk yang ketiga kalinya. Suaranya sekarang suara orang yang terengah-engah. “Kamu yang jaga pagar? Syukurlah. Ada orang tergeletak di jembatan. Gerobak bir. Rodanya patah, dan dia tertimpa.”

“Ya ampun,” kata penjaga itu. “Baru saja ada yang—” Ia mengernyit. Ia mencari sesuatu di dalam kepalanya, dan Isaura melihat sesuatu itu tidak ada di tempatnya. “Aku merasa ada yang bilang soal bir.”

“Siapa?”

“Tidak tahu.” Anak itu sudah mengambil lenteranya. Ia berlari ke arah jembatan, untuk menolong orang yang tidak ada. Sambil berlari ia memanggil teman-temannya di sisi sungai, dan nyanyian itu berhenti.

Joss berdiri di celah pagar dengan tangan terbuka.

“Dia baik,” katanya ketika Isaura lewat. Tidak ada gurauan di dalam suaranya. “Dulu aku benci kalau yang begitu itu baik. Sekarang rasanya malah lebih mudah kalau mereka mengusirku.”

* * *

Ladang itu sudah dipotong. Tunggulnya berbaris di bawah bulan, sejauh yang bisa dilihat, dan patah di bawah sepatu dengan bunyi yang terlalu keras. Isaura ingat berdiri di atas gerobak di sebelah sana. Ia ingat bunga yang layu, perkamen yang tidak mau robek, dan bagaimana suara orang naik seperti burung. Hanya beberapa minggu yang lalu. Jerami dari tarian itu masih ada, terinjak dan basah.

“Di mana?” bisik Joss. Ia membawa dua sekop. Kaki yang pincang itu menulis garis di antara tunggul-tunggul, satu langkah dan satu seretan.

“Gerobaknya dari barat,” kata Maren. “Jalan masuknya di sana. Orang yang mengangkut barang berat tidak akan membawanya lebih jauh daripada yang perlu.” Ia menghitung langkah dari jalan, berhenti, dan mengentakkan tumitnya. “Tanah ini sudah dibalik dua kali. Tunggulnya tidak sejajar.”

Mereka menggali.

Isaura pernah menggali bersama rakyatnya, pada tahun yang kedua, untuk mencari akar. Waktu itu tanah harus dipecahkan dengan linggis. Tanah ini membuka diri. Warnanya hitam. Tanah itu gembur dan hangat; Isaura merasakannya lewat sarung tangan, hangat seperti punggung hewan. Baunya manis. Sesudah dua jengkal, sekopnya berbunyi.

Bunyinya kecil, seperti kalau orang menyekop kerikil.

“Batu,” kata Isaura.

Ia berlutut dan memasukkan tangannya. Tanah itu penuh butiran. Butiran itu mengalir di antara jarinya, licin, tidak sama besar. Ia mengangkat segenggam, mengguncangnya supaya tanahnya jatuh, dan mendekatkannya ke lentera yang ditutupi Joss dengan topinya. Kerikil sungai yang putih. Orang memang menaruh kerikil di ladang yang terlalu basah, supaya airnya turun. Tentu itu gunanya. Ia bahkan sudah setengah lega. Ia mengambil yang paling besar dengan dua jari dan memutarnya ke cahaya, dan kerikil itu punya akar.

Ia memandangnya. Matanya bekerja dengan baik; kepalanya yang tidak mau ikut. Dua akar, sedikit melengkung. Permukaannya aus di satu sisi, dan di tengahnya ada lubang kecil yang hitam. *Pasti sakit sekali*, pikirnya, dengan rasa iba yang biasa. *Orang ini seharusnya datang ke tabib.*

“Yang Mulia,” kata Maren Holt.

Suaranya sangat lembut. Maren belum pernah memakai suara itu kepada siapa pun di depan Isaura. Ia sudah berlutut di sisi lubang yang satu lagi, dan di telapak tangannya yang bersih ada lima butir, disusun menurut ukurannya, seperti yang selalu ia lakukan dengan apa saja. “Tolong taruh dulu. Yang Mulia tidak perlu memegangnya.”

“Apa itu kerikil?” tanya Isaura. Ia tahu itu pertanyaan yang bodoh.

“Tidak,” kata Maren.

Joss membuat bunyi di tenggorokannya, pergi beberapa langkah, dan berdiri membelakangi mereka dengan tangan di lutut.

Isaura tidak menaruhnya. Ia malah menggenggam benda itu erat-erat. *Bunyi logam pada sesuatu yang keras*, kata Sella Marrin kepada mangkuknya. *Berulang-ulang. Aku melihat sekali, terus aku menutupi muka mereka dengan kain.* Gadis itu mengatakan hanya itu, lalu melihat ke lantai. Tidak ada yang bertanya lagi, dan Isaura mengira bahwa ia sendiri sudah membayangkan yang paling buruk.

*Kecil, tapi dua orang mengangkat satu.*

“Berapa?” tanyanya.

* * *

Maren menghitungnya, sebab harus ada yang menghitung, dan sebab dengan begitu tangannya punya pekerjaan.

Ia tidak bisa menghitung ladang. Ia menandai satu petak kecil, selebar lengan, dengan empat batang jerami, menggalinya sejengkal demi sejengkal, dan menyuruh Joss memegang lentera. Ada dua lapisan, katanya kemudian. Ia menunjuk dengan ujung penanya. Yang di bawah sudah lama. Permukaannya kasar dan sebagian sudah bolong-bolong, seperti gula yang kena air; akar-akar gandum membelitnya begitu rapat sehingga tidak bisa dipisahkan. Di dalam setiap simpul akar ada satu. Setiap rumpun yang dipotong itu, setiap batang setinggi dada, berdiri di atas sesuatu.

“Ini yang tumbuh musim panas lalu,” kata Maren. “Yang *dimakan* tanahnya. Mungkin para pemburu di padang itu di musim semi. Mungkin yang lain, yang belum kita ketahui. Dan sejak Anak-Anak Panen mengurus jenazah tanpa bayaran, di gang-gang, untuk orang miskin …. Mereka baik sekali, kata semua orang. Mereka selalu minta ditinggal sebentar dengan jenazahnya.”

“Aku berterima kasih kepada mereka,” kata Isaura. “Di depan Dewan.”

“Ya. Ada di catatan sidang.” Maren meluruskan sebatang jerami. “Lapisan yang di atas ini baru. Belum ada akarnya. Lihat, masih ….” Ia tidak menyelesaikan kalimat itu. “Belum dua bulan di sini. Ini Dunmarrow.”

Di dalam cahaya lentera, lapisan yang di atas itu bersih. Seseorang mencuci gigi-gigi itu dulu. Ada yang kuning oleh pipa, dan ada yang aus sampai rata oleh roti kulit kayu. Agnes Harrow, yang merajut. Tuck Weller, yang punya garpu itu untuk lobak.

Isaura menemukan bahwa ia sedang mencari yang mana milik siapa, dan bahwa matanya, yang sudah dilatih selama empat tahun untuk melihat orang satu per satu, tidak mau berhenti melakukannya. Yang ini kecil. Yang ini sangat kecil. Ujungnya masih bergerigi, seperti kalau baru tumbuh, dan belum sempat dipakai untuk mengunyah banyak hal.

*Aku ngantuk*, kata Bram.

“Untuk apa ditaruh sekarang?” tanya Joss. Ia sudah kembali. Wajahnya abu-abu. “Panennya sudah lewat. Tidak ada yang menanam di musim dingin.”

“Untuk musim semi,” kata Maren.

Tidak ada yang bicara. Di dekat jembatan beberapa lentera bergerak ke sana kemari, dan suara-suara muda memanggil, ramah dan cemas. *Halo? Bapak yang jual bir?*

“Lapisan yang lama hampir habis,” kata Maren akhirnya, dengan suara neracanya. “Sesudah satu panen. Kalau orang ingin yang seperti kemarin sekali lagi, ia harus menambahnya, setiap tahun. Kanselir Dray menemukan itu dari angka saja. Beliau tidak pernah menggali.” Ia menyeka penanya. “Dia sudah merencanakannya, Yang Mulia. Bukan cuma melakukannya. Ada anggaran.”

Isaura bisa membayangkannya, meskipun ia tidak ingin. Ia bisa membayangkannya dengan sangat jelas, sebab ia mengenal orang itu. Ysolde di atas palungan, sesudah semuanya diam, dengan ujung sepatu yang bersih, menimbang-nimbang. *Mereka sudah tidur. Sayang kalau dibuang.* Tidak ada kebencian. Orang yang sama, di Fernhallow, tidak pernah bisa melihat orang membuang ampas teh yang baru sekali diseduh.

* * *

*Rotiku ada batunya*, kata Wren.

Isaura mendengarnya dengan sangat jernih. Ia melihat dua jari yang lengket oleh gula, sebutir benda putih kekuningan yang diperiksa di cahaya matahari, dan sebuah wajah ompong yang berharap. *Kecil sekali. Boleh buat koleksi?* Dan dirinya sendiri, dengan mulut penuh. *Kerikil dari penggilingan. Jangan ditelan.*

Tangan yang mengulur melintasi meja, tanpa tergesa. *Yang itu jelek.*

Isaura berdiri. Ia berjalan sampai ke ujung cahaya, lalu berhenti, sebab ke mana pun ia melangkah ia menginjak ladang itu.

Ia sudah makan roti pertama. Mereka semua menunggu, dan ia memecahnya. Bagian dalamnya putih, dan ia menangis karena enak.

Sesudah itu ia makan setiap hari. Pada pagi hari dengan mentega; di ruang kerja, berdiri, sambil membaca; di tempat tidur, ketika demam itu surut dan ia lapar sekali, dan Nell mengirim yang kecil-kecil dengan biji adas di atasnya. Baju-bajunya menjadi sempit di dada. Orang memuji pipinya. Setiap malam ia melihat ke cermin dan merasa bangga, seolah ia sendiri yang mengerjakannya. Sekarang ia menaruh kedua tangan di perutnya, di atas mantel. Perut itu hangat dan berisi, dan ia tidak bisa pergi dari situ.

Ia menunggu muntah itu. Itu akan menolong. Tidak ada yang datang. Tubuhnya sudah menerimanya sejak lama, dengan senang hati, dan tidak akan mengembalikannya.

*Jangan ditanam*, kata pengasuhnya.

Ia bahkan tidak ingat nama perempuan itu. Ia ingat celemeknya. Isaura umur enam tahun dan baru kehilangan gigi depannya. Ia punya sebuah gagasan yang bagus, dan sudah menggali lubangnya di dekat kandang kelinci, dengan sendok. Lebih baik ditanam daripada dibuang ke air. Mungkin tumbuh pohonnya.

Pengasuh itu menampar tangannya. Orang itu tidak pernah menampar siapa pun. *Jangan pernah ditanam!* Kenapa? Pengasuh itu punya jawaban untuk segalanya, tetapi kali itu ia hanya berpikir dengan dahi berkerut, dan akhirnya berkata bahwa memang begitu. Kemudian ia menciumi tangan yang ditamparnya. Mereka pergi ke jembatan, dan gigi itu dibuang.

Semua anak di negeri ini dibawa ke sungai dengan gigi susunya. Semua orang tahu itu mendatangkan rezeki. Tidak ada yang ingat lagi bahwa itu sebuah larangan, dan bahwa orang yang pertama kali melarangnya pasti pernah berdiri di sebuah ladang seperti ini, melihat, lalu pulang dan membuatkan sebuah permainan untuk anak-anaknya, supaya mereka tidak perlu tahu.

*Sayang sekali*, kata Ysolde di ambang pintu pondok, ketika gigi Wren sudah hilang di dalam air. Isaura mengira itu ejekan.

“Isa.” Joss berdiri di sebelahnya. Ia tidak menyentuhnya. “Aku juga makan. Kalau itu ada gunanya. Aku makan dua, di pesta itu. Aku menari sesudahnya.”

“Aku menyuruh mereka makan,” kata Isaura. “Aku yang memecah rotinya.”

“Iya,” kata Joss. Itulah kebaikannya; ia tidak pernah berkata bahwa itu tidak benar.

* * *

Mereka menutup lubang itu kembali dengan tangan, karena sekop terasa salah. Maren mengucapkan sesuatu sebelum tanah yang terakhir. Ia tidak pandai berdoa. Ia hanya menyebut enam puluh empat nama itu dengan suara juru arsip, tanpa satu kesalahan pun; padahal ia baru mendengarnya sekali, malam tadi, ketika Isaura membacakannya di Rumah Tinta. Ia menyimpan satu butir di dalam kertas, untuk bukti, dan menulis di luarnya *dipinjam*.

Kemudian mereka duduk di balik dinding batu, bertiga, di antara jelatang yang sudah mati. Enam ribu karung untuk Vessaly. Dua lumbung penuh. Semuanya dari sini, atau dari ladang lain yang seperti ini.

“Kita bakar,” kata Isaura.

“Semuanya?” tanya Joss.

“Aku tidak bisa menyuruh orang memakan itu. Aku tidak bisa berdiri di depan mereka dan *tahu*, dan—”

“Musim dingin empat bulan,” kata Joss. “Ibuku punya tepung untuk sembilan hari. Dia orang kaya di gang itu.” Ia mencabut sebatang jelatang dan menggulungnya, dan tidak merasakan sengatnya. “Aku melihat mereka tahun lalu, Isa. Kamu ada di atas batu itu waktu yang paling buruk. Di Jalan Garam mereka mendidihkan ikat pinggang. Kalau kamu bakar, yang mati duluan yang seperti Pim. Yang suka lampu itu. Gandumnya jahat. Tapi perutnya tidak tahu itu jahat.”

“Kalau begitu, kita beri tahu mereka. Biar mereka memutuskan sendiri. Itu tubuh mereka.”

“Dan kalau mereka tahu, dan tidak mau makan?”

“Mereka lapar,” kata Isaura. “Dan aku yang menanggungnya. Tapi mereka berhak.”

“Yang itu tidak membuat saya takut,” kata Maren.

Ia duduk dengan lutut rapat, dan bungkusan kertas kecil itu di atasnya. Selama perdebatan itu ia tidak berkata apa-apa.

“Orang yang jijik, lalu lapar, lalu mati,” katanya. “Itu mengerikan, tetapi saya mengerti. Saya takut kepada yang satu lagi. Bagaimana kalau kita beri tahu mereka semuanya, dengan nama, dengan umur, dan mereka diam sebentar. Kemudian ada yang bertanya, *musim semi nanti dapat dari mana?*” Ia memutar bungkusan itu setengah lingkaran, sehingga lipatannya sejajar dengan roknya. “Ada empat puluh tiga orang di pesta itu yang menyodorkan anaknya sendiri, Yang Mulia. Mereka belum lapar waktu itu. Mereka baru saja makan.”

Joss membuka mulut, dan menutupnya.

Isaura ingin membantahnya. Ia mengenal rakyatnya. Ia mencium buku jari mereka, dan mereka mencium buku jarinya. Seorang kakek menyodorkan cucunya, dan matanya jernih. *Itu adil.*

“Aku tidak tahu,” katanya.

“Saya juga tidak,” kata Maren. “Biasanya saya suka kalau ada pertanyaan yang belum ada jawabannya.”

Sesudah itu mereka duduk saja. Mereka kedinginan. Bahu mereka bersentuhan, dan tidak ada yang bergeser. Joss mengeluarkan sebotol sesuatu yang buruk sekali dari Gang Ragi. Mereka minum bergiliran. Aneh, pikir Isaura, bahwa selama berbulan-bulan ia dikelilingi ratusan orang yang akan memberikan apa saja kepadanya, dan bahwa semua yang ia punya sekarang ada di balik dinding ini, seorang laki-laki yang akan ia lupakan kalau bukan karena darahnya sendiri, dan seorang perempuan yang tidak mau dipegang tangannya.

“Kalau aku mati,” kata Joss, “tolong jangan ditanam.”

Maren Holt tertawa. Bunyinya pendek dan mengerikan, dan ia langsung menutup mulutnya. Dari balik telapak itu tawanya keluar lagi. Isaura tertular, dan mereka bertiga membungkuk di atas jelatang itu dengan wajah basah, berusaha tidak bersuara, sampai sakit.

* * *

Di atas bengkel gerobak ada kamar dengan dua kunci. Emeric tidur di dekat dinding, dengan tangan di balik kemejanya. Sella Marrin tidak tidur. Ia duduk di samping jendela dan mengangguk kepada mereka satu per satu.

Maren menyebarkan kedua bundel Oswin di lantai, yang bertali hijau di kiri, yang bertali hitam di kanan. Joss belum pernah melihatnya. Ia tidak pandai membaca angka, tetapi pandai membaca jalan; seumur hidup ia menghitung siapa datang dari mana. Ia bertelungkup dengan lilin di dekat sikunya, dan jari yang kotor itu berjalan dari petak ke dusun, dari dusun ke petak.

“Selalu ada pasangannya,” katanya sesudah lama. “Setiap ladang yang gemuk. Daftarnya di sebelahnya, dan tidak pernah lebih jauh dari setengah hari naik gerobak.” Ia menggosok mata. “Orang-orang ini siapa? Tukang tapal. Janda. Peternak lebah. Tidak ada hubungannya satu sama lain.”

“Memang tidak ada,” kata Maren. “Saya sudah mencarinya. Mereka diambil karena mereka dekat.”

“Tidak semuanya.”

Jari itu berhenti. Isaura sedang membuka sepatunya. Ada tanah hitam di kulitnya, dan ia tidak tahu harus membuangnya ke mana.

“Yang ini bukan petani,” kata Joss. “Yang ini juga tidak. Tidak ada ladang di dekat sini, tidak ada yang tumbuh dari mereka. Tapi harinya cocok. Selalu sehari atau dua hari sesudah … apa ini, Mar, tulisannya kecil sekali.”

“Sesudah mereka meminta bertemu Ratu,” kata Maren pelan. “Itu tulisan saya.”

Joss menengadah. Tidak ada lagi gurauan di wajahnya sekarang, tidak di mana pun. Ia tampak seperti orang yang menghitung gerobak di sebuah gerbang dan sampai pada yang salah.

“Isa,” katanya. “Yang banyak ini cuma sial. Tapi ada beberapa yang terlalu dekat denganmu.”`
},
{
  id: "b33", label: "Bab 33", title: "Sekarang Kita Mirip",
  scene: "assets/images/scenes/s33.webp", mood: "dread", ambient: ["rain", "fire"], music: "dread",
  text: `*Alder Finch, tukang perahu di Penn. Tidak bisa berenang, dan menganggap itu lucu.*

Isaura membaca Buku Nama dari halaman yang pertama, dan ia menghitung.

Sudah empat tahun ia menulisnya, dan belum pernah ia membacanya seperti orang membaca buku. Ia selalu membukanya untuk satu nama, lalu menutupnya. Malam ini ia duduk di lantai kamar yang terkunci, dengan kedua bundel Oswin di sisinya dan sebatang arang di tangan, dan mulai dari musim dingin yang pertama. Orang lembah menamainya Tahun-Tahun Sekam, dan ketiga tahun itu ada polanya. Orang tua dulu, lalu bayi, lalu yang di tengah. Orang mati perlahan, kelihatan sebabnya, dan jumlahnya naik turun bersama harga sekam.

Kemudian ada selembar halaman kosong. Di situ ia naik ke gunung.

Sesudah halaman itu angka-angkanya berubah. Orang tidak lagi mati perlahan. Mereka mati di tengah kalimat, di samping gerobak, dengan sendok di tangan. *Linna Brae. Menertawakan supnya sendiri.* Seorang tukang tapal. Seorang peternak lebah. Pada musim semi ada yang mati setiap minggu, pada musim panas setiap hari. Isaura menulis semuanya dengan rapi. Pada setiap nama ia merasa sedih, dan tidak satu kali pun ia menarik garis dari yang satu ke yang lain.

*Hitung namanya, Yang Mulia.*

Ia menaruh titik arang di samping mereka. Di samping kebanyakan nama itu tidak ada apa pun yang bisa ia tulis selain sebuah ladang. Mereka sial. Mereka tinggal di tempat yang kebetulan tanahnya perlu diberi makan. Tetapi pada beberapa nama titik itu tidak mau berhenti di ladang, dan ia mulai menulisnya di kertas yang lain.

Seorang janda dari Marl yang dua kali datang ke gerbang untuk mengadu tentang orang-orang yang tersenyum. Mati sehari sesudah kunjungannya yang kedua. Juru tulis kecil dari kantor bea yang meminta waktu seperempat jam. Lalu Joss, yang tidak mati dan karena itu tidak ada di buku ini, dan yang datang ke Fernhallow untuk membawanya pulang. Anselm Vey, dengan buku tulis. Oswin Dray, dengan penggaris. *Ada yang ingin hamba tunjukkan kepada Yang Mulia, kalau ada waktu.* *Kalau Yang Mulia berkenan. Berdua saja.*

Mereka semua mempunyai satu kesamaan. Ia mencarinya terlalu jauh, padahal letaknya dekat sekali. Mereka semua sedang dalam perjalanan ke ruang kerjanya.

Isaura melihat kertas itu lama. Ia selalu mengira bahwa ia sendirian karena ia ratu.

* * *

Kakaknya pergi ke taman setiap petang, dan pulang sesudah lampu-lampu dinyalakan.

Tadi sore Isaura melihatnya melintasi halaman, sendirian, membawa mawar musim gugur yang tidak jadi diberikan kepada siapa-siapa. Ysolde berjalan pincang. Ia tergelincir di tangga kolam, kata seorang pelayan; sepasang angsa itu mungkin ada hubungannya. Isaura berdiri di jendela, dan menunggu lututnya sendiri mulai nyeri, dan nyeri itu tidak datang. Ia mengira ia sudah terlalu lelah untuk merasakannya.

Sekarang Isaura berdiri di dalam kamar dengan tirai kuning yang jelek, kamar kakaknya.

Kunci cadangan ada pada Dorcas Crane, yang memberikannya tanpa bertanya. Isaura yang menyuruh mengisi kembali kamar ini, pada malam ulang tahun itu, dan ia yang memilih tirainya. Besoknya Oswin meninggal, dan perintah itu tetap berjalan. Di bingkai pintu, setinggi lutut, ada sebuah nama dengan huruf yang tidak rata. Ia sudah membungkuk dan meraba huruf S itu sebelum ia sempat mencegah tangannya.

Ia menggeledah dengan rapi. Ayahnya mengajarinya bahwa orang menyembunyikan barang di tempat yang mereka sendiri takut melihatnya. Tidak ada apa-apa di bawah kasur. Di laci ada pisau roti, jarum, sebuah pita tua yang sudah kehilangan warnanya, dan sebutir kancing tanduk. Semuanya disusun lurus. Di dalam peti ada gaun-gaun hitam. Di jendela ada kursi yang menghadap ke pintu, ke ruang kosong tempat orang akan berdiri kalau datang berkunjung, dan bantalan kursi itu sudah aus.

Pintu lemari itu terbuka selebar tiga jari. Tentu saja. Orang ini tidak bisa tidur di dekat pintu yang tertutup rapat. Tetapi rak paling atas ditutupi kain, dan kain itu dijepit dengan empat jarum.

Isaura mengambil kursi.

Yang pertama sebuah surat. Dilipat tiga, dengan lilin murahan dan cap jempol, sebab orang yang menulisnya tidak punya segel. *Untuk Yang Mulia, ke tangannya sendiri.* Lilin itu utuh. Tidak ada yang pernah membukanya. Rupanya orang yang menyimpannya di sini tidak merasa perlu tahu apa isinya; cukup baginya bahwa surat itu tidak sampai.

Ia mematahkan lilin itu. Tulisannya kecil, rapat, dan bernoda. Ia mengenal tinta itu dari sepasang tangan yang dirantai.

*Yang Mulia, saya bukan orang yang pandai bicara dan saya selalu dipotong, jadi saya tulis saja.*

*Pertama. Buku tamu biara mencatat Raja Halvard menginap pada malam yang sama, setiap tahun, lima belas tahun. Tanggalnya saya salin di bawah. Jalan ke gua hanya lewat pintu kami. Saya kira Yang Mulia berhak tahu bahwa ayah Yang Mulia pernah berdiri di sana.*

*Kedua. Sejak malam Yang Mulia pergi, saya mencocokkan jatah gandum dengan catatan kematian dari enam biara. Biasanya keduanya berjalan berlawanan. Sekarang keduanya naik bersama-sama. Saya sudah memeriksanya berkali-kali. Saya kira tanah tidak pulih, Yang Mulia. Saya kira tanah dibayar. Jumlahnya sampai kemarin seratus delapan belas. Saya tidak tahu siapa yang membayarnya. Saya cuma tahu hitungannya.*

*Mohon hitung namanya. Kalau saya salah, saya akan sangat senang, dan Yang Mulia boleh menertawakan saya.*

*Hormat saya, Anselm Vey, penyalin.*

*Ini surat keempat. Yang tiga lagi barangkali hilang di jalan.*

Isaura membacanya sampai selesai. Lalu ia menaruhnya di atas ranjang yang rapi itu dan meratakannya dengan telapak tangan, sebab sudut-sudutnya mau menggulung kembali.

Di belakang tempat surat itu ada sebuah bungkusan kecil. Ia tahu lebih dulu dari beratnya. Sepotong tulang, sepanjang jari, hangus, dan dililit dengan benang merah, simpul demi simpul, sampai kelihatan seperti punggung ular. Api tidak memakan semuanya. Di antara dua lilitan masih ada bekas ukiran, separuh huruf J, dan sebuah S yang kecil. Ia mengenal huruf itu. Laki-laki itu menggoreskannya di mana-mana; di pagar, di pelana, di bawah meja penjaga. *J. Arden ada di sini.*

Yang paling belakang, di sudut, ditutupi saputangan yang bersih seperti orang menutupi sangkar burung pada malam hari, ada sebuah guci.

Porselen putih, setinggi dua telapak tangan, dengan bulir perak di tutupnya. Ia berumur lima tahun ketika terakhir kali berada sedekat ini. Seseorang mengangkatnya supaya ia bisa menciumnya. Bibirnya menempel, rasanya dingin, dan ia bertanya bagaimana kakaknya bisa muat di dalam. Semua orang Velmere dimakamkan utuh, di bawah kapel, dalam barisan. Hanya Lucan yang dibakar. Karena wabah, kata orang. Demi keselamatan.

*LUCAN*, kata huruf-huruf itu.

Ia mengangkatnya. Guci itu terlalu ringan. Ia membuka tutupnya dan mendekatkan lilin. Di dalamnya tidak ada apa-apa, hanya porselen yang sangat bersih, dan di dasarnya bekas usapan sebuah jari yang memutar, seperti kalau orang menghabiskan madu.

“Itu bukan punyamu,” kata Ysolde.

* * *

Ysolde berdiri di pintu dengan mawar di tangan.

Isaura masih di atas kursi. Ia memikirkan, dengan sangat jernih, bahwa seharusnya ia takut. Ia turun, menaruh guci itu di atas meja, dan menutupnya. Kemudian ia menaruh surat itu di sebelahnya, tulang itu di sebelah surat, dalam satu baris, menurut besarnya.

“Ini,” katanya, dan menunjuk.

Ysolde melihat ke baris itu. Ia menghela napas, seperti orang yang menemukan bahwa pelayan sudah merusak kejutan. “Kamu memakai kursi,” katanya. “Kamu memang pendek.” Ia masuk, sedikit pincang, memasukkan mawar itu ke dalam tempat air, dan memutarnya sampai yang paling bagus menghadap ke depan. “Yang mana dulu?”

“Kamu tidak akan menyangkalnya?”

“Buat apa? Kamu sudah menyusunnya dengan rapi.” Ia duduk di pinggir ranjang, mengangkat kakinya yang sakit ke atas bantal, dan memandang Isaura dengan alis terangkat. Sudah berminggu-minggu ia tidak kelihatan setenang itu. “Tanyalah. Aku bosan sekali dengan *terima kasih*.”

Isaura membuka mulut, dan suara yang keluar itu suara ratu. Ia bersyukur untuk itu.

“Lumbung,” katanya.

“Racun itu dariku. Akar kelam; tumbuhnya di belakang kandang, kalian bahkan tidak mencabutnya. Seorang perempuan yang sangat ingin membantu menaruhnya di tiga karung.”

“Tiga puluh satu orang. Aku menghitungnya di depanmu. Kamu berdiri di gerbang itu sampai pagi.”

“Aku kira sepuluh,” kata Ysolde. “Mereka membagi-baginya. Itu salah hitung.” Ia tampak benar-benar kesal kepada dirinya sendiri. “Kemudian kuncinya. Laki-laki di penjara itu, yang sepatunya bersih. Dia pernah menunggu selama tiga jam di luar ruang kerjamu, dan kamu lupa. Aku tidak lupa. Dia mengirimkan kunci itu ke Sicklemere atas namamu, dengan surat yang bagus. *Aku siap mendengarkan.* Imam kecilmu berlari ke sini sampai sepatunya jebol.”

Nyala lilin di tangan Isaura rebah. Ia menaruh lilin itu.

“Dia minta bertemu denganku,” katanya. “Sesudah ditangkap.”

“Sebelas kali. Setiap kali lebih sopan.”

“Voss bilang dia meludah.”

“Dia menangis,” kata Ysolde. “Memang basah juga.”

Di taman seekor angsa memanggil. Isaura menunggu sampai ia bisa merasakan lantai di bawah kakinya. *Aku berdiri di tangga itu*, pikirnya. Dua tikungan. Nyala lampu itu rebah seperti rambut yang disisir, dan waktu itu ia berpikir, *ada angin*. Ia malah bertanya tentang selimut.

“Di ruang sidang aku menanyainya,” katanya. “Aku *menanyainya*. Dia sudah membuka mulut. Kenapa dia diam?”

“Karena malam sebelumnya aku mampir. Selnya jorok.” Ysolde mengibaskan serangga dari roknya. “Aku menanyakan kabar ibunya. Namanya Wenna. Encok, di tangan kiri. Adiknya Rose, baru empat belas, mau jadi penjahit. Mereka tinggal di Marl, pintu biru, yang kedua dari sumur. Itu saja. Aku ramah sekali. Aku bahkan menyuruhnya menitip salam.”

“Kamu mengancam mereka.”

“Aku menyebut nama mereka. Kamu juga selalu begitu, kepada semua orang. Mereka menyukainya.” Kemudian Ysolde mencondongkan badan, dan suaranya menjadi sungguh-sungguh, hampir lembut. “Dengar. Aku menaruhnya di dalam ruangan itu bersama sebuah kunci. Itu semua yang kukerjakan. Oswin minta tujuh hari. Pamanmu mengirim surat. Aku duduk di bawah jendela dan makan apel. Aku tidak menyuruhmu menghukumnya. Aku cuma menunggu.”

Itu benar. Isaura memeriksanya dari segala sisi, dengan putus asa, dan di mana-mana itu benar. Ia ingat bagaimana penanya bergerak. Ia menandatanganinya sambil berdiri.

“Joss,” katanya.

“Oh, yang itu.”

“Di Fernhallow. Kapan? Sebelum aku membuatmu bersumpah?”

Untuk pertama kali Ysolde melihat ke tempat lain. Ia melihat ke tulang itu. “Sesudahnya,” katanya. “Dua malam. Dia sudah dekat sekali. Dia bertanya-tanya di pasar, dengan muka seperti itu, dengan segala kesetiaannya. Kamu akan pergi dengannya. Kamu akan pergi malam itu juga, dan membawa Tikus.” Jarinya bermain di selimut. “Nama tidak bisa dibakar dengan gratis. Ada tukang perahu di Penn, Alder Finch. Orangnya selalu tertawa. Dia tidak merasa apa-apa.”

“*Tidak memakai nyawa siapa pun tanpa memberitahuku*.”

“Sekarang kamu sudah kuberi tahu,” kata Ysolde.

Ia mengatakannya tanpa olok-olok. Isaura mendengar bahwa bagi kakaknya itu betul-betul sebuah utang yang akhirnya dibayar. Ada kelegaan di dalamnya, dan sedikit harapan untuk dipuji.

“Dan dia ada di kota ini,” tambah Ysolde. “Temanmu. Kamu kira aku tidak tahu? Aku melewatinya di Gang Ragi waktu kamu demam. Aku harus ke toko itu setiap hari, dan setiap hari dia berdiri di antrean, dan memperkenalkan diri kepada ibunya. Aku bisa saja menyelesaikannya.” Ia mengangkat bahu. “Siapa yang mau mendengarkan dia?”

*Aku*, pikir Isaura. Pikiran itu kecil dan keras. Ia menggenggamnya, dan menjaga supaya wajahnya tidak bergerak. *Kamu menghitungnya, dan yang keluar nol. Terima kasih. Itu yang pertama kali kamu salah hitung.*

* * *

“Kenapa?” tanya Isaura.

Itu pertanyaan yang bodoh. Maren sudah membuangnya bertahun-tahun yang lalu. Tetapi suara ratu sudah habis, dan yang tinggal di belakangnya berumur lima tahun dan berdiri di depan sebuah guci.

Ysolde tidak menjawab dengan segera. Ia menurunkan kakinya dari bantal. Ia bangkit, berjalan pincang melintasi permadani, dan berhenti di depan Isaura, dekat sekali. Matanya mencari-cari di wajah adiknya dari dahi sampai ke dagu, dan apa yang dicarinya itu rupanya ada.

“Kamu ingat malam itu?” katanya. “Di lorong lumbung. Kamu muntah. Aku memegangi rambutmu.”

“Ingat.”

“Kamu gemetar sekali. Aku berdiri di sana, dan aku mual sampai mau mati, dan aku pikir ….” Ia tertawa sedikit. Napasnya tersangkut. “Aku pikir, sekarang ada dua. Dua puluh tahun aku satu-satunya di seluruh dunia yang tahu bagaimana rasanya. Orang yang mati itu melihat kepadamu, dan kamu yang melakukannya, dan sesudah itu kamu masih harus makan malam. Tidak ada yang mau bicara tentang itu. Lucan akan menangis. Ibu akan berdoa. Dan kamu berdiri di sana dengan muntahan di sepatumu, dan kamu tahu.”

Tangannya naik. Ia menyelipkan sehelai rambut ke belakang telinga Isaura, dan membiarkan jarinya di sana.

“Aku tidak mau kamu sedih,” katanya. “Aku cuma mau ada kamu di sini. Di sebelah sini. Di atas sana kamu selalu begitu bersih, dan melihat kepadaku ke bawah dengan muka yang memaafkan. Aku tidak tahan. Sekarang kamu tidak perlu lagi. Aku tidak akan pernah memarahimu karenanya. Aku tidak akan pernah memandangmu lain.” Matanya basah. Ia tampak muda sekali, lelah, dan sangat bahagia, seperti orang yang sudah berjalan semalaman dan melihat jendela yang terang. “Nah,” kata Ysolde. “Sekarang kita mirip.”

Ia mengucapkannya seperti orang membuka kedua lengannya.

Yang paling mengerikan adalah betapa hangatnya. Isaura merasakannya di setiap tulang. Setiap malam sejak hukuman itu ia berbaring di samping sebuah lubang, sendirian, dan orang-orang baik menepuk tangannya dan berkata bahwa itu bukan salahnya. Tidak satu pun dari mereka ada di dalam lubang itu.

Di sini ada orang yang berdiri di dasarnya, mengulurkan tangan, dan berkata, *turunlah, di sini tidak buruk, aku sudah menyiapkan tempat*. Ia tidak perlu berpura-pura lagi. Ia tidak perlu menjadi baik. Ia tinggal menyandarkan dahi ke bahu itu, dan semuanya akan selesai, dan ia tidak akan pernah lagi menjadi satu-satunya.

Bahu itu hanya sejengkal jauhnya. Cengkih, mawar, sabun.

*Memindahkan laba-laba dengan cangkir*, tulis seseorang.

Isaura mundur selangkah.

“Tidak,” katanya.

Jari Ysolde tinggal sendirian di udara.

“Aku membunuhnya,” kata Isaura. “Itu benar. Aku tidak akan pernah bilang itu kamu. Kamu cuma menaruh kunci. Aku yang punya pena.”

Suaranya pecah, dan ia meneruskannya dengan suara yang pecah itu. “Tapi kita tidak mirip. Kamu bahkan tidak membuka suratnya. Kamu bilang *imam kecilmu*. Kamu bilang *yang itu*, dan *tukang perahu*, dan *sepuluh*. Namanya Anselm Vey. Dia bilang kalau dia salah aku boleh menertawakannya.”

Ia mengambil surat itu dari meja, dan menekannya ke dadanya. “Aku ingat namanya. Itu bedanya. Cuma itu, dan cuma itu yang kupunya, dan kamu tidak akan mendapatkannya.”

Ysolde berdiri dengan tangan terangkat.

Kebahagiaan itu tidak langsung pergi. Isaura melihatnya tertinggal di wajah itu selama beberapa detik, tanpa alasan, seperti lampu yang lupa dimatikan orang. Bibirnya sedikit terbuka. Ia kelihatan seperti pada pagi di ruang kerja Oswin, ketika bungkusan yang kedua puluh satu itu tidak disukai.

“Kamu marah,” kata Ysolde pelan. “Tidak apa-apa. Yang pertama memang begitu.” Ia menurunkan tangannya, dan melihat ke dalamnya. “Kamu akan kembali. Tidak ada siapa-siapa lagi yang mengerti. Lama-lama kamu akan kembali.”

Isaura mengambil tulang itu juga. Tidak ada yang mencegahnya. Pada saat ia melewati pintu, roknya hampir mengenai bingkai, dan ia menghindar supaya tidak menyentuh nama yang terukir di sana.

* * *

Kakinya hendak membawanya ke ruang kerja, ke meja yang selalu ada cahayanya. Di tengah lorong ia ingat bahwa di bawah pintu itu sudah tidak ada garis, dan ia berbalik ke kamarnya sendiri.

Wren mendengkur. Isaura mengunci pintu, mengambil kertas yang paling baik, dan mengasah pena.

*Kepada semua orang yang berdiri di halaman Lumbung Agung pada petang itu. Anselm Vey, penyalin dari Sicklemere, tidak bersalah. Ia tidak meracuni siapa pun. Ia datang dengan kunci yang dikirim kepadanya atas namaku, untuk memberitahuku sesuatu yang benar. Ia memohon bertemu denganku sebelas kali, dan permohonan itu ditahan, dan aku tidak bertanya. Ada yang menjebaknya. Aku yang menghukumnya. Ibunya bernama Wenna dan adiknya bernama Rose, dan mereka harus mendengar ini dari mulut kerajaan, bukan dari pasar. Aku menulis ini dalam keadaan sehat, dan tidak ada yang memaksaku. Isaura Velmere.*

Tidak ada *Kami, Ratu*.

Ia meneteskan lilin dan menekan segelnya. Di bagian luar ia menulis, *Dibacakan di halaman yang sama, kalau aku tidak kembali.* Ia belum tahu ia akan pergi ke mana. Ia hanya tahu bahwa di negeri ini orang yang membawa kebenaran ke ruang kerja ratu selalu mati di tengah jalan, dan bahwa kali ini kebenaran itu harus dititipkan lebih dulu.

Kemudian ia pergi ke ranjang yang kecil, dan menaruh tangannya di bahu Wren.

“Bangun, Sayang,” bisiknya. “Pakai sepatumu. Kita pergi malam ini.”`
},
{
  id: "b34", label: "Bab 34", title: "Simpul Merah",
  scene: "assets/images/scenes/s34.webp", mood: "archive", ambient: ["rain"], music: "dread",
  text: `*Nessa Croft, tujuh tahun. Tidak bisa tidur tanpa celemek ibunya. Kakaknya, Jory, pernah menukarnya dengan kain lap, dan ketahuan.*

Wren bangun seperti anak prajurit, tanpa bertanya, dan baru bertanya sesudah sepatunya terpasang.

“Ke mana?”

“Ke rumah Joss,” bisik Isaura. “Lalu lebih jauh.”

“Rumah siapa?”

“Rumah teman.” Ia mengancingkan mantel itu dalam gelap. Ada tiga jalan keluar dari sayap ini, dan yang paling dekat melewati sebuah pintu yang di bingkainya ada sebuah nama. Mereka akan lewat tangga dapur. Dari sana ada jalan arang yang keluar di belakang kandang. Wren tidak bisa melewati gerbang; Isaura akan menggendongnya, dan berlari, dan kalau anak itu pucat ia akan berlari lebih cepat. Ia belum menemukan yang lebih baik dari itu. “Kaus kakimu yang satu lagi mana?”

“Jangan yang itu. Yang itu kena lutut.”

“Kena apa?”

Wren menarik roknya ke atas, dan memperlihatkannya dengan sedikit bangga. Isaura mendekatkan lilin. Kedua lutut itu lecet, yang kanan lebih buruk, dan darahnya sudah kering menjadi dua bulan sabit. Di telapak tangan kirinya ada goresan-goresan kecil, dan di dalam salah satunya masih ada sesuatu yang hijau. Bukan rumput. Lumut, seperti yang tumbuh di atas batu yang selalu basah.

“Kamu jatuh di mana?”

“Tidak jatuh.”

“Wren.”

“Betul! Aku lagi duduk. Aku lagi kasih makan Tuan Untung, terus *aduh*, terus sudah begini.” Ia menurunkan roknya. “Sering, kok. Kemarin dulu jariku melepuh. Yang ini sama yang ini. Aku tidak pegang apa-apa. Tabib bilang aku anak yang ceroboh, tapi aku tidak ceroboh, aku cuma banyak kegiatan.”

Jari yang melepuh.

Tangga kolam itu dari batu, dan selalu basah. Tadi sore seseorang menyeberangi halaman dengan mawar di tangan, pincang, dan Isaura berdiri di jendela menunggu nyeri itu datang. Ia mengira ia lelah. Kapan terakhir kali ia merasakannya? Roti yang kesepuluh, yang kesebelas, tungku itu. Ia ingat melihat luka bakar di punggung tangan kakaknya, dan melihat ke punggung tangannya sendiri. Kulitnya mulus. Ia merasa lega, dan sedikit kesepian.

Luka itu tidak lagi datang kepadanya. Tentu saja luka itu harus pergi ke suatu tempat.

“Kak Isa,” kata Wren. “Kakak meremas aku.”

* * *

Gelang itu sudah kotor. Sejak musim semi benang itu dibawa ke sungai, ke kandang, ke dalam ember katak, dan warnanya seharusnya sudah menjadi cokelat. Warnanya masih merah.

Isaura menaruh tulang itu di sebelahnya, di atas selimut.

Ia melihat dari yang satu ke yang lain. Ia menghitung lilitannya, sebab jarinya perlu bekerja. Tujuh, lalu satu yang menyilang ke belakang, lalu tujuh. Setiap simpul masuk ke dalam simpul yang berikutnya. *Aku tidak pernah bergurau soal simpul.* Angin di atap pondok, bau domba, dan Ysolde yang duduk paling dekat dengan tungku, membasahi benang dengan ujung lidahnya, mendengarkan. Waktu itu Ysolde ragu sebentar. Ia melihat kepada Wren, lalu meneruskan.

Pada kain kelabu di bahu pamannya juga ada simpul itu, dari leher sampai ke dada, rapat dan sama panjang. *Dia menjahitkan jubahku*, kata Cassian, dan menatapnya, dan menatapnya, dengan air mata di dalam janggut. *Itu sudah yang paling pendek.*

*Lewat gerbang barat lagi, Kak Isa?* tanya Wren pada pagi pemakaman itu. *Tidak usah, ya. Gerbangnya tidak suka aku.*

“Ini hadiah dari Kak Merah,” kata Wren. Ia menarik tangannya ke dada. “Kenapa Kakak lihatnya begitu?”

“Boleh kulepas sebentar?”

“Tidak bisa dilepas. Sudah pernah kucoba, waktu mau dicuci.” Ia mempertimbangkan. “Memangnya kenapa?”

“Sebentar saja.”

Di atas meja ada pisau roti, bekas makan malam, dan pisau itu tajam. Isaura menyelipkan ujungnya di bawah benang, dengan punggung pisau ke kulit Wren, dan menekan ke atas. Benang itu tidak putus. Ia menekan lebih keras. Ia mendengar bunyi yang sangat kecil, seperti kalau orang menggesek senar. Tangannya tidak tergelincir. Ia melihatnya sendiri. Bilah itu tetap di tempatnya, di bawah benang, dan di jari telunjuknya, di tangan yang tidak memegang apa-apa, kulit itu terbuka dalam sebuah garis yang lurus.

Darahnya jatuh ke atas selimut.

Ia mencoba sekali lagi, dari sisi yang lain. Jari tengahnya. Lebih dalam.

“Berhenti!” kata Wren. “Kakak berdarah! Berhenti, itu kan *punyaku*!”

Nyala lilin di meja itu rebah perlahan-lahan, ke arah pintu, ke arah lorong, ke arah sayap timur. Benang di pergelangan anak itu, di sisi dalam, di atas urat, berdenyut sekali, seperti orang yang menggeser badannya dalam tidur.

Isaura menaruh pisau itu. Ia membungkus jarinya dengan ujung seprai. Ia mengatur suaranya sampai tidak ada apa-apa di dalamnya.

“Kamu benar,” katanya. “Maaf. Itu punyamu. Ayo, kita tidak jadi pergi jauh. Kita mau menjenguk Maren.”

* * *

Odile Marsh sudah bangun. Orang tua memang begitu, katanya; dan sudah enam puluh tahun ia dipanggil pada jam-jam seperti ini. Ia melihat jari yang dibungkus seprai dan anak yang cemberut, lalu menyuruh Maren menyalakan ketiga lampunya.

Kemudian ia memegang pergelangan Wren dan membaliknya, dan wajahnya berubah.

“Siapa yang mengajarinya ini?” tanyanya.

“Kami berharap Ibu yang tahu,” kata Maren.

“Aku yang tahu.” Perempuan itu mendekatkan benang itu ke lampu. Jarinya yang seperti akar meraba simpul demi simpul, dan jari itu mengenalinya lebih cepat daripada matanya. “Tujuh, silang, tujuh. Ini simpulku. Guruku mengajarkannya dengan enam. Aku yang menambahkan satu, supaya tidak lepas di air rawa. Cuma ada satu cara untuk belajar yang ini, dan itu dengan duduk di sebelahku.” Ia mendongak, dengan bingung. “Tapi aku tidak pernah mengajarkannya kepada orang yang akan mengikatnya pada seorang *anak*.”

“Untuk apa simpul itu?” tanya Isaura.

Odile tidak langsung menjawab. Ia mengambil sepotong gula dari sakunya, memberikannya kepada Wren, dan menyuruhnya melihat kerangka kelelawar di dalam kotak kaca di ruang sebelah. Wren pergi, sambil menoleh dua kali.

“Kami memakainya untuk orang yang sudah mati,” kata Odile. “Kadang-kadang orang yang mati berpegangan pada yang hidup. Istri kepada suami, ibu kepada bayi. Yang hidup ikut sakit, ikut lemah. Jadi kami memindahkan ikatannya, sedikit demi sedikit, dari si istri ke sebatang lilin, atau ke seekor ayam. Kalau sudah pindah semuanya, lilinnya kami bakar, dan selesai.” Ia melipat tangan di pangkuannya. “Yang Mulia terikat pada seseorang. Aku sudah melihatnya di bukit itu, waktu kalian berdua batuk bersama-sama.”

“Nyawa dibayar nyawa,” kata Isaura. “Kalau aku mati, dia mati. Kalau dia mati, aku mati.”

“Itu dulu. Simpul ini sedang memindahkannya.” Odile menunjuk ke arah ruang sebelah dengan dagunya. “Bagian yang ada pada Yang Mulia. Kepadanya.”

Tidak ada yang bergerak. Di balik pintu, Wren sedang bertanya kepada kelelawar itu siapa namanya.

“Selama belum selesai, cuma yang kecil-kecil yang bocor,” kata Odile. “Lecet. Lepuh. Kalau anak itu dibawa terlalu jauh dari yang membuatnya, benangnya menarik, dan dia tidak bisa bernapas. Kalau sudah selesai ….” Ia sangat pelan sekarang. “Kalau sudah selesai, Yang Mulia bebas. Yang Mulia bisa mati, kapan saja, dan orang itu tidak akan merasakan apa-apa. Anak itulah yang akan terikat kepadanya.”

*Supaya Tikus tidak hilang. Yang milikku tidak boleh hilang.*

“Kapan ini diikat?” tanya Maren. Penanya sudah ada di atas kertas.

“Musim semi,” kata Isaura. “Di Fernhallow. Empat hari sesudah giginya lepas.”

Musim semi. Pada minggu-minggu itu ada roti yang hitam di luar dan mentah di dalam. Ysolde belajar menyapu, dan gagal. Ia memberi nama kepada seekor ayam. Pada malam-malam itu mereka bertiga berbagi satu bilik. Kalau hujan, Ysolde bangun tiga kali untuk memindahkan panci di bawah bocoran, sambil memaki langit, supaya Isaura bisa tidur. Dengan tangan yang itu juga, pada bulan yang itu juga, Ysolde menghitung simpul.

Mungkin ada artinya yang lain. Isaura mencarinya; ia mendengar dirinya mencari. Mungkin Ysolde ingin melindunginya. Kalau ikatan itu pindah, Isaura tidak akan ikut mati kalau kakaknya ditikam orang. Mungkin itu sebuah hadiah, dengan caranya yang bengkok, seperti semua hadiahnya. Ia memegang kemungkinan itu dengan hati-hati dan melihatnya, dan di sebelahnya berdiri seorang anak umur sembilan tahun dengan dua lutut yang berdarah.

“Kalau aku mati malam ini,” katanya, “apa semuanya selesai?”

Pena Maren berhenti.

“Aku cuma bertanya,” kata Isaura.

Odile Marsh memandangnya lama, dan tanpa terkejut. Tentu sudah banyak orang yang menanyakan hal semacam itu kepadanya, di kamar-kamar yang kecil, dengan suara yang masuk akal.

Ia menggeleng. “Kalau malam pertama benang itu diikat, barangkali,” katanya. “Sekarang sudah terlalu jauh. Separuhnya di sana, separuhnya di sini. Yang Mulia bisa saja meloncat dari menara itu, dan yang jatuh dua orang, dan salah satunya sembilan tahun. Orang itu akan berdiri di jendela dan masih bernapas.”

Ia menepuk lutut Isaura, satu kali, dengan tangan yang keras. “Jadi jangan. Itu yang pertama. Yang kedua, tidak ada yang bisa memotongnya. Aku tidak bisa. Simpul begini cuma bisa dilepas oleh yang mengikatnya, dan dia harus mau.”

* * *

“Aku punya murid,” kata Odile kemudian.

Ia mengatakannya kepada lampu. Kedua tangannya mengurai benang yang tidak ada.

“Pasti pernah. Aku ingat bangganya. Kalian tahu bagaimana rasanya kalau kalian menunjukkan sesuatu satu kali, dan orang itu mengerjakannya lebih bagus? Aku ingat *itu*. Aku ingat ada dua mangkuk di mejaku. Tapi kalau aku melihat ke kursinya ….”

Ia mengerutkan kening. “Aku kenal dia sebelum itu. Di sebuah lumbung yang runtuh. Empat puluh orang di bawahnya, para pekerja, dan aku dipanggil untuk mereka. Ada seorang anak perempuan yang mereka keluarkan dari sana pada hari kedua. Kukunya habis semua. Orang-orang menyuruhnya masuk, dan dia tidak mau. Dia duduk di sebelahku sampai malam, dan melihat bagaimana aku membuat mereka tenang, satu per satu. Dan dia bertanya ….”

Ia berhenti. Matanya basah, dan ia tampak tidak tahu kenapa.

“Dia bertanya, *Kalau aku bisa begitu, aku tidak perlu menunggu digali?*”

Di luar, di menara, jam berbunyi tiga kali.

“Tujuh tahun sesudahnya dia datang sendiri ke rawa,” kata Odile. “Dengan sepatu yang bagus. Katanya ibunya yang mengizinkan. Aku mengajarinya semua yang kutahu, dan dia minta lebih. Suatu kali dia bertanya untuk apa simpul ini dipakai orang *zaman dulu*. Kubilang ada satu ritual. Aku menyebut namanya, bodohnya aku, dan tidak mau menerangkan. Mahkota Kosong.”

“Itu apa?” tanya Maren.

“Cara supaya tidak bisa mati. Aku cuma tahu yang diceritakan guruku. Orang harus mengosongkan sesuatu, dan harus melepaskan semua ikatan nyawanya lebih dulu, sebab orang tidak bisa menjadi abadi kalau masih diikat pada yang fana.” Ia melihat ke ruang sebelah. “Karena itu simpulnya. Dia harus memindahkan Yang Mulia ke tempat lain dulu. Sesudah itu Yang Mulia bisa dipakai.”

*Dipakai.* Kata itu masuk dengan tenang, mencari kursi, dan duduk di antara mereka.

“Terakhir kali dia bertanya kepadaku,” kata Odile, “dia mengupas bawang. Aku ingat bawangnya. Dia bertanya, *Kalau orang membayar dengan milik orang lain, siapa yang menagih?* Kubilang, itu bukan pertanyaan. Dia bilang, itu *jelas* pertanyaan. Jadi kusebutkan namanya, supaya dia takut.” Ia merendahkan suaranya sampai tinggal bibirnya saja. “Zerakh. Sang Penagih. Dan kularang dia bertanya lagi. Itu kesalahanku. Orang seperti itu tidak bisa dilarang. Seharusnya aku menangis di depannya.”

*Zerakh, lewatlah*, kata seorang imam muda di dalam gua, dengan dahi di lantai. *Pintu ini sudah lunas.* Ysolde menyentuh tepi matanya. Dan pada malam yang ketiga dari demam itu ada seseorang di sudut, yang sopan, yang menunggu dengan pena.

Isaura menceritakan peti itu. Ia menceritakannya dengan urut, sebab orang-orang ini menghargai urutan; pintu yang terbuka oleh darahnya, garis di sambungan tutup itu, dan seorang gadis yang berbaring di satu sisi, dengan ruang kosong di sebelahnya. Dua puluh tahun tanpa makan, tanpa air. Kulitnya masih hangat.

Odile sudah menggeleng sebelum Isaura selesai. “Itu bukan tidur,” katanya. “Itu dibayar. Segel yang sekuat itu, yang tahan dua puluh tahun, dan yang di dalamnya tidak menua sehari pun? Harus ada yang membayarnya setiap hari. Dengan badannya sendiri. Pelan-pelan, seperti lilin.” Ia menengadah. “Dan yang membayar tidak pergi. Tidak bisa. Kalau tidak ada yang melepaskannya, orang itu masih di dalam sana.”

Isaura tidak dapat menjawab.

Ia sedang berada di dalam gelap, dengan darah merembes dari pinggangnya ke atas kayu. Ada orang yang berhitung. Suara perempuan, rendah dan sabar. Angkanya besar sekali. Kemudian darah itu jatuh, dan suara itu berhenti di tengah sebuah angka. Tutup itu bergeser, dan seorang gadis duduk di dalamnya dan bertanya kepadanya siapa yang mematikan lampunya. Isaura tidak pernah lagi memikirkan suara yang berhitung itu. Tentu itu suara gadis itu. Suara siapa lagi?

*Bagaimana kamu tahu kapan?* tanyanya kepada Ysolde, dengan dua puluh bungkusan di lantai. *Ada yang berhitung.*

*Siapa?*

*Aku. Siapa lagi.*

Terlalu cepat.

“Aku harus kembali ke sana,” kata Isaura.

* * *

Wren tidak mau.

Anak itu mendengarkan semuanya, sebab Isaura menceritakan semuanya. Dulu, di pondok, Isaura menyuruh anak ini menutup mata. Ia tidak akan melakukannya lagi. Ia berlutut di lantai Rumah Tinta. Ia berkata bahwa gelang itu bukan hanya gelang, dan menerangkan apa yang dilakukan benang itu. Ia berkata bahwa ia harus pergi ke gua itu, empat hari jauhnya. Wren tidak bisa ikut, karena di tempat itu sesuatu yang buruk sekali pernah dikerjakan orang, dan Isaura tidak akan membawa seorang anak kecil ke sana untuk kedua kalinya.

“Kak Merah tidak begitu,” kata Wren.

“Wren—”

“Dia tidak *begitu*! Dia yang cariin aku waktu aku sembunyi. Dia tahu aku tidak suka kismis yang gepeng. Dia bilang aku miliknya.” Mukanya merah, dan ia tidak menangis; ia terlalu marah untuk itu. “Kakak yang bohong. Kakak tidak mau ngomong lagi sama dia. Dia duduk di depan pintu kita setiap malam, dan Kakak *tahu*, dan Kakak pura-pura tidak tahu. Terus sekarang Kakak mau pergi juga. Semuanya pergi.”

Itu benar juga, setiap kata. Isaura tidak membela diri.

“Dia sayang kepadamu,” katanya. “Aku tidak akan pernah bilang tidak. Dan dia yang mengikat itu. Dua-duanya. Aku juga tidak tahu bagaimana caranya dua hal itu muat di dalam satu orang.” Ia menunjukkan jarinya yang dibalut. “Boleh marah. Aku akan kembali, dan kamu boleh marah lagi, dari awal.”

Wren memandangi jari itu. Ia menggosok hidung ke lengan bajunya. Kemudian ia membalikkan badan, menghadap ke rak, dan tidak mau dicium. Ketika Isaura tetap mencium belakang kepalanya, bahu yang kecil itu naik sampai ke telinga.

“Bawa topi,” kata Wren kepada rak itu. “Di gunung dingin.”

“Kamar di belakang rak peta tidak ada di denah mana pun,” kata Maren. “Saya yang membuat denahnya. Dia aman di sini sepanjang tidak jauh dari … dari dia.” Ia sedang memeriksa mansetnya. Ia membaca apa yang ditulisnya di sana, lalu menurunkan lengan bajunya. “Berapa lama?”

“Empat hari ke sana. Empat hari kembali.” Isaura menarik sehelai kertas. Masih ada satu lagi yang harus ditulis, dan tangannya yang terluka meninggalkan noda di pinggirnya, dan ia membiarkannya. *Selama aku tidak ada di istana, tidak ada perintah yang sah tanpa cap kerajaan, siapa pun yang membawanya dan siapa pun yang mengaku disuruh. Isaura.* Ia menulis empat lembar yang sama.

Joss datang lewat pintu belakang dengan mantel terbalik. Ia mendengar bagiannya sambil berdiri. Kemudian Isaura mengeluarkan sebuah kotak kecil dari balik mantelnya dan menaruhnya di tangan laki-laki itu. Di dalam kotak itu, di atas beludru, ada bulir dan mahkota dari besi yang berumur empat ratus tahun.

“Jangan bercanda,” kata Joss.

“Dia tahu kamu ada di kota. Dia sudah lama tahu.” Isaura menutupkan jari-jari itu di sekeliling kotaknya. “Dia bilang, *Siapa yang mau mendengarkan dia?* Dia akan mencarinya di laciku, dan di kapel, dan di sini. Dia akan membalik kasur Maren. Dia tidak akan pernah mencarinya padamu, Joss. Menurut dia kamu sudah tidak ada.”

Joss melihat ke kotak itu. Ada sesuatu yang berjalan di wajahnya, dari sakit sampai ke geli, dan berhenti di tempat yang tidak punya nama.

“Setengah tahun aku menjadi orang yang paling tidak penting di Nythoria,” katanya. “Akhirnya dibayar juga.”

Sebelum fajar Joss menahan sanggurdi, dan Isaura naik. Kudanya kecil dan cokelat, dan tidak akan diingat siapa pun. Di dalam kantong pelana ada roti dari Nell. Isaura menerimanya tanpa tahu apakah ia akan sanggup memakannya. Ada topi. Dan ada sebatang lilin.

Hanya satu, lilin lebah, dengan sumbu yang putih. Odile yang memberikannya. *Biasanya kami tidak menyalakannya*, katanya. *Tapi Yang Mulia rupanya punya pendapat sendiri soal itu.*`
},
{
  id: "b35", label: "Bab 35", title: "Yang Berhitung dalam Gelap",
  scene: "assets/images/scenes/s35.webp", mood: "cave", ambient: ["cave", "drip"], music: "theme",
  text: `*Pip Holt, delapan tahun. Selalu terlambat setengah ketukan. Bilang bahwa orang lain yang buru-buru.*

Ia masih berhitung.

Isaura mendengarnya dari mulut gua, dengan salju di bahu dan kuda yang menggigil di belakangnya. Empat hari ia menyusun kalimat untuk saat ini, dan sekarang kalimat-kalimat itu tidak ada. Suara itu rendah dan rata. Dulu ia mengiranya bunyi gua itu sendiri. Suara itu lebih lemah daripada yang ia ingat, dan di antara satu bilangan dan bilangan berikutnya ada jarak, seperti langkah orang tua di tangga.

*Tujuh ratus tiga puluh satu ribu dua ratus sembilan. Tujuh ratus tiga puluh satu ribu dua ratus sepuluh.*

Hampir semuanya masih seperti ketika ia meninggalkannya. Obor yang jatuh. Tutup peti itu di lantai; seseorang sudah membaliknya, dan ukiran gandumnya menghadap ke atas. Goresan-goresan di dinding, lima belas, dan satu yang disilang. Sepatu itu berdiri di tempatnya, tumitnya rapat, ujungnya menghadap kepadanya, dan salju yang masuk selama musim semi sudah meluruhkan sebagian debunya. Kulitnya ternyata biru tua.

Peti itu kosong. Kain alasnya masih menyimpan dua lekukan, yang satu pendek, yang satu lebih panjang.

Isaura berlutut. Tangannya terlalu kaku untuk batu api, dan ia harus mencobanya enam kali. Ia meneteskan sedikit lelehan ke dasar peti itu dan menegakkan lilin Odile di sana, di antara kedua lekukan. Nyalanya berdiri lurus. Tentu saja lurus. Tidak ada siapa-siapa di sini yang membuatnya rebah.

“Permisi,” katanya. Suaranya kecil sekali. “Aku tidak tahu harus memanggil apa. Aku yang waktu itu. Yang berdarah.”

*Tujuh ratus tiga puluh satu ribu dua ratus tiga belas.*

Di rumah orang jangan menyebut nama. Isaura menarik napas.

“Namaku Isaura,” katanya.

Suara itu berhenti.

Gua itu begitu sunyi sampai ia mendengar nyala lilin itu memakan sumbunya. Lalu sesuatu menarik napas, meskipun tidak ada dada untuk menampungnya, dan suara itu, yang selama dua puluh tahun hanya mengucapkan bilangan, mencoba sebuah kata. Kata itu patah di tengah.

“Isa?”

Isaura tidak mengenal suara itu. Umurnya lima tahun ketika ibunya pergi; ia tidak ingat wajahnya, tidak ingat suaranya, dan sudah berdamai dengan hal itu. Tetapi tubuhnya sudah maju. Tubuhnya sudah membungkuk ke dalam peti itu dengan kedua lengan terulur ke kayu yang kosong, seperti anak yang mendengar pintu depan dibuka.

“Ibu,” katanya.

“Kamu mati,” kata suara itu. “Kubilang kepadanya kamu mati. Aku mengatakannya begitu sering sampai—coba, coba bicara lagi. Bicara apa saja. Suaramu besar sekali.”

“Aku dua puluh lima tahun, Bu.”

“*Dua puluh lima*.” Lalu, dari kayu itu, sebuah bunyi yang separuh tawa. “Kamu makan tidak? Suaramu seperti orang yang tidak makan.”

* * *

“Aku tidak tahu itu kamu,” kata Maelis kemudian. “Waktu itu. Aku cuma mendengar ada orang masuk, dan seorang anak yang banyak bicara. Orang asing, kupikir. Kasihan. Lalu ada yang menetes, dan segelnya pecah, dan aku … entah ke mana. Rasanya seperti dibanting. Waktu aku bisa bersuara lagi, dia sudah tidak ada. Petinya kosong. Aku memanggil dan memanggil. Aku tidak tahu harus bagaimana, jadi aku menghitung lagi.”

Isaura duduk di lantai batu dengan punggung menempel di peti, dan kepala di tepinya. Suara itu ada tepat di belakang telinganya. Kalau ia menutup mata, ada orang di sana.

“Di mana Ibu?” tanyanya. “Apa Ibu masih …. Ada seorang Penjaga Abu. Dia di kota. Dia bisa—”

“Tidak ada lagi yang bisa dikeluarkan, Sayang.” Maelis mengatakannya dengan ringan, seperti memberi tahu bahwa sup sudah habis. “Segel itu harus ada yang membayar. Jadi kubayar. Sedikit-sedikit. Mula-mula rasa dingin, itu malah enak. Lalu kaki. Lama-lama aku tidak bisa memeluknya lagi, karena tidak ada yang bisa dipakai memeluk. Yang itu agak susah.” Ia berhenti sebentar. “Badannya utuh. Tidak satu hari pun bertambah tua. Aku menjaganya baik-baik. Yang sisa cuma suara. Suara rupanya tidak laku.”

“Dua puluh tahun,” kata Isaura. “Berdua. Di situ.”

“Kami bertengkar, kebanyakan. Dia bilang napasku berisik. Kubilang aku sudah tidak punya napas. Dia bilang, *Nah, itu yang berisik.*”

Ada sesuatu yang hampir seperti senyum di dalam kayu itu. “Kalau dia tidak bisa tidur, dia menyuruhku menceritakan isi rumah. Dari pintu depan. Permadaninya warna apa, ada berapa anak tangga, vas yang mana yang sompek dan siapa yang menyembunyikannya. Kalau aku salah satu saja, dia tahu. Kami berjalan mengelilingi istana itu, malam demi malam, sampai aku kira lantainya sudah aus. Dia tidak pernah mau lewat ruang bawah tanah. Dan di sayap timur, di pintu kamar yang kecil, dia selalu berkata, *Lewat saja, Bu.*”

Kamar yang kecil itu kamar Isaura.

Ia menyelipkan jarinya ke bawah tepi tutup itu, mengangkatnya dengan bahu, dan menyandarkannya pada sisi peti. Di kayu sebelah dalamnya ada dua telapak tangan yang hangus, lebar, dengan jari yang panjang. Isaura menaruh tangannya sendiri di atas yang kiri. Pas, hampir. Jarinya sedikit lebih pendek.

Isaura melihat ke sepatu itu. Ia melihatnya sekarang seperti Ysolde dulu melihatnya, pada sore mereka berjalan keluar dari sini, selama satu tarikan napas penuh. Ysolde tidak bersepatu. Kakinya biru. Ia mengambil sepatu orang mati yang ukurannya terlalu besar, menyumpalnya, dan berjalan dengannya di salju berhari-hari. Tidak sekali pun ia berkata bahwa di gua ini ada sepasang yang pas.

“Ada orang yang datang setiap tahun,” kata Maelis. “Kamu tahu siapa? Selalu musim gugur. Aku kenal langkahnya; aku pikir aku kenal. Dia menggores dinding. Lalu dia berdiri di sebelah peti, lama sekali, dan aku bilang, *Hal, aku di sini*. Kubilang, *Katakan sesuatu.* Lima belas kali. Dia tidak pernah menjawab. Aku marah sekali kepadanya. Aku punya beberapa tahun yang isinya cuma marah.”

Seorang imam yang bukan orang pandai bicara menyalin lima belas tanggal dengan huruf yang kecil dan rapat. *Saya kira Yang Mulia berhak tahu bahwa ayah Yang Mulia pernah berdiri di sana.*

“Itu Ayah,” kata Isaura. Pipinya menekan kayu. “Dia tidak bisa mendengar Ibu. Cuma aku yang bisa. Karena darahku yang membukanya, kurasa. Dia berdiri di situ, dan yang dia dengar tidak ada apa-apa.”

Lama sekali tidak terdengar apa-apa.

“Oh, Hal,” kata Maelis. “Orang bodoh.”

* * *

Isaura bertanya tentang Lucan, karena ia tahu bahwa kalau tidak sekarang, ia tidak akan pernah berani. Dan ibunya berkata bahwa untuk Lucan ia harus mulai dari sebuah lumbung.

“Umurnya baru sembilan,” kata Maelis. “Dia suka naik ke tempat tinggi. Dia mau tahu berapa karung yang muat. Lucan menyusul untuk menyuruhnya turun, dan atap itu turun lebih dulu. Seluruhnya. Empat puluh orang sedang bekerja di dalam.”

Suara itu tidak lagi ringan. “Ayahmu menggali dengan tangannya. Kami semua. Kemudian terdengar mereka berdua. Lucan di sebelah kiri, dekat pintu, menangis. Dia di sebelah kanan, lebih dalam. Dia tidak menangis. Dia memukul-mukul papan, tiga kali, berhenti, tiga kali, supaya kami tahu. Dan tukang kayu berkata bahwa balok itu cuma bisa ditopang satu kali. Satu sisi. Kalau sisi yang satu dibuka, yang sebelah lagi akan turun.”

Isaura tahu bagaimana kelanjutannya. Ia pernah melihatnya, meskipun ia tidak ada di sana. Ia mendengarnya dari seorang anak yang memegang pisau roti. *Dia dengar namaku duluan.*

“Ada pewaris,” kata Maelis, “dan ada anak perempuan. Ayahmu berdiri di situ. Tidak lama. Orang selalu bertanya kepadaku apa lama, dan aku mau bilang iya. Dia bilang, *Lucan*. Cuma itu. Suaranya bergema di dalam sana; di bawah reruntuhan semua terdengar jelas. Ketukan itu berhenti.”

Air jatuh dari langit-langit ke dalam sebuah lekuk di batu.

“Kami mengeluarkan Lucan. Yang kanan runtuh. Debunya sampai ke jalan. Hal memanggil namanya selama satu jam, lalu tabib memegang lengannya, dan penggalian dihentikan. Aku juga, Isa. Aku mau kamu tahu itu. Aku juga percaya dia sudah mati. Aku pulang, dan memilih gaunnya.”

Napas yang tidak ada itu bergetar. “Cuma Lucan yang tidak mau. Umurnya dua belas, tangannya patah satu. Dia kabur dari tempat tidur dan kembali ke sana, dan menggali dengan yang satunya. Dua hari. Orang menyuruhnya berhenti, dan dia bilang, *Dia takut gelap.* Pada malam kedua dia berteriak. Tangannya memegang sebuah tangan.”

*Siapa yang mematikan lampunya?* tanya suara yang serak itu, dari dalam kayu, sebelum ia menanyakan apa pun yang lain.

“Dia tidak bicara selama sebulan,” kata Maelis. “Sesudahnya yang pertama dia katakan bukan kepadaku. Dia berkata kepada ayahnya, di meja makan, dengan sopan sekali, *Lain kali aku yang memilih.* Hal tertawa. Dia mengira itu soal makanan penutup.”

Isaura menekan pangkal tangannya ke mata. Di balik kelopaknya ada seorang gadis dengan dagu di atas tangan, di sebuah meja makan di hulu Wend, dan seorang laki-laki yang menangis ke piringnya. *Tuan yang memilih.* Dan di alun-alun Dunmarrow, *mereka semua menunjukmu, bukan aku yang memilih*. Selama tiga puluh tahun anak itu membangun lumbung itu kembali, di mana-mana, menaruh orang lain di bawahnya, dan berdiri di sisi yang terang.

“Jadi karena itu,” katanya. Ia mendengar sendiri betapa ia ingin. “Karena itu dia jadi begini. Ibu, kalau Ayah tidak—”

“Lucan juga ada di lumbung itu,” kata Maelis.

Ibunya tidak mengatakannya dengan keras.

“Aku mencobanya juga, Sayang. Dua puluh tahun aku memeluknya dan mencari-cari alasan. Kami bersalah kepadanya. Itu benar, dan itu akan selalu benar. Tapi ada dua anak di bawah kayu itu. Yang satu keluar dan tidak pernah lagi bisa melihat orang terkunci di luar tanpa membukakan pintu. Dia juga takut gelap, kamu tahu? Sampai besar. Dia cuma tidak menyuruh orang lain membayar lampunya.”

* * *

Lilin itu sudah turun seruas jari.

Pada umur enam belas, kata Maelis, Ysolde meminta izin belajar kepada Penjaga Abu, dan Maelis yang memberikannya. Ia bangga dengan gagasan itu. Ysolde pernah melihat Odile Marsh menenangkan orang mati, dan sesudahnya anak itu tidur nyenyak untuk pertama kali. Biarlah ia belajar, pikir Maelis waktu itu. Kalau orang tahu cara menenangkan yang mati, mungkin ia berhenti takut menjadi salah satunya. “Aku yang mengemas petinya,” kata Maelis. “Aku memasukkan kaus kaki wol. Jadi waktu mereka bertanya siapa yang akan menjadi segel, aku tidak perlu berpikir lama.”

“Lalu dia pulang,” kata Isaura.

“Lalu dia pulang, dan matanya merah.”

Kata itu tinggal di udara.

“Kami bilang kepada orang-orang bahwa itu penyakit rawa. Pada tahun itu juga anak-anak dapur mulai kabur. Aku menyuruh orang mencari di jalan-jalan.”

Suara Maelis semakin tipis. Kadang-kadang satu suku kata tidak sampai, dan Isaura harus menebaknya. “Dia menceritakannya di dalam sini. Belakangan. Kami punya banyak waktu, dan dia bosan. Ada yang datang kepadanya di dalam gelap, waktu lampunya mati, dan menanyakan siapa yang membayar. Sopan sekali, katanya, seperti juru tulis. Penagih. Kamu tahu namanya, jangan disebut. Dia memberinya sebuah harga. Tiga belas nama. Sesudah tiga belas, dia boleh membayar apa saja dengan siapa saja, dan satu orang bisa membeli sebuah musim.”

“Aku punya dua belas,” kata Isaura. “Di bukuku. Yang satu lagi tidak ada yang tahu.”

“Dia juga tidak. Sudah kutanya.”

Isaura membuka mulut, dan harus mencoba dua kali. “Dia dipaksa?”

“Tidak.” Ibunya mengatakannya dengan sangat hati-hati. “Aku menanyakannya dengan semua cara yang kutahu. Aku mau sekali. Dia bilang, *Dia cuma bertanya, Bu. Aku yang menunjuk.*”

Isaura memandang nyala itu, dan nyala itu tidak rebah.

“Masih ada harga yang terakhir,” kata Maelis. “Dirinya sendiri. Ditagih kalau dia mati. Itu juga dia tahu. Karena itu dia mencari ritual itu, yang mahkota itu. Orang yang tidak bisa mati tidak bisa ditagih. Selama di sini Penagih itu tidak bisa mendekat; segelnya untuk semua. Tapi dia mendengarnya. Kadang-kadang dia bilang, *Bu, dia masih di luar.* Seperti anak yang bilang ada anjing di pagar.”

*Aku cuma tidak mau ikut mati*, kata Ysolde pada pagi itu, dengan cetakan kasur di pipinya. Isaura menjawab bahwa ia tahu. Ia mengira itu cara kakaknya mengatakan sayang. Mungkin itu juga. Ia sudah tidak bisa mengambil satu benang pun dari orang itu tanpa menarik yang lain.

“Ibu,” katanya. “Lucan.”

“Ya.”

“Ibu datang—”

“Aku terlambat,” kata Maelis. “Aku datang, dan dia sudah …. Lingkarannya sudah merah. Jadi aku tidak melihatnya. Yang kutahu, dia sendiri yang cerita. Entah tahun yang keberapa. Dia sedang mengomel soal kakinya yang gatal, dan tidak bisa digaruk, dan tanpa berganti napas dia berkata, *Lucan gampang sekali, sebenarnya.*”

Isaura menggigit buku jarinya.

“Dia menyuruh orang memanggilnya. Katanya dia sakit. Katanya dia di gua di atas biara, dan takut, dan mau kakaknya. Kamu kenal Lucan? Tidak, kamu masih kecil. Dia lari. Dia tidak pakai mantel. Dia lihat garis-garis kapur itu, dan lilinnya, dan dia bukan orang bodoh, Isa. Dia tahu bahwa ada yang tidak beres. Dan dia lihat adiknya duduk di tengahnya, menggigil, dan mengulurkan tangan.”

Suara itu berhenti, dan memulai lagi. “Dia masuk. Dia duduk, dan memegang tangan itu. Ritual itu minta orang yang datang dengan rela. Dia tanya, *Sakit di mana?* Dan waktu dia akhirnya mengerti, dia tidak melepaskannya. Dia memegangnya sampai selesai. Dia bilang ….”

Isaura sudah tahu.

Ia tahu sebelum ibunya mengucapkannya. Kamar yang dikapur, lilin setebal lengan, angsa di bawah jendela. *Tutup matamu.* Bibir yang basah, yang diseka dengan punggung tangan. Bau yang tipis, seperti perapian yang dingin. Dan sebuah guci porselen yang terlalu ringan, dengan bekas satu jari yang memutar di dasarnya, sampai habis.

“*Tidak apa-apa*,” kata Isaura. “*Aku di sini.*”

“Dari mana kamu tahu itu?” bisik Maelis.

Isaura tidak menjawabnya. Ia merangkak menjauh dari peti itu, ke dekat dinding, memuntahkan roti Nell, dan tetap di sana dengan dahi di batu yang dingin. Ia sudah meminta sekali lagi. *Sekali lagi*, bisiknya malam itu, dan kakaknya memberikannya. Kakaknya, yang tidak pernah mau turun ke tempat gelap, turun ke kapel dalam gelap, meminum orang yang dibunuhnya, dan pulang dengan bibir basah, untuk menghibur adiknya yang rindu. Dan Isaura terhibur. Ia menangis sampai tertidur. Itu salah satu malam yang paling baik dalam hidupnya.

Kakaknya yang satu dibunuh. Yang satu lagi digunting dari buku. Karena itulah ada mahkota yang melorot sampai ke alis di atas kepala seorang anak yang diajari menyulam.

“Isa?” panggil suara itu. “Isa, jangan duduk di lantai. Lantainya dingin.”

* * *

“Dan aku?” tanya Isaura.

Ia sudah kembali. Ia membungkus dirinya dengan mantel, dan memeluk lutut. Di luar sudah gelap sama sekali, dan salju menggosok-gosok batu. Lilin itu tinggal separuh. Ia tidak ingin tahu. Ia menyadarinya dengan jelas. Ia juga menyadari bahwa ia sudah sangat mengenal keadaan ini, berdiri di depan sebuah pintu lemari yang terbuka sedikit. Kali ini ia menaruh tangannya di pintu itu, dan menariknya.

“Malam yang sama,” kata Maelis. “Kami semua menginap di biara, untuk upacara akhir musim gugur. Cuma sekali setahun tengkorak itu dibawa keluar dari istana. Dia memerlukannya. Dia memerlukan dua orang. Harus saudaranya, dan harus disayanginya. Itu syaratnya, dia bilang, dan dia menganggap itu menyebalkan. Kalau tidak sayang, tidak dihitung.”

“Jadi dia sayang kepadaku.”

“Iya, Nak,” kata ibunya. “Karena itu kamu yang dibawa.”

Lilin itu berdetak.

“Kamu ikut dengan senang hati. Kamu selalu ikut dengan dia; kamu itu seperti ekornya. Kamu bawa bonekamu. Dia bilang mau memperlihatkan bintang. Dia menyuruhmu menunggu di dekat dinding dengan mata tertutup waktu Lucan …. Kamu menurut. Sesudahnya kamu bilang kamu mengantuk. Jadi dia duduk di dalam lingkaran itu, dan mengambilmu ke pangkuannya.”

“Jangan,” kata Isaura.

“Dan dia menyanyi.”

Tidak ada bunyi apa pun di gua itu. Kemudian, sangat pelan, suara yang hampir habis itu menyanyikannya, dengan nada yang benar.

*Tidurlah, gandum kecil, malam belum tua,*

*angin menghitung bulirmu, satu, dua.*

Isaura punya satu ingatan. Orang lain punya banyak; ia memiliki yang satu itu saja dari seluruh lima tahun yang pertama, dan ia menyimpannya seperti orang miskin menyimpan sebuah cincin.

Pangkuan. Rambut yang masuk ke hidungnya. Nyala lilin, hangat, bergoyang, banyak sekali. Suara yang serak di atas kepalanya, dagu seseorang di ubun-ubunnya, dan perasaan bahwa tidak ada apa pun di seluruh dunia yang bisa menyentuhnya.

Sepanjang hidupnya ia pergi ke sana. Ia pergi ke sana pada malam pemakaman ayahnya, pada malam-malam yang paling buruk dari musim dingin yang ketiga, dan di atas batu altar itu, ketika pisau turun. *Seseorang pernah menyayangiku seperti ini*, pikirnya setiap kali. Ia menciptakan seluruh dirinya dari situ. Ia belajar bagaimana memegang anak orang yang sekarat, dari pangkuan itu.

Ia membawa ingatan itu ke cahaya sekarang, dan melihatnya. Lilinnya banyak karena lilin itu membentuk lingkaran. Hangatnya karena batu di bawah mereka masih basah.

“Lagu itu punyaku,” kata Maelis. “Aku yang mengarangnya, untuk kalian bertiga. Dia mengubah ujungnya. *Berikan namamu, lalu terlelap.* Orang yang mendengarnya sampai habis akan menyebut namanya sendiri, dan sesudahnya dia bukan miliknya lagi. Kamu sudah hampir tidur.”

Isaura mencari sesuatu untuk dipegang. Yang ada di dekat tangannya sebuah sepatu. Ia mengambilnya, memeluknya di dada, dan terayun ke depan dan ke belakang. Tidak ada air mata. Untuk yang ini tidak ada. Ia mencoba membenci ingatan itu, dan yang mengerikan adalah bahwa ia tidak bisa. Ingatan itu masih hangat. Lengan itu masih memeluknya. Di dalamnya, sampai sekarang, ia masih merasa aman.

* * *

“Ada yang tidak kumengerti,” kata Maelis.

Lama sesudahnya. Isaura mungkin tertidur; mungkin tidak. Kakinya sudah tidak terasa. Lilin itu tinggal dua jari.

“Aku naik dari biara. Sebuah tempat tidur kosong, lalu satu lagi, dan aku berlari. Itu jauh. Aku tidak mungkin sampai. Aku sudah menghitungnya, Isa; aku punya waktu dua puluh tahun untuk menghitungnya, berapa langkah, berapa lama lagunya. Bait yang terakhir itu mestinya sudah selesai waktu aku masih di tikungan. Dan waktu aku masuk, dia masih menyanyi.”

Suara itu menjadi sangat pelan. “Dia menyanyikan bait yang tidak ada. Aku tidak pernah mengarangnya. Itu bukan bagian dari ritual mana pun; aku sudah menanyakannya. Dia duduk di sana dengan kamu di pangkuan, dan matanya terpejam, dan pipinya di rambutmu, dan dia menyanyi:

“*Kalau kau bangun nanti dan aku tiada,*

*marahlah padaku, asal kau ada.*”

Isaura tidak bernapas.

“Apa artinya?” tanyanya.

“Aku tidak tahu.”

“Tapi Ibu bertanya.”

“Setiap tahun. Kutanya, *Kenapa kamu menambahnya?* Dia bilang, *Menambah apa?* Kutanya, *Kamu menungguku?* Dia pura-pura tidur. Dua puluh tahun, di tempat sesempit ini, dan dia pura-pura tidur.” Terdengar bunyi yang mungkin sebuah isakan. “Mungkin dia cuma senang menyanyi. Mungkin dia lupa ujungnya. Kamu jangan memercayai apa-apa dari situ, Isa. Janji. Aku sudah mencobanya, dan aku tidak pernah sampai ke dasarnya.”

Isaura tidak berjanji.

Sesudah itu cepat, kata Maelis. Ia menarik Isaura dari pangkuan itu. Seluruh kekuatan Ysolde ada di dalam lingkaran. Lingkaran itu menunggu darah yang kedua, tidak mendapatkannya, lalu berbalik kepada orang yang memanggilnya. Ysolde jatuh begitu saja. Kemudian Halvard datang, dan Cassian. Halvard melihat Lucan. Ia mencabut pedangnya dan berjalan kepada gadis yang pingsan itu. Maelis berdiri di depannya.

“Kubilang, *Lewat aku dulu.* Dia hampir melakukannya. Jangan menyalahkannya. Aku sendiri tidak tahu apa aku mau dia berhenti.”

Maka mereka menawar, di atas anak mereka yang mati, dengan suara berbisik. Namanya dibakar malam itu juga. Harus ada segel, dan harus ada yang membayarnya. “Mereka mau bilang kepada tanah bahwa dia sudah mati. Jadi semuanya harus benar. Air, garam, doa. Aku yang memandikannya. Dia bernapas, Isa. Kami semua mendengarnya. Hal terus berkata, *Masih lama?* Tidak ada yang mau menyebutnya. Orang yang didoakan sebagai mayat padahal dia bernapas, itu meninggalkan bekas. Penagih menaruh warna itu di matanya, dan malam itu warnanya menetap.”

“Ayah menulis di Buku Silsilah,” kata Isaura. “Dia memotong halamannya dengan penggaris.”

“Dia memang rapi kalau sedang hancur. Kami bertiga memegang tulang itu, supaya ada yang tetap ingat. Tanganku melepuh; aku menyisirinya dengan tangan begitu.” Suara itu ragu. “Tapi sesudahnya Hal melihat kepadanya dan bertanya, *Benda itu sudah siap?* Sungguh-sungguh bertanya. Dia ingat apa yang dilakukannya, dan dia lupa bahwa dia pernah menggendongnya. Aku melihat itu hilang dari wajahnya. Seperti orang mematikan lampu di sebuah rumah, kamar demi kamar. Dan dia menangis, dan bertanya kepadaku kenapa pipinya basah.”

Laki-laki yang mengajarinya membaca. Yang menangis kalau ada kuda yang mati.

“Dan dia bangun di dalam sini,” kata Isaura kemudian. “Dalam gelap.”

“Hari ketiga. Dia tidak berteriak. Dia mengetuk. Tiga kali, berhenti. Tiga kali.”

Suara itu hilang sama sekali, dan Isaura mengira itu sudah selesai, sampai suara itu kembali. “Untuk kedua kalinya. Ayahnya ada di luar, dan memilih, dan bukan dia. Aku bilang, *Ibu di sini.* Dia bilang, *Nyalakan lampunya.* Dan lilinnya ada, Isa. Di dekat bahunya. Aku yang menaruhnya. Batu apinya di sakuku. Aku takut mereka melihat cahayanya sebelum tutup itu rapat, dan sesudahnya tidak cukup udara, dan aku tidak pernah …. Aku harus bilang kepadanya bahwa lilin itu ada, dan bahwa aku tidak menyalakannya. Satu goresan. Dari semua yang kulakukan kepadanya, itu yang tidak bisa kumaafkan.”

Isaura meraba ke dalam peti. Di dekat lekukan yang pendek itu, terselip di lipatan kain, ada lilin itu, lebah, setinggi sejengkal, dengan sumbu yang masih putih. Waktu Ysolde keluar, kakinya menyenggolnya sampai berguling. Jari Isaura menyentuh sesuatu yang lain di sebelahnya, kecil, licin, dan keras. Ia menjepitnya dengan kuku, dan mengangkatnya ke cahaya.

Sebutir gandum. Tua sekali. Gemuk, dan utuh.

“Bu,” katanya. “Aku menemukan gandumnya.”

Tidak ada jawaban.

“Dia bercanda soal ini. Waktu ulang tahunnya. Dia makan roti gosong, dan bilang tidak ada gandum di bawah lidahnya waktu dia bangun. Dia bilang, *Ibu sendiri tidak mau tanah menerimaku.*” Isaura memegang butir itu di atas telapaknya yang terbuka. “Dia tertawa.”

Kesunyian itu begitu panjang sampai lilin itu condong, dan tegak kembali, oleh angin yang biasa.

“Dia tidak pernah bertanya kepadaku,” kata Maelis. “Dua puluh tahun. Dia tidak pernah bilang bahwa dia tahu.” Setiap kata itu harus dicari. “Itu bayaran. Orang membayar tanah supaya tanah mengambil anaknya. Aku tidak membayar, karena aku tidak menyerahkannya. Kukepal di tanganku, supaya mereka tidak lihat. Tolong bilang kepadanya. Tolong, Isa. Itu saja. *Aku tidak menyerahkanmu.*”

Suara itu menangis sekarang. Mereka berdua menangis. Isaura melingkarkan lengannya ke sisi peti itu, ke ukiran gandum itu, seerat-eratnya, dan kayu itu tidak hangat.

* * *

Mereka tidak membuang sisa lilin itu untuk hal-hal yang besar.

Maelis ingin tahu apakah angsa-angsa itu masih ada. Ia ingin tahu siapa yang mengurus kebun beri. Ia bertanya apakah Isaura punya kekasih, dan mengeluarkan bunyi tidak puas mendengar jawabannya. Ia mengaku sudah berbohong. Pada bulan-bulan yang pertama Ysolde selalu bertanya kapan ia boleh mendapatkan adiknya. Maelis berkata bahwa adiknya mati malam itu juga, supaya Ysolde berhenti menginginkannya. Ysolde diam selama berhari-hari. Sesudahnya, setiap tahun, pada satu hari di musim dingin, ia bertanya hitungan sudah sampai berapa.

“Aku tidak tahu kenapa,” kata Maelis.

Isaura tahu. Ia melihat dua puluh bungkusan di lantai, dari yang paling kecil sampai yang paling besar. Ia melihat sepasang tangan yang berhenti di rambutnya, di dalam ceruk yang penuh asap, sesudah seorang anak mengigau, *Kak Isa.* Selama itu Ysolde menghitung ulang tahun seseorang yang dikiranya sudah mati, yang hampir dibunuhnya sendiri, dan menebak-nebak sarung tangan apa yang akan disukai orang itu. Isaura menceritakannya. Ibunya mendengarkan, dan berkata, “Kaus kaki? Untuk umur dua puluh?” dengan kecewa.

Kemudian Maelis bertanya tentang pondok itu, karena Isaura menyebutnya, dan ia tidak mau berhenti bertanya. Berapa kamarnya? Siapa yang memasak? Isaura menceritakan roti yang pertama. Ia menceritakan ayam yang diberi nama, perang melawan rubah, dan seorang gadis dengan sapu yang dipegang terbalik, yang berkata kepada debu bahwa ia tidak akan mengulanginya dua kali. Ia menceritakannya dengan jujur, sampai ke jumlah domba yang hilang, sampai ke lima belas gundukan di belakang kandang. Pada domba itu ibunya masih tertawa. Pada gundukan itu tidak lagi.

“Dia menyapu?” kata Maelis. “*Dia*?”

“Tidak bersih.”

“Tidak. Tentu tidak.” Lama sekali. “Aku senang dia pernah punya dapur. Aku tidak tahu apa boleh aku senang.”

“Aku juga tidak tahu, Bu,” kata Isaura. “Aku sudah mencarinya sejak awal musim gugur.”

“Dan yang bicara terus itu?” tanya Maelis. “Yang bersamamu waktu itu. Dia menawari orang mati itu kancing, kurasa. Aku mendengarnya. Aku mau tertawa, dan aku tidak ingat caranya.”

“Wren. Anak Paman Cassian.”

“*Cassian* punya anak?” Kayu itu seperti ikut bergerak. “Siapa yang mau?”

Isaura menceritakan sebuah topi yang terbang di atas dermaga, dan perempuan pesisir yang mengejarnya. Ia menceritakan seekor katak di dalam ember dengan status tamu. Ia menceritakan bahwa anak itu satu-satunya orang di dunia yang berani menyuruh Ysolde mencuci tangan. Tentang yang hilang dari mulut anak itu ia tidak bercerita, dan Maelis, yang pernah membesarkan tiga orang, menunggu sebentar di tempat cerita itu seharusnya ada.

“Kamu pandai sekali tidak bilang,” kata ibunya. “Itu dari ayahmu. Dia bisa makan malam satu jam penuh dengan atap yang terbakar, dan baru menyebutkannya sesudah buah. Jangan disimpan. Tidak ada gunanya disimpan.”

Kaki Isaura sudah mati rasa sampai ke lutut, dan ada pikiran yang datang kepadanya dengan sangat ramah. Ia bisa tinggal. Ia belum pernah punya ibu; ia punya satu malam, dan malam itu hampir habis. Ia bisa berbaring di lekukan yang pendek itu, yang seukuran dengannya, dan mendengarkan orang mengomelinya sampai suara itu selesai. Biarlah orang lain yang menunggang kuda ke selatan. Di sana ada seorang anak yang marah kepada rak buku. Isaura menggosok kakinya sampai sakit.

“Ujungnya bagaimana?” tanyanya. “Lagu itu. Yang punya Ibu.”

Maka Maelis mengajarkannya. Isaura mengira ia harus menghafalnya. Tetapi ketika suara itu sampai ke tempat yang selalu dikelilingi Ysolde seperti orang mengitari lubang di lantai, mulutnya sudah lebih dulu sampai di sana.

*Tidurlah, gandum kecil, jangan takut gelap,*

*lampu kutinggalkan sampai fajar hinggap.*

“Kamu tahu,” kata ibunya dengan heran.

“Iya,” kata Isaura. “Rupanya aku tahu.”

Mereka menyanyikannya dua kali. Pada kali yang kedua lebih banyak suara Isaura.

Garis di luar gua mulai kelabu. Lilin Odile sudah menjadi genangan dengan sebuah nyala yang berdiri di tengahnya. Isaura menaruh lilin yang lama ke dalam mantelnya, dan butir gandum itu ke dalam lipatan Buku Nama, di sebelah kertas putih yang kosong. Ia menaruh sepatu itu kembali di tempatnya. Tumitnya rapat. Ujungnya menghadap ke luar.

“Aku akan pulang,” katanya. “Aku akan bicara dengannya.”

“Kamu mirip Lucan.” Suara itu datang dari jauh sekali sekarang. “Isa. Dengarkan Ibu.”

“Aku dengar.”

“Dia menyayangimu,” kata Maelis. “Itu yang harus kamu takuti.”`
},
{
  id: "b36", label: "Bab 36", title: "Aku Menyesal Ketahuan",
  scene: "assets/images/scenes/s36.webp", mood: "court", ambient: ["wind"], music: "dread",
  text: `*Lucan Velmere, putra mahkota. Berisik kalau makan. Dia datang kalau dipanggil.*

Kakaknya menunggu di Balai Tengkorak, dengan tengkorak itu di pangkuannya.

Isaura masuk dengan sepatu yang masih basah. Tidak ada penjaga di gerbang yang menanyainya, dan tidak ada pelayan di tangga. Semua orang yang dilewatinya memandangnya, lalu memandang ke arah balai, lalu ke lantai. Di dalam, dua baris lilin menyala di sepanjang dinding, sampai ke ujung, dan semuanya rebah ke satu arah.

Ysolde duduk di anak tangga di bawah tiang batu. Ia tidak duduk di kursi mana pun; ia tidak perlu. Punggungnya lurus, gaun hitamnya terhampar rapi di anak tangga. Benda berumur empat ratus tahun itu terletak di antara kedua tangannya dengan wajar, seperti kucing. Ia tampak segar. Ia kelihatan sudah tidur.

“Delapan hari,” katanya. “Kudamu jelek. Yang bagus akan sampai dalam tujuh.”

Pintu tertutup di belakang Isaura. Ia berjalan di antara potret-potret itu, dan ia tahu langkahnya sendiri terdengar sampai ke ujung.

“Kamu tahu aku ke mana,” katanya.

“Ada tanah gua di sepatumu.” Mata merah itu naik ke wajah Isaura dan berhenti di sana, dan sesuatu di balik ketenangannya bergeser sedikit. “Ibu masih suka mengomel?”

Isaura sudah menyiapkan dirinya untuk banyak hal selama empat hari di atas pelana. Untuk nada itu tidak.

“Dia bertanya apa aku makan,” katanya.

“Dia selalu bertanya begitu. Dia menanyakannya kepadaku juga, di dalam *peti*. Kubilang, tentu, Bu, sup angsa.” Ysolde mengusap tulang pelipis itu dengan ibu jari. “Dia lemah?”

“Ya.”

“Hm,” kata Ysolde.

Ia tidak bertanya apa-apa lagi tentang itu. Isaura menunggu. Kakaknya melihat ke lilin yang paling dekat, lalu membetulkan letak roknya.

“Kenapa kamu membiarkanku pergi?” tanya Isaura. “Kamu tahu pada malam itu juga. Kamu bisa menghentikanku di gerbang.”

“Buat apa? Kamu bertanya kepada semua orang. Kamu menggali, kamu memakai *kursi*. Kupikir, biarkan dia sampai ke dasar.” Ia mengangkat bahu. “Aku mau kamu pulang tanpa ada lagi yang bisa kamu tanyakan. Sekarang kamu sudah tahu semuanya. Rasanya lega, kan? Aku lega sekali. Tidak ada satu orang pun di dunia ini yang tahu semuanya selain kamu.”

“Itu bukan—”

“Dan tidak ada yang mati,” kata Ysolde. Ia menegakkan badan, dan dagunya naik. “Kamu tidak memperhatikan? Tanyakan kepada juru arsipmu. Delapan hari. Tidak seekor ayam. Aku jadi anak baik. Aku bahkan menyuruh orang-orang di halaman itu berhenti berlutut waktu makan siang, karena lantainya basah.” Ia menunggu. “Kamu tidak memuji?”

Dulu, di bawah sehelai kain peneduh, Isaura pernah memujinya. Ia mengingat rasanya.

“Tidak,” katanya.

Ysolde menghela napas. “Baik. Lalu capnya. Kamu taruh di mana? Aku mencarinya di laci, di kapel, di lemari dapur. Aku membalik kasur juru arsipmu, dan dia melihatku seperti melihat tikus di rak buku. Aku mau menyuruh orang membetulkan talang saja harus pakai cap, sekarang.”

Isaura memikirkan sebuah kamar di atas bengkel gerobak, dan tidak membiarkan pikiran itu sampai ke wajahnya. Ia tidak menjawab.

“Dia belajar,” kata Ysolde kepada tengkorak itu. Ia hampir kedengaran bangga.

* * *

Lalu Isaura menceritakannya. Ia berdiri di tengah balai, di atas batu tempat ia dulu berdiri dengan mahkota yang melorot, dan menceritakan malam itu dari awal.

Sebagian milik Maelis, dan sebagian lagi miliknya sendiri.

Ia menceritakan boneka itu, dan bintang yang tidak jadi dilihat. Garis-garis kapur. Lilin yang berdiri melingkar. Batu yang hangat, dan kenapa batu itu hangat. Pangkuan. Ia menceritakan bagaimana sehelai rambut masuk ke hidungnya, dan bagaimana dagu seseorang menekan ubun-ubunnya.

Ia mencari wajah di atas dagu itu. Ia sudah mencarinya selama empat hari, dengan mata terpejam di atas pelana. Ia tahu wajah siapa yang seharusnya ada di sana; wajah itu ada di depannya, sepuluh langkah jauhnya, dan umurnya tidak berubah sehari pun. Tetapi di dalam ingatan itu tempatnya tetap kosong, dengan tepi yang rata. Apa yang dibakar tidak kembali.

Ysolde mendengarkan dengan kepala miring.

“Bonekanya di tangan kiri,” katanya di satu tempat. “Yang kanan memegang rambutku.” Dan di tempat lain, “Dua belas lilin. Bukan sepuluh.”

“Kamu hampir membunuhku.”

“Iya.”

“Kamu mengatakannya seperti *dua belas lilin*.”

“Kamu mau aku mengatakannya bagaimana?” Ysolde tidak kedengaran marah. “Itu tertunda, bukan batal. Semua orang selalu mengira itu batal.” Ia memutar tengkorak di pangkuannya sampai sisi kirinya menghadap ke cahaya, dan menaruh ujung jarinya di atas noda yang gelap itu. Ia mengusapnya dengan lembut. “Ini masih ada. Mereka mencoba garam, cuka, pasir. Itu tidak akan hilang. Itu Lucan. Sudah dibayar, dan sudah diterima, dan masih dihitung.”

Sebesar daun, merambat ke dalam retakan yang halus. Isaura melihat noda itu pada malam penobatannya. Tangannya ada di atasnya. Ia bersumpah di sebelah darah Lucan, dan ketika tangannya tidak mau berhenti gemetar ia menyanyikan lagu itu.

Ia berpegangan pada sandaran sebuah kursi. Ada tujuh kursi di barisan itu. Dulu di atasnya ada bantal.

“Ibu bercerita soal lumbung,” katanya.

Ibu jari itu berhenti.

“Itu tidak ada hubungannya,” kata Ysolde.

Terlalu cepat. Mereka berdua mendengarnya. Di sepanjang dinding nyala-nyala itu mengecil, satu per satu, dan bangkit lagi.

“Kamu mengetuk,” kata Isaura. “Tiga kali, berhenti, tiga kali. Lalu kamu mendengar—”

“Kubilang itu tidak ada hubungannya.” Suaranya sangat rata. “Itu sebuah bangunan. Bangunannya jelek. Yang lain?”

Isaura melihat kuku yang menekan tulang itu. Ia bisa menekannya. Ia tahu persis di mana tempatnya, dan ia seorang adik; ia dilahirkan dengan peta itu. *Jadi di situ.* Tetapi ada yang bersandar di dadanya dari dalam, seorang anak yang tidak dipilih, dan ia tidak menekannya.

“Yang lain,” katanya. “Zerakh.”

Sesuatu yang aneh terjadi. Ysolde tersenyum. Senyum itu senyum yang sebenarnya, kecil dan akrab, seperti kalau orang asing di seberang laut menyebutkan nama jalan di kota kelahiranmu. Ia menengadah. Di dinding di belakangnya bayangannya menengadah juga, sesaat kemudian.

“Oh, dia,” katanya. “Orang selalu menceritakannya seakan-akan dia membujukku. Dengan asap dan tanduk. Padahal dia sopan sekali. Dia tidak pernah memaksaku, Isa. Tidak pernah satu kali pun. Dia cuma bertanya siapa yang membayar.” Ia menaikkan sebelah alisnya. “Tahu tidak, selama ini dialah satu-satunya yang *bertanya*.”

* * *

Ysolde menggeser roknya, dan memperhatikan tujuh kursi yang berjajar itu seperti orang memeriksa perabot yang ditinggalkan penyewa.

“Yang ketiga itu kursiku,” katanya. “Kakinya goyah sebelah. Aku mengganjalnya dengan surat dari guru sejarah. Sekarang tidak goyah lagi, jadi ada yang membetulkannya, dan tidak bertanya kepunyaan siapa.” Ia menoleh. “Kamu sudah memberi tahu mereka?”

Isaura tahu apa yang dimaksud kakaknya. “Belum.”

“*Sesudah panen*, katamu. Panen sudah di dalam lumbung.”

“Kamu mau aku memberi tahu mereka?”

“Oh, tidak usah repot. Aku cuma suka melihatmu menundanya.” Ysolde bersandar ke tiang batu di belakangnya, dan tengkuknya beristirahat di sana dengan enak. “Kamu pandai sekali duduk di kursi orang, Isa. Kamu minta maaf dulu kepada bantalnya. Dua puluh tahun aku berbaring dan menyusun apa yang akan kulakukan kepada orang yang memakai mahkota Lucan. Ada daftarnya. Yang paling ringan soal kuku. Lalu aku melihat orangnya, dan mahkotanya melorot sampai ke hidung, dan dia sedang memberikan makan malamnya kepada orang lain.”

Ia mengernyit, seolah hal itu masih mengganggunya. “Merusak seluruh daftar.”

“Kamu boleh mengambilnya,” kata Isaura. “Waktu itu. Kalau kamu mengatakannya di depan mereka, dan tidak ada yang mati, aku akan melepaskannya. Aku tidak pernah menginginkannya.”

“Aku tahu. Itu yang paling menghina.” Kali ini tidak ada senyum. “Orang tidak *melepaskan* takhta kepadaku, seperti sisa kue. Aku mau mereka melihat ke atas, dan tidak ingat bahwa pernah ada orang lain di situ. Selamanya. Bukan sampai aku batuk, lalu mereka mulai mengukur kepala siapa berikutnya.”

Di mata itu ada barisan potret, kecil dan terbalik, sampai ke ujung. Di sebelah potret Lucan, yang terakhir, ada sebatang paku yang tidak menahan apa-apa. Dua puluh tahun Isaura melewati paku itu, dan mengira paku itu untuknya.

Ada satu pertanyaan yang tersisa. Isaura sudah tahu jawabannya. Ia tahu kata-kata yang terakhir, dan siapa yang meminum abunya. Tetapi seumur hidupnya ia tidak bertanya, dan menamai itu kesabaran. Ada seribu orang di dalam buku di bawah lengannya yang mati di antara satu *nanti saja* dan yang berikutnya. Ia berjalan sampai ke kaki tangga itu.

“Kamu membunuh Lucan?”

“Iya,” kata Ysolde.

Tidak ada yang runtuh. Lilin-lilin tetap menyala.

“Kamu menyesal?”

Ia mengharapkan olok-olok. Ia mengharapkan alis itu lagi. Ternyata kakaknya memikirkannya. Ysolde menunduk ke tengkorak di pangkuannya, dengan garis kecil di antara alis, dan masuk ke dalam dirinya untuk mencari, dengan jujur, seperti orang yang ditanyai apakah ia menyimpan sebuah kunci lalu memeriksa semua sakunya. Isaura melihatnya mencari, dan tidak bernapas. *Satu kata*, pikirnya. *Satu saja. Yang jelek juga boleh. Aku akan membawanya ke mana-mana. Aku akan membuat rumah dari situ.*

Ysolde mengangkat wajah.

“Aku menyesal ketahuan,” katanya.

Ia tidak bermaksud melukai. Itu yang ditemukannya di sana, dan ia menyerahkannya.

Isaura mendengar sesuatu di dalam dirinya berhenti menunggu. Sangat pelan. Bunyinya seperti kursi yang digeser kembali ke bawah meja, di sebuah dapur, sesudah makanannya dingin.

Ia membuka Buku Nama.

“Pip Holt,” katanya. “Delapan tahun. Selalu terlambat setengah ketukan. Tilda Wray, sembilan. Bersiul lewat lubang gigi. Hob Fenner, sepuluh, takut angsa. Nessa Croft. Jory Croft, kakaknya. Bettany Marl. Wat Sedge. Idony Pell. Col Harrick, paling tua, dia yang menjaga yang kecil-kecil. Merrin Tate. Oda Lark. Davy Stroud.” Ia menahan halaman itu dengan jarinya. “Dua belas. Yang satu lagi tidak ada yang tahu. Aku tidak minta kamu menangis. Aku minta kamu mengulang satu. Yang mana saja. Baru saja kubacakan.”

Balai itu sunyi.

“Pip,” kata Ysolde sesudah beberapa saat. “Yang pertama. Ada … Holt? Itu nama juru arsipmu.” Ia mengerutkan kening. Ia mencoba; itu yang tidak tertahankan. Bibirnya bergerak, dan tidak menemukan apa-apa. “Mereka anak-anak dapur,” katanya. “Ada yang rambutnya dikepang. Aku memberi mereka kue. Mereka tidak merasa apa-apa. Kenapa aku harus hafal?”

“Karena mereka punya nama.”

“Semua orang punya nama, Isa. Itu sebabnya bisa dipakai.”

Ysolde menaruh tengkorak itu di anak tangga di sebelahnya, dan berdiri. Ia turun dua anak tangga. Wajahnya menjadi sungguh-sungguh, hangat, dan mengerikan. “Dengar. Aku tidak bisa memberikan itu, karena aku tidak punya. Aku bisa memberikan yang lain. Siapa yang pernah menyakitimu? Aku akan mengambilkan kepala mereka. Semuanya. Yang mengirim pemburu, yang terbatuk waktu mahkotamu melorot, laki-laki di penjara itu juga, aku tidak akan pilih kasih. Akan kubariskan di teras, dan kamu tinggal menghitung. Katakan saja mulai dari siapa.”

“Kalau begitu, mulai dari dirimu,” kata Isaura.

Kalimat itu mengena. Ysolde mundur, setengah langkah saja, dan tumitnya mengenai anak tangga.

Ada sebuah suara yang dipakai Isaura untuk membacakan perjanjian. Ia belajar memakainya pada umur dua puluh satu, di ruangan ini, dan suara itu datang sekarang, sebelum ia memanggilnya. Suara itu naik ke balok-balok dan sampai ke potret yang paling ujung.

“Ysolde Velmere,” katanya. “Putri Halvard dan Maelis. Kamu berdiri di balai mahkota. Aku Ratu Nythoria, dan aku mengadilimu. Atas tiga belas anak dari dapur istana ini. Atas Lucan Velmere, putra mahkota. Atas Corwin Pike dan Kapten Reyne dan orang-orangnya, atas keluarga Thale, atas enam puluh empat orang di Dunmarrow yang sudah menaruh senjata. Atas tiga puluh satu orang yang mengambil jatah di Lumbung Agung. Atas Oswin Dray. Atas Garret Lowe, dan Alder Finch, dan setiap orang yang jatuh di samping gerobaknya sejak musim semi, sebab kamu menghabiskannya dan aku tidak bertanya. Hukumannya peti itu. Kamu akan kembali ke dalamnya. Dan sebelum tutupnya dipasang, namanya akan dibacakan di depanmu. Semuanya, satu per satu, sampai habis, dan kamu akan mendengarkan.”

Gema itu lama hilangnya.

Isaura belum pernah menjatuhkan hukuman kepada seseorang yang rambutnya masih diingatnya di antara jarinya. Kakinya gemetar. Kedua tangannya tidak.

Mulut Ysolde bergetar. Ia menekannya dengan punggung tangan, tetapi tawa itu lolos juga, dari hidung.

“Maaf,” katanya. “Maaf. Bagus sekali. Suaramu sampai ke belakang; aku saja tidak pernah bisa.”

Ia mengusap matanya. Ia benar-benar geli, dan di bawah gelinya ada sesuatu yang lebih mirip rasa sayang daripada ejekan. “Kapten penjagamu ada di luar. Dia berlutut kepadaku tadi, dan lututnya sakit, dan dia tetap berlutut. Separuh istana ini memakai jerami.” Seharusnya ia berkata *Yang Mulia* di balai ini. Mereka berdua tahu. Ysolde memiringkan kepala, memilih kata yang lain, dan mengucapkannya pelan-pelan. “Siapa yang akan menjalankannya, *Isa*?”

* * *

“Kak Merah!”

Pintu di ujung balai itu terbuka sepenuhnya, dan Wren berlari masuk, dengan topi yang miring dan debu di kedua lututnya.

“Aku *menemukan* jalannya!” serunya. Ia terengah-engah oleh kemenangan. “Ada pintu di belakang rak yang di belakang rak peta! Terus ada tangga. Maren lagi membaca. Aku tidak bilang-bilang. Aku tiba-tiba saja punya ide, terus kakiku jalan sendiri. Pintar, kan?” Kemudian ia melihat siapa yang berdiri di bawah tangga, dan wajahnya yang bersinar itu ragu-ragu di antara marah dan rindu. “Oh. Kak Isa sudah datang.”

Benang di pergelangan kirinya merah sekali.

“Wren,” kata Isaura. “Ke sini. Pelan-pelan. Ke belakangku.”

“Kenapa?”

“Tikus,” kata Ysolde. Ia bahkan tidak mengangkat suaranya. Ia hanya mengulurkan tangan ke samping, sedikit terbuka, tanpa melihat, seperti orang yang mengulurkan tangan untuk mengambil cangkir yang selalu ada di tempatnya.

Wren melewati Isaura. Ia melakukannya dengan sedikit sengaja, dengan dagu diangkat, sebab ia masih marah. Ia menaruh tangannya di dalam tangan Ysolde.

Dari pintu yang tadi dilewatinya masuk orang-orang.

Mereka tidak berisik. Dua puluh orang, tiga puluh, dan sesudah itu Isaura berhenti menghitung, sebab lorong di belakang mereka juga penuh. Jerami di pergelangan. Ia mengenal pembuat sabun itu, dan ibu si Nan, yang tidak membawa Nan. Mereka tersenyum kepadanya dengan malu.

Mereka berdiri melingkar, tiga lapis, di sekeliling tangga, dan ketika Ysolde menoleh kepada mereka, seluruh lingkaran itu berlutut dengan satu bunyi. “Mawar Abu,” kata mereka, hampir bersamaan. Mereka mulai menyebutnya begitu sesudah taman itu, sebab nama yang lain tidak pernah mau tinggal di kepala mereka. Ysolde, untuk sekejap, menutup mata.

“Yang Mulia!”

Rendal Croy berdiri di pintu samping. Wajahnya basah oleh keringat, dan ada debu di lututnya juga, tetapi pedangnya sudah tercabut, dan di belakangnya ada selusin orang yang lain yang belum memakai jerami. Ia rupanya sudah mengambil keputusan, di lorong itu, sendirian, dan harganya tidak sedikit. “Beri perintah saja,” katanya.

Seorang prajurit muda sudah maju selangkah. Ujung tombaknya setinggi dada Ysolde. Isaura melihat ujung itu. Ia teringat lutut Wren, dan telapak tangan dengan lumut di dalam lecetnya. *Selama belum selesai, cuma yang kecil-kecil yang bocor.* Ia tidak tahu seberapa kecil luka tombak.

“Turunkan!” katanya. “Semuanya. Mundur. Jangan ada yang menyentuhnya.”

“Yang Mulia—”

“Kalau dia berdarah, anak itu yang berdarah. *Turunkan!*”

Tombak itu turun. Wajah Croy, ketika ia mengerti, tidak akan dilupakan Isaura.

“Lihat?” kata Ysolde kepada Wren. “Kak Isa baik. Dia tidak suka orang berkelahi.”

“Kita mau ke mana?” tanya Wren. Untuk pertama kali ia melihat berkeliling, kepada semua orang yang berlutut itu, lalu kepada tombak, dan alisnya turun. “Kenapa mereka semua ada di sini?”

“Jalan-jalan. Kamu ingat gunung itu? Di sana ada salju lagi sekarang. Aku berutang kepadamu satu batu yang bagus.” Ysolde membungkuk, mengambil tengkorak itu dari anak tangga, dan menyelipkannya di lekuk lengannya. Kemudian ia melihat ke bawah.

Wren tidak menarik tangannya. Ia hanya menggenggam lebih erat, dan bersandar sedikit ke rok hitam itu, seperti yang selalu dilakukannya kalau ada banyak orang asing. Kancing tanduk di pita tua di pergelangan Ysolde menyentuh benang merah di pergelangan anak itu.

Ysolde berdiri dengan mulut sedikit terbuka. Apa pun yang hendak dikatakannya berikutnya tidak keluar. Isaura melihatnya. Sebentar, tidak lebih panjang daripada orang mengambil napas sebelum masuk ke air, jari-jari itu melonggar, seolah hendak melepaskan. Di dinding, bayangan yang selalu terlambat itu sudah lebih dulu menoleh kepada Ysolde, dan menunggu.

Jari-jari itu menggenggam kembali.

“Tujuh malam lagi upacara akhir musim gugur,” kata Ysolde. Sekarang ia bicara kepada Isaura, dengan suara yang jelas dan teratur. “Malam yang sama, dua puluh tahun. Cuma malam itu, setahun sekali. Aku sudah menunggu dua puluh kali. Yang pertama sudah dibayar. Tinggal satu lagi, dan kamu tahu syaratnya, Ibu pasti mengatakannya. Harus kamu. Dan harus mau.”

Ia sedikit mengangkat tangan yang menggandeng Wren. “Yang ini sepupu. Darahnya tidak laku. Aku tidak akan apa-apakan dia. Aku cuma mau kamu punya alasan.”

“Ysolde,” kata Isaura. Suara ratu itu sudah tidak ada. “Ibu menitipkan sesuatu untukmu. Dia bilang—”

“*Jangan.*”

Setiap lilin di balai itu padam, dan menyala lagi.

Mereka saling memandang di atas kepala orang-orang yang berlutut. Wajah Ysolde putih. Ia menarik napas satu kali, membetulkan topi Wren, dan berjalan. Lingkaran itu terbuka untuknya. Tidak ada yang mencegahnya. Suara Wren terdengar sampai ke pintu, bertanya apakah Tuan Untung boleh ikut, dan apakah di gunung ada lalat untuk dimakannya.

Di ambang pintu Ysolde berhenti. Cahaya lorong ada di belakangnya, dan tengkorak itu di lengannya, dan ia tidak menoleh sepenuhnya.

“Datanglah,” katanya. Hampir lembut. “Kamu selalu datang kalau dipanggil.”

Isaura berdiri di antara kursi-kursi yang kosong. Ia pernah mendengar kalimat itu, di atas lantai sebuah kamar yang dikapur, dengan lilin yang condong. Waktu itu Ysolde mengucapkannya tentang orang lain.`
},
{
  id: "b37", label: "Bab 37", title: "Setetes Setahun",
  scene: "assets/images/scenes/s37.webp", mood: "chapel", ambient: ["rain"], music: "theme",
  text: `*Halvard Velmere, raja. Menangis kalau ada kuda yang mati. Menyelesaikan segala sesuatu dengan rapi.*

“Dia membawa Wren,” kata Isaura.

Pamannya sedang mengelap altar. Ia berhenti, dengan kain di tangan. Isaura mengatakan sisanya dari ambang pintu kapel, karena ia belum tahu apakah ia mau masuk. Gerbang utara. Tiga puluh orang, atau tiga ratus. Tengkorak itu. Gua. Tujuh malam. Ia memakai kalimat yang pendek, dan tidak melunakkannya.

Cassian tidak berteriak. Ia melipat kain itu menjadi dua, menjadi empat, lalu menaruhnya di tepi altar dan meratakannya.

“Dia sehat?” tanyanya. “Waktu pergi?”

“Dia membawa kataknya.”

Kepala itu mengangguk beberapa kali.

“Aku sudah bertemu Ibu,” kata Isaura. “Di gua itu. Dia masih ada; suaranya. Dia menceritakan semuanya. Lumbung itu, Penagih, Lucan. Malam itu, sampai ke siapa yang memegang buku. Jadi kalau ada yang masih Paman sembunyikan dariku, Paman menyembunyikannya sendirian.”

Kata-kata itu sampai. Cassian mencengkeram altar. Mula-mula Isaura mengira orang tua itu akan jatuh. Tetapi yang terjadi sebaliknya; sesuatu di dalam punggung itu, yang sudah berbulan-bulan ditahan, dilepaskan, dan pamannya mengeluarkan bunyi seperti orang yang menurunkan sebuah peti dari bahunya.

“Semuanya?” kata Cassian. “Dari ujung ke ujung? Kamu yakin?”

“Ya.”

“Dia Ysolde,” kata pamannya. Ia mengucapkannya keras-keras. Ia memasang telinga ke arah jendela, ke taman yang gelap dan kosong, dan bibirnya gemetar. “Dia kakakmu. Dia keponakanku. Aku menggendongnya mendekati seekor kuda. Ysolde. *Ysolde.*” Ia menunggu. “Tidak ada yang hilang. Tidak ada lagi yang hilang.”

“Apa maksudnya, hilang?”

“Setiap kata yang kuucapkan tentang dia, Wren yang membayarnya. Selama kamu belum tahu sendiri.” Air matanya sudah mengalir, tetapi suaranya mantap. “Waktu musim panas kamu datang ke sini, dan aku bilang, *itu kakakmu*. Dua kata. Aku sudah memilih yang paling pendek. Simpul itu memilih yang paling sering dipakai.” Ia berhenti. “Dia mengambil *pulang*. Dan dia mengambil *ayah*.”

Isaura kembali berdiri di ambang pintu itu, pada petang yang lain. Seorang anak dengan ember katak membuka mulutnya, dan bibirnya sudah berbentuk. *Aku panggil ….* Dan Isaura mengunci pintu itu dengan hati yang nyeri untuk ayah dan anak itu, dan berpikir, *dia masih marah.*

Ia masuk ke dalam kapel, dan duduk di bangku yang ketiga.

“Paman tidak mengatakannya,” katanya. “Paman bilang, *itu sudah yang paling pendek*.”

“Kamu tidak mungkin mengerti.”

“Aku bisa bertanya apa artinya.”

Cassian tidak membantahnya. Ia pergi ke belakang altar, dan berlutut dengan susah payah. Terdengar bunyi batu digeser. Ketika kembali, ia membawa sesuatu di telapaknya yang terbuka, melintang di atas bekas luka lama di telapak itu, dan menyodorkannya seperti orang menyodorkan tangan untuk dipotong.

Selembar surat, tebal, dilipat empat. Segelnya pecah. Di luarnya ada satu kata, dengan tulisan yang dulu mengajari Isaura membaca.

*Isaura.*

* * *

*Anakku,*

*Kalau kamu membaca ini, aku sudah mati, dan kamu sudah memakai benda itu di kepalamu, dan kamu pasti marah. Kamu akan menemukan bahwa lenganku penuh bekas luka. Aku pernah berkata kepadamu bahwa itu rumput. Aku minta maaf. Aku tidak pandai berbohong, dan kamu melihatnya, dan kamu terlalu sopan.*

Isaura membacanya di bawah lilin altar. Huruf-hurufnya kecil dan berjarak, tulisan orang yang selalu takut kertasnya habis. Ia tahu bagaimana bunyi pena itu. Umur enam ia duduk di atas lutut ayahnya, pena itu berjalan di bawah jari ayahnya, dan ia mengira begitulah suara membaca.

*Di Draughmar ada sebuah peti. Di dalamnya ada benda yang tidak boleh keluar. Segelnya dijaga oleh ibumu, dan sekali setahun, pada musim gugur, ia harus diberi darah dari orang yang memegang mahkota. Aku tidak memilih harganya. Aku mengetahuinya pada tahun yang pertama, ketika tanah di Hollin menjadi abu-abu, dan aku naik ke sana, dan tanpa sengaja melukai tanganku pada batu. Satu tetes. Musim semi berikutnya semuanya hijau. Jadi aku kembali. Aku membuat goresan supaya tidak lupa hitungannya.*

*Pada tahun kelima satu tetes tidak cukup lagi. Aku tidak mengerti kenapa. Aku memberikan yang diminta, dan ia meminta lebih. Tahun kesepuluh aku harus duduk sesudahnya. Tabib mengira darahku yang lemah. Kurasa aku akan memberikannya sampai habis, tahun ini atau tahun depan. Jangan bersedih. Aku raja, dan ini barangkali satu-satunya pekerjaan yang kukerjakan tanpa meminta pendapat Dewan.*

*Sekarang dengarkan baik-baik. Segel itu mengenal mahkota, bukan mengenal aku. Kalau kamu yang memakainya, menurut dugaanku ia akan mulai lagi dari awal, seperti denganku dulu. Setetes, setahun sekali. Cassian akan menunjukkan jalannya. Jangan lewatkan satu tahun pun.*

Setetes.

Isaura membaca kalimat itu lagi. Ia menaruh surat itu di pangkuannya, dan mengangkatnya kembali, sebab masih ada satu halaman.

*Ada beberapa hal yang tidak kumengerti, dan aku menuliskannya karena mungkin kamu lebih pandai. Cara membakar nama itu kupelajari malam itu juga, dari catatan yang kami temukan di antara lilin-lilin. Aku tidak ingat catatan siapa. Tulisannya bagus. Petinya dari biara; mereka selalu punya satu, untuk orang seperti kita. Beberapa lembar catatan itu kuselipkan di sini. Huruf-hurufnya huruf rawa, dan aku tidak bisa membacanya, dan Cassian juga tidak. Barangkali ada gunanya.*

*Benda itu kami mandikan sebelum kami tutup. Kakakmu dibunuhnya. Aku seharusnya membencinya, dan aku memang membencinya. Tetapi setiap kali aku berdiri di samping peti itu, wajahku basah, dan aku tidak tahu kenapa. Aku sudah memeriksanya. Aku ingat setiap hal buruk yang dilakukannya, dengan jelas, dengan tanggal. Di sela-selanya ada tempat yang kosong. Tempat itu banyak sekali, dan rapi, dan aku tidak tahu apa yang dulu ada di sana. Kurasa itulah ongkosnya.*

*Setiap kali aku naik ke sana aku berdiri agak lama. Aku tidak tahu harus mengatakan apa, jadi aku tidak mengatakan apa-apa. Kadang-kadang aku mengira ibumu memanggilku. Itu pasti angin.*

*Kamu anak yang baik. Kamu menghitung terlalu banyak. Makanlah.*

*Ayahmu.*

“Itu bukan angin,” kata Isaura.

Pamannya menengadah.

“Ibu memanggilnya. Lima belas tahun. Dia tidak bisa mendengar.” Ia harus berhenti, dan menunggu sampai huruf-huruf itu diam. “Dia menulisnya di sini. Kalau aku membacanya empat tahun yang lalu, aku bisa pergi ke sana pada musim gugur itu juga. Ibu masih kuat waktu itu. Aku bisa bilang kepadanya. Mungkin aku tidak akan bisa mendengarnya juga. Tapi aku akan berdiri di sana, dan bicara.”

Cassian menutup mulutnya dengan tangan yang berparut. Ia mengangguk, dan mengangguk lagi.

Lilin itu berdiri lurus. Isaura melipat surat itu menurut lipatannya. Di dalam lipatan yang terakhir ada tiga lembar kertas lain, lebih kecil, penuh dengan tulisan yang rapat dalam aksara yang bengkok-bengkok seperti akar. Aksaranya asing, tetapi ia mengenal tangan yang menulisnya, tegak dan tidak sabar. Pada sudut lembar yang kedua orang itu menggambar seekor angsa yang tertusuk panah.

Ia menyelipkannya ke dalam Buku Nama. Odile bisa membacanya.

“Kapan Paman membuka ini?” tanyanya.

* * *

“Pagi itu juga,” kata Cassian. “Badannya belum dingin.”

Pamannya tidak duduk. Ia berdiri di depan bangku itu dengan tangan di sisi tubuhnya, seperti para bruder yang muda kalau dipanggil untuk mengaku.

Ia membuka telapak tangannya. Isaura sudah melihatnya sepanjang hidup, bekas yang lurus dan mengilap itu, dari pangkal jari sampai ke pergelangan. *Paman ceroboh.*

“Ini tulangnya,” kata pamannya. “Kami bertiga memegangnya waktu dimasukkan ke api. Halvard, ibumu, aku. Orang yang memegangnya akan tetap ingat. Kami mengira harus ada yang ingat, supaya ada yang menjaga pintunya. Lalu Maelis masuk ke dalam peti, dan Halvard kehilangan separuhnya, dan tinggal aku. Dua puluh tahun aku orang terakhir di Nythoria yang tahu bahwa di antara Lucan dan kamu ada seorang anak perempuan yang takut kuda. Setiap musim gugur aku membeli kue. Gula dua kali lipat. Aku memakannya sendiri di dapur biara, dan kalau ada yang bertanya, kubilang aku sedang sedih.”

Ia menutup tangan itu kembali. “Aku mau menceritakannya kepadamu. Kamu harus percaya itu. Aku mau sekali. Setiap kali kamu tertawa, kamu mirip dia.”

Isaura tidak menjawab, karena ia percaya.

“Aku mengira aku melindungimu. Itu yang pertama kukatakan kepada diriku sendiri. Kamu dua puluh satu tahun. Kamu belum tidur tiga hari. Aku akan memberikannya sesudah penobatan. Lalu sesudah musim dingin. Lalu tanah di Hollin menjadi abu-abu.” Ia membasahi bibirnya. “Aku tahu persis apa artinya. Aku punya suratnya. Aku tinggal mengetuk pintumu, dan berkata, *Isa, ikut aku naik gunung, bawa jarum.* Dan kamu akan bertanya, *untuk apa*. Dan aku harus menjawab, *untuk kakakmu*.”

“Jadi Paman naik sendiri.”

“Aku pikir darahku cukup dekat. Aku adiknya. Aku memotong tanganku, dan menaruhnya di batu, dan batu itu menolaknya. Darahnya menggelinding. Seperti air di atas lilin.” Ia membuka telapak tangannya. Ia melihat bekas luka yang besar itu, dan yang kecil di sebelahnya, yang belum pernah ditanyakan Isaura. “Aku memukul dinding itu dengan pisau. Lalu aku turun. Di halaman para bruder sedang menunggu, dan bertanya apa ada petunjuk. Kubilang, *Kita berdoa.*”

“Itu tahun yang pertama,” kata Isaura.

“Ya.”

“Kalau waktu itu Paman mengetuk pintuku.”

“Ya.”

“Setetes.”

“Isa—”

“*Setetes*,” kata Isaura. Ia mengangkat jari telunjuknya. Garis bekas pisau roti itu belum rapat benar. Setiap kali menjahit pun ia menumpahkan lebih banyak daripada setetes.

Ia berdiri. Suaranya tidak naik, dan ia berharap suaranya naik. “Tamsin Oake umurnya dua puluh. Dia mengumpulkan pita. Aku memegang kakinya. Di Jalan Garam mereka memasak ikat pinggang, dan aku berdiri di sana dan mencicipinya, supaya mereka tidak malu. Tiga musim dingin, Paman. Aku menulis nama mereka sampai jariku bengkok, dan kamu membawakan *lampu*. Kamu berdiri di sebelahku dan memegang tempat tintanya.”

“Aku menghitungnya,” kata Cassian. “Setiap malam.”

“Aku tidak menanyakan apa kamu menghitungnya!”

Gemanya naik ke kubah dan tidak menemukan jalan keluar.

Cassian menerimanya dengan kepala tegak. Itu yang membuatnya sulit. Ia tidak memohon. Rupanya ia sudah berdiri di hadapan pengadilan ini setiap malam selama empat tahun, dan mengenal ruangannya.

“Sesudah itu aku tidak pernah berani naik lagi untuk melihat,” katanya. “Tidak perlu. Tiga panen gagal, dan aku bisa menghitung dari situ sudah selebar apa retaknya. Setetes tidak akan menolong lagi. Aku membuka hukum itu, dan di situ tertulis *mahkota dan tunasnya*, dan aku berpikir, seluruh darahnya, kalau begitu. Dua orang, dan pintu itu tertutup, dan semua yang lain hidup. Aku sudah menunggu begitu lama sampai yang tersisa cuma itu. Aku membuat baskomnya. Satu yang besar, dan ….”

Ia tidak bisa mengucapkannya. “Aku menaruh kalian di sana karena aku tidak sanggup menceritakan bahwa kamu pernah punya kakak. Itu saja. Kalau semua alasannya diangkat, yang di bawahnya cuma itu.”

Isaura teringat sebuah bangku batu di Skerrin, dan tangan Una Brannoch di lengannya. *Tanahnya berhenti haus*, kata Ysolde pada musim semi itu, dengan heran, sambil melihat jelai yang menyembul. Tentu saja berhenti. Tidak ada lagi segel yang harus diberi makan. Tanah itu tidak pernah marah kepada mereka. Tanah itu hanya dipinjam, setiap tahun, untuk membayar sebuah pintu, dan orang yang memegang tagihannya menyimpan tagihan itu di balik batu.

Isaura mengenal kejahatan itu. Hal itulah yang mengerikan. Ia mengenalnya seperti orang mengenal tulisan tangannya sendiri. *Besok kutanya. Sesudah panen. Satu hal dulu.* Pamannya hanya memulainya lebih awal.

* * *

“Aku tidak memaafkan Paman,” kata Isaura.

“Tidak.”

“Aku juga tidak akan menghukum Paman. Aku tidak tahu hukuman apa yang cukup, dan aku tidak punya waktu untuk mencarinya.” Ia mengambil jubah kelabu itu dari paku di dinding, yang dengan jahitan merah di bahunya, dan melemparkannya kepadanya. “Paman ikut denganku. Wren berhak mendapatkan kata itu kembali. Paman harus ada di sana waktu dia mencarinya.”

Cassian memegang jubah itu. Ia mengusap jahitannya dengan ibu jari, satu kali. Ada sesuatu di wajahnya yang tidak dimengerti Isaura, dan tidak ditanyakannya; baru kemudian Isaura teringat akan hal itu. Lalu laki-laki itu mengenakannya, dan mengancingkannya sampai ke leher.

Di luar, orang mulai membunyikan lonceng.

Itu bukan lonceng kebakaran. Kapten Croy menemuinya di tangga kapel, dan mengatakannya dengan wajah orang yang malam itu sudah kehabisan cara untuk terkejut. Gerbang selatan. Panji kapal perak. Delapan ratus orang, mungkin lebih, dan mereka membawa tangga.

“Panah?” tanya Croy.

“Tidak,” kata Isaura. “Buka pintu kecilnya.”

“Untuk siapa, Yang Mulia?”

“Untukku.”

Pasukan Orsolan sudah berbaris di padang di depan tembok, dalam cahaya obor, dengan garam di mantel mereka. Mereka berjalan sepuluh hari dari pesisir, dan kelihatan begitu. Orang-orang itu melihat pintu kecil di dalam gerbang itu terbuka. Seorang perempuan keluar, sendirian, tanpa kerudung, dengan buku di bawah lengan, lalu berjalan menyeberangi rumput yang beku. Beberapa busur terangkat. Tidak ada yang tahu harus berbuat apa dengan sasaran seperti itu.

Adela Orsolan turun dari kudanya.

Ia memakai baju zirah, untuk pertama kali di depan Isaura. Baju itu tua, dan sudah sering diperbaiki di bagian bahu. “Kau kuberi waktu sampai panen, dan panen sudah selesai,” katanya, sebelum Isaura sampai. “Aku mengumpulkan semua orang yang bisa memegang dayung. Kau buka gerbang itu, atau aku yang membukanya. Aku ambil anakku, dan kaukirim benda bermata merah itu ke luar tembok, dan sesudahnya kita lihat apa masih ada yang perlu dibicarakan.”

“Wren tidak ada di dalam,” kata Isaura.

Obor-obor itu mendesis.

Ia mengatakan semuanya, berdiri di situ, dengan suara yang cukup keras untuk barisan yang pertama. Ia tidak memakai kata *ditipu*.

“Kamu menyerahkannya kepadaku, dan aku bilang dia akan selalu ada di dekatku,” katanya. “Gelang itu yang membuatnya tidak bisa bernapas di gerbang. Aku melihat gelang itu setiap hari sejak musim semi. Aku menyembunyikannya di Rumah Tinta, dan aku pergi delapan hari, dan sore ini dia digandeng keluar lewat gerbang utara. Dia tersenyum. Dia mengira mereka jalan-jalan. Aku menyuruh penjagaku menurunkan tombak, karena kalau perempuan itu dilukai, sebagian lukanya jatuh ke Wren. Aku gagal menjaganya, Adela. Kamu memercayakannya kepadaku dua kali, dan dua kali aku gagal.”

Wajah Adela tidak bergerak sama sekali.

“Utara,” katanya.

“Draughmar. Tujuh malam lagi. Dia membutuhkan aku, bukan Wren. Wren cuma supaya aku datang.” Isaura menggenggam bukunya. “Dan aku akan datang. Tapi dia punya ratusan orang, dan aku punya selusin. Aku tidak meminta pasukanmu untuk kotaku. Kamu boleh membakar kota itu sesudahnya, kalau kamu mau. Aku minta kamu membawanya ke utara.”

Tamparan itu datang tanpa ancang-ancang.

Tangan itu memakai sarung kulit dengan paku-paku kecil, dan kepala Isaura terputar oleh pukulannya. Di dalam mulutnya ada rasa besi. Ia mendengar barisan itu menarik napas. Di suatu tempat di jalan utara, pikirnya dengan aneh, di atas kuda yang bagus, seseorang mengangkat tangan ke pipinya. Lalu ia teringat siapa lagi yang mungkin mengangkat tangan ke pipi, dan ia menutup matanya.

“Itu untuk yang pertama,” kata Adela. Napasnya tersengal. Matanya kering, dan terbuka lebar sekali. “Yang kedua kusimpan.”

Ia menarik sarung tangannya sampai lepas, melihat telapaknya yang merah, dan mengusapkannya ke baju zirah itu. Merahnya tidak hilang. “Kau bisa saja mengirim kurir,” katanya. “Kau bisa berdiri di atas tembok, dan bilang anakku tidur. Aku akan menggempur gerbang itu sampai pagi, dan dia akan sampai di gunung, dan kau punya kotamu.”

“Ya,” kata Isaura.

“Kau terpikir?”

“Di tangga. Tiga anak tangga lamanya.”

Adela menatapnya. Isaura tidak tahu apa yang ditimbang perempuan itu. Tetapi sesuatu di rahang itu, yang sudah terkatup sejak pagi di gerbang barat, bergeser setengah jari.

Mata itu kemudian melewati bahu Isaura. Cassian sudah keluar dari pintu kecil itu, dan berdiri di belakang, dengan tangan kosong, di pinggir cahaya. Ia dan Adela saling memandang di atas rumput yang putih. Tidak ada yang membuka mulut. Adela yang lebih dulu memalingkan muka.

Kemudian ia berbalik kepada orang-orangnya, dan suaranya suara yang bisa sampai ke kapal lain di tengah badai.

“Balik arah!” teriak Adela Orsolan. “Tinggalkan tangganya! Kita ke gunung!”

* * *

Tengah malam sudah lewat ketika Isaura naik kembali ke istana. Pipinya bengkak. Piers Amory tidur di kursinya, dan Isaura menggoyang bahunya.

“Bangunkan mereka,” katanya. “Semuanya. Balai Tengkorak, sebelum fajar.”

“Dewan Lumbung?” Juru tulis itu meraba-raba mencari kacamata. “Untuk urusan apa, Yang Mulia? Saya harus menulis urusannya.”

Isaura memikirkannya.

“Pembacaan,” katanya.

Di kamarnya mahkota itu ada di dalam kotaknya, mahkota Lucan, yang dua kali dikecilkan orang dan masih juga melorot. Ia membuka kotak itu, dan melihatnya, dan menutupnya. Di sebelahnya, di dalam lemari, sebuah roti yang bulat, indah, dan sekeras batu masih tersimpan di balik mantel musim dingin.

Pada malam penobatan ia menahan mahkota itu dengan dua jari sepanjang jamuan, sementara orang berbisik tentangnya di sepanjang meja, dan Oswin menyumpalkan secarik kain ke bagian dalamnya sambil berkata bahwa kepala orang akan tumbuh kalau diberi cukup banyak pekerjaan. Kain itu masih ada di sana. Isaura menariknya keluar.

Warnanya sudah cokelat, dan bentuknya sudah mengikuti dahinya. Oswin pasti tidak pernah tahu bahwa Isaura masih memakainya. Atau Oswin tahu, dan mencatatnya di suatu tempat di bawah *kain, satu*. Isaura melipat kain itu, dan memasukkannya ke dalam saku. Mahkota itu ia tinggalkan.

Ia mengambil Buku Nama, dan pergi ke bawah.`
},
{
  id: "b38", label: "Bab 38", title: "Pembacaan",
  scene: "assets/images/scenes/s38.webp", mood: "court", ambient: ["wind"], music: "grief",
  text: `*Ivo Lorne, sembilan belas tahun. Menyembunyikan papan caturnya dari neneknya, karena neneknya tidak suka kalah.*

“Yang Mulia Isaura I, Ratu Nythoria, Pemilik Segala yang Bernapas,” seru Piers Amory, dengan sisir yang masih terselip di rambutnya.

Gelar selengkap itu terakhir kali diserukan di sini pada malam penobatannya. Waktu itu tujuh ratus orang berlutut serentak, dan bunyinya seperti peti yang ditutup.

Sekarang tidak ada yang berlutut. Hari masih gelap. Mereka kedinginan, dan sebagian memakai mantel di atas baju tidur. Dua belas kursi Dewan disusun setengah lingkaran di Balai Tengkorak, dan di belakangnya berdiri siapa saja yang mendengar lonceng dan datang; bangsawan yang menginap untuk musim dingin, para juru masak, penjaga yang berganti giliran, dua pengawal Orsolan dengan garam di sepatu. Adela sendiri bersandar di tiang yang paling belakang.

Di ujung balai, tiang batu itu kosong. Orang melihat ke sana, memalingkan mata, lalu melihat ke sana lagi.

Isaura berjalan ke tengah. Pipinya sudah biru. Ia tidak memakai apa-apa di kepalanya.

“Aku akan membaca,” katanya. “Tolong jangan pergi sebelum selesai.”

Ia membuka Buku Nama di halaman sesudah halaman yang kosong. Ia menemukan baris yang pertama dengan jarinya.

“Bruder Osk Hallam,” katanya. “Menamai labu-labunya. Bruder Hale Dunn, dua puluh tahun. Kaus kakinya berlubang.”

* * *

Mula-mula mereka mendengarkan dengan sopan, sebagaimana orang mendengarkan doa sebelum makan.

Nama-nama dari Tahun-Tahun Sekam tidak ia bacakan. Hampir semua orang di ruangan ini pernah kehilangan seseorang pada tahun-tahun itu dan sudah selesai berkabung. Mereka mengira tidak ada lagi yang perlu mereka dengar.

Pada nama yang kedua puluh sepatu mulai bergeser. Pada nama yang keempat puluh seorang laki-laki dari wangsa Vance berbisik kepada orang di sebelahnya, dan orang itu mendengus. *Takut ayam. Tukang perahu, dan tidak bisa berenang. Bisa meniru semua burung.* Memang agak lucu, kalau orang tidak mengenal mereka. Hesper Lorne duduk dengan kedua tangan di atas tongkat dan bibir terkatup, dan ketika Isaura membacakan seorang peternak lebah yang menikah tiga kali dengan perempuan yang sama, sudut bibir itu bergerak.

“Yang Mulia,” kata Hesper. “Kita semua berduka untuk peternak lebah itu. Ada delapan ratus orang bersenjata di luar tembok, dan saya belum minum teh. Apa Yang Mulia bermaksud membacakan seluruh buku itu?”

Beberapa orang tertawa. Mereka tertawa karena lega, karena takut, dan karena hari masih gelap.

“Ya,” kata Isaura.

Ia meneruskannya. Ia tidak membaca dengan cepat. Ia tidak menekan apa-apa, dan tidak berhenti di mana pun lebih lama daripada di tempat lain, sebab ia pernah mendengar seorang gadis berumur tujuh belas tahun melakukan ini di atas karung tepung, dan ia tahu sekarang bagaimana caranya. Suaranya mulai serak. Seseorang menaruh secangkir air di lantai di dekat kakinya, dan ketika ia menunduk untuk mengambilnya, ia melihat bahwa itu juru masak yang dipecat Ysolde karena garam. Cahaya di jendela berubah dari hitam ke biru.

“Tibb Garrow, penjaga jembatan. Tidak pernah memungut bea dari orang yang membawa kucing. Ines Rowe, janda dari Marl. Dua kali datang ke gerbangku. Ivo Lorne, sembilan belas tahun. Menyembunyikan—”

Tongkat itu jatuh.

Bunyinya di atas batu keras sekali. Tongkat itu berguling sampai ke kaki kursi yang sebelah, dan tidak ada yang memungutnya. Hesper Lorne masih duduk tegak. Kedua tangannya masih terlipat, di atas sesuatu yang sudah tidak ada.

“Ulangi,” katanya.

“Ivo Lorne,” kata Isaura. “Sembilan belas tahun. Ia rebah di tangga rumah neneknya pada sore hari, di musim panas. Hari itu juga, tiga puluh ribu bulir di ladang Lorne menjadi matang sebelum waktunya. Aku menemukannya di catatan Kanselir Dray. Ia menyembunyikan papan caturnya di bawah tempat tidur, supaya neneknya tidak tahu bahwa ia sudah lebih pandai.”

“Tabib bilang jantungnya,” kata Hesper.

“Ya.”

“Dari mana kamu tahu soal papan catur itu?” Suara itu bukan suara Dewan Lumbung. Belum pernah ada yang mendengarnya. “Saya yang menemukannya. Waktu saya membereskan kamarnya. Saya tidak menceritakannya kepada siapa pun.”

“Adik perempuannya menulis kepadaku. Aku membalas suratnya. Aku berkata bahwa aku ikut berduka.” Isaura menahan barisnya dengan jari. “Aku memang berduka. Aku tidak bertanya apa-apa.”

Tidak ada lagi yang tertawa sesudah itu. Orang mulai mendengarkan dengan cara yang lain, dengan leher yang kaku, seperti orang di tepi jalan yang menunggu apakah gerobak yang lewat itu akan berhenti di depan rumahnya.

Dua kali seseorang mengeluarkan bunyi kecil di belakang. Satu kali seorang pelayan duduk begitu saja di lantai dan menutup wajah dengan celemeknya, dan yang di sebelahnya duduk juga supaya temannya tidak sendirian.

Isaura membaca Dunmarrow, yang enam puluh empat, dan ia tidak memerlukan buku untuk itu. Ia membaca Ilsabet Penn dan Tuan Renfrey Thale, dan Linnet Thale, delapan tahun sebelas bulan. Di dekat pintu samping seorang anak laki-laki yang membawa tempat tinta berdiri diam sekali. Ia membaca Oswin. Ia membaca Garret Lowe.

Matahari sudah ada di jendela ketika ia sampai ke baris yang terakhir. Di bawahnya ada yang kosong, selebar sebuah nama, dan ia menunggu di sana selama yang diperlukan untuk mengucapkan sebuah nama.

* * *

“Mereka semua dibunuh,” katanya. “Oleh kakakku.”

Ia menceritakannya dengan ringkas. Ia sudah berlatih meringkasnya, di atas kuda. Halvard dan Maelis mempunyai tiga orang anak. Yang kedua bernama Ysolde.

Kata itu keluar dari mulutnya, melayang di atas dua belas kursi, dan tidak hinggap; mata mereka menjadi kosong, sedikit saja, lalu nama itu lewat. Maka Maren Holt maju dengan sebuah papan besar. Pada papan itu, dengan huruf setinggi telapak tangan, ada nama itu, supaya mereka yang lupa bisa melihat lagi. *Kertas masih ingat*, katanya dengan suaranya yang kering. *Silakan membacanya setiap kali diperlukan.*

“Lucan tidak mati karena wabah,” kata Isaura. “Ysolde membunuhnya, dua puluh tahun lalu, di sebuah gua. Ia hampir membunuhku. Ayahku menghapusnya dari buku dan memberi tahu kalian tentang demam. Karena itulah aku yang memakai mahkota. Musim semi yang lalu darahku yang membuka petinya. Aku membawanya pulang. Kalian menyebutnya *Nona*, dan makan roti yang ditumbuhkannya, dan aku juga.”

Seseorang mulai bicara. Isaura mengangkat tangannya, dan orang itu diam. Ada empat hal di dalam daftarnya, dan ini baru yang pertama.

“Anselm Vey, imam. Ia tidak meracuni Lumbung Agung. Racun itu dari kakakku, dan kunci itu dikirim oleh Bartram Voss, yang sejak tadi malam ada di dalam selnya sendiri. Anselm meminta bertemu denganku sebelas kali. Aku menandatangani hukumannya sambil berdiri, karena kalian berteriak di luar jendela, dan karena aku mau ada yang bersalah.”

Ia mengeluarkan surat yang bersegel itu, dan menaruhnya di atas meja tulis Piers Amory. “Itu untuk dibacakan di halaman Lumbung. Di tempat yang sama. Aku membunuh orang yang tidak bersalah. Aku mau itu dicatat dengan kata itu.”

Pena Amory tidak bergerak. “Yang mana, Yang Mulia?”

“*Membunuh*.”

Pena itu bergerak.

“Oswin Dray tidak mati karena jantungnya. Aku yang menulis kalimat itu, dan membacakannya kepada kalian, dan membiarkan kalian mengatakan bahwa ia pasti menyukainya. Kakakku bernyanyi kepadanya di mejanya, sebab aku berkata bahwa ia melelahkan. Aku berbohong karena aku takut pada orang banyak. Sesudah itu aku takut pada hal yang lain.”

Ia menarik napas. Yang keempat. Ia mencari Joss di antara kepala-kepala itu dan menemukannya di dekat tiang, seorang laki-laki yang tidak diperhatikan siapa pun. Joss mengangguk kecil. “Dan ladang itu. Hollin. Ladang kalian juga. Panen kita bukan mukjizat.”

Ia mengatakan apa yang ada di bawahnya. Ia memakai kata yang sebenarnya. Maren membuka selembar kertas, dan menaruh isinya di atas meja kecil di depan Hesper Lorne, satu butir, putih di atas beludru yang hijau.

Seorang bangsawan muda bangkit dan muntah ke dalam topinya sendiri. Di belakang, seorang juru masak mulai menangis dengan suara yang panjang dan rata. Orang-orang meraba mulut mereka, perut mereka, anak mereka. Dan pada beberapa wajah, Isaura melihat, tidak terjadi apa-apa sama sekali. Orang-orang itu menatapnya dengan bibir terkatup, dan di mata mereka ada sesuatu yang sudah lama duduk di sana dan hanya tidak pernah ditanya.

* * *

Hesper yang lebih dulu sampai ke ujungnya. Tentu saja. Wajahnya abu-abu dan tangannya belum menemukan tongkat, tetapi pikirannya sudah lima puluh delapan tahun berjalan ke arah hukum, dan tidak tahu jalan yang lain.

“Kakak,” katanya perlahan. “Yang kedua, kamu bilang. Namanya dihapus dari silsilah.” Matanya naik. “Kalau nama itu dikembalikan, dia yang tertua yang masih hidup. Dia bukan perebut takhta. Dia *pemegangnya*. Kamu ….”

“Aku tidak pernah berhak,” kata Isaura. “Ya.”

Dengung itu mulai di belakang, dan merambat ke depan.

“Kamu baru menyadarinya semalam?”

Ada sebuah jawaban yang mudah. Hesper hampir menyodorkannya; mungkin perempuan tua itu berharap Isaura akan mengambilnya. “Tidak,” kata Isaura. “Aku tahu sejak akhir musim panas. Kami membicarakannya di sebuah kamar yang kosong. Aku berkata bahwa aku akan memberi tahu kalian sesudah panen. Lalu ada hal lain. Selalu ada hal lain.” Ia menutup bukunya. “Aku tidak menarik satu kata pun. Kalau karena itu aku bukan ratu kalian, aku bukan ratu kalian.”

“*Nyonya A.*,” seru laki-laki dari wangsa Vance, dengan suara yang melengking. “Kalau kita sedang membacakan segala macam, bagaimana dengan perak itu? Bagaimana dengan orang yang membayar pemberontakan?”

“Itu aku,” kata Adela Orsolan.

Ia tidak bergerak dari tiangnya. Orang-orang di sekelilingnya menyingkir.

“Renfrey Thale yang membayar panahku,” katanya. “Empat ratus perak, dan empat ratus lagi. Waktu dia lenyap, orang bilang dia lari dengan kapal. Aku tahu semua kapal di pesisir itu. Tidak ada yang berangkat malam itu. Aku tahu sejak musim panas ada yang busuk, dan aku tidak berkata apa-apa, sebab kalau aku bertanya, orang akan bertanya kepadaku dari mana aku kenal dia.”

Rahangnya mengeras. “Di sini ada seorang anak yang tidak bicara berbulan-bulan. Aku duduk semeja dengannya. Aku tidak bertanya apa pun kepadanya. Catat itu juga.”

Di pintu samping sebuah tempat tinta ditaruh di lantai, dengan sangat hati-hati.

“Dan kamu akan berdiri di sebelahnya?” tanya laki-laki Vance itu. “Sesudah apa yang baru dia katakan tentang ladangmu, dan anakmu?”

Adela berjalan menyusuri seluruh panjang balai itu. Sepatu botnya meninggalkan garam di batu. Ia berhenti di sebelah Isaura, sebahu, menghadap ke arah yang sama, dan melipat tangannya.

“Ini bukan karena aku memaafkanmu,” katanya dari sudut mulut.

“Aku tahu.”

“Bagus. Berdiri yang tegak. Mereka seperti camar. Kalau kau goyang, mereka turun.”

Sesudah itu semua orang bicara.

Ada yang mau menurunkannya saat itu juga, sebelum sarapan. Ada yang mau menggantungnya. Seorang laki-laki tua dengan medali perang perbatasan menangis dan berkata bahwa ia pernah mencium roda gerobaknya.

Dan ada yang lain, lebih tenang, yang berkumpul di sekeliling meja dan berbicara dengan suara rendah. Isaura menangkapnya sepotong-sepotong. Maren juga menangkapnya; mata juru arsip itu terpejam. *Tidak perlu diumumkan. Orang tidak perlu tahu semuanya. Dua lumbung penuh. Kalau dimasak lama. Siapa yang mau memberi tahu mereka bahwa roti itu, sekarang, sebelum salju. Musim semi nanti kita lihat.*

“Penjaga istana,” seru seseorang. “Croy! Kamu mengabdi kepada siapa?”

Rendal Croy berdiri di dekat pintu dengan pedang di sarungnya. Ia memandang Isaura cukup lama. Lalu ia melepas ikat lengannya, yang bergambar bulir, memandanginya seperti orang memandang surat tagihan, dan menaruhnya di atas sebuah kursi yang kosong. Ia tidak berkata apa-apa. Separuh orangnya mengikutinya keluar. Yang lain tetap di tempat, dan tidak saling memandang.

“Ada pemungutan suara,” kata Hesper. Suaranya memotong. Seseorang sudah mengembalikan tongkatnya, dan ia memakainya sekarang, sekali, di atas batu, dan ruangan itu diam sampai ke belakang. “Tapi bukan pagi ini. Saya tidak memungut suara dalam keadaan begini. Orang ini akan pergi ke utara?”

“Kalau aku tidak pergi, sepupuku mati,” kata Isaura. “Dan kakakku akan mencoba lagi tahun depan.”

“Kalau kamu pergi, kamu yang mati.”

“Mungkin.”

“Kalau begitu persoalannya akan selesai sendiri atau tidak,” kata Hesper Lorne. Mungkin itu kejam. Mungkin itu satu-satunya kebaikan yang bisa disediakan meja itu pada jam ini. Perempuan tua itu tidak memandang Isaura; ia memandang sebutir benda putih di atas beludru. “Kursi itu kosong sampai dia pulang. Kota ada di tangan Dewan. Lumbung dikunci, dua-duanya, dan kuncinya pada saya. Yang tidak setuju boleh mengeja namanya.”

Seorang laki-laki pincang datang menembus kerumunan dan berhenti di depan Isaura. Ia menyodorkan sebuah kotak kecil. “Ada yang menitipkan ini padaku,” kata Joss, dan suaranya tidak sepenuhnya mantap. “Katanya cuma aku yang bisa menyimpannya.”

Bulir dan mahkota, dari besi. Isaura mengeluarkannya. Ia memikirkan sebuah tiang batu, dan ratusan lutut, dan tangannya yang gemetar. Kemudian ia menaruh cap itu di atas meja Dewan, di sebelah gigi itu, dan melepaskannya. Tangannya yang kosong terasa begitu ringan sampai naik sendiri sedikit.

“Yang Mulia,” kata Piers Amory dari meja tulisnya. Ia terdengar seperti orang yang minta maaf kepada kertasnya. “Untuk catatan. Saya harus menulis siapa yang meletakkan cap ini. Dengan gelar yang mana?”

Tidak ada yang membantunya. Hesper Lorne pun tidak.

“Isaura Velmere,” kata Isaura. “Itu saja. Itu yang masih benar.”

Ia mencari rasa malu. Yang ditemukannya terlalu mirip dengan kelegaan, dan ia tidak punya waktu untuk memeriksanya.

* * *

Yang tersisa sesudahnya bisa duduk mengelilingi satu meja dapur.

Memang itu dapur, sebab semua ruangan lain sudah dikunci oleh Dewan. Cassian. Adela, yang duduk sejauh mungkin dari Cassian. Maren, dengan papannya. Joss. Sella Marrin, yang datang tanpa diundang dan makan roti dengan memeriksanya dulu. Roti itu dari jelai Skarne; Nell yang mencarikannya. Di dekat tungku duduk Emeric Thale, yang seharusnya ada di atas bengkel gerobak, dan yang ketika disuruh pulang hanya memandang mereka satu per satu sampai mereka berhenti menyuruhnya.

Odile Marsh sudah menggelar tiga lembar kertas kecil di atas papan roti. Ia membacanya dengan hidung hampir menyentuh huruf-hurufnya.

“Ini tulisan rawa,” katanya. “Tapi bukan ilmu rawa. Dia menyalinnya dari tempat lain. Di sini. *Dari naskah Sicklemere, peti ketiga, di bawah sampul yang salah.*” Ia mendengus. “Biara kalian punya ini selama empat ratus tahun, dan tidak pernah tahu. Ini cara raja yang pertama mendapatkan kursinya. Dia membayar dengan satu orang. Saudaranya sendiri. Harus yang disayangi, dan harus mau. *Untuk satu, sebuah takhta seumur hidup.* Di sini mestinya ada nama. Dia menulis bahwa pada kertas yang asli nama itu disobek.”

“Orrin membaringkan dirinya sendiri,” kata Cassian.

“Itu yang kalian sulam di dinding,” kata Odile.

Isaura ingat sebuah bangku batu, matahari, dan Una Brannoch yang menahan lengannya. *Ada cerita. Soal tengkorak kalian.* Lain kali, jawab Isaura waktu itu.

“Dia tidak mau yang seumur hidup,” kata Odile, dengan jari di baris berikutnya. Di pinggirnya ada catatan dengan huruf yang lebih kecil, dan ia membacakannya dengan suara datar. Suara itu tidak bisa menyembunyikan siapa yang menulisnya. “*Seumur hidup itu tidak lama. Tanya Kakek. Kalau dua, tidak ada ujungnya.* Jadi dua. Yang pertama sudah masuk. Ritual itu terbuka sejak dua puluh tahun lalu, seperti pintu yang diganjal.”

“Kalau begitu, tutup,” kata Adela.

“Bisa ditutup. Dia menulisnya juga; dia murid yang teliti. *Pintu yang sudah dibuka tidak bisa ditinggalkan.*” Odile mengusap matanya. “Dua orang harus menutupnya. Dua saudara, darah yang sama, dan keduanya harus mau. Dan yang memanggilnya harus masuk kembali ke dalam peti itu. Disegel di dalam. Kalau tidak, pintunya terbuka lagi.”

Tidak ada yang bicara. Air di panci mulai berbunyi.

“Keduanya,” kata Joss akhirnya. “Jadi *dia* juga. Dia harus mau.”

“Ya.”

“Kita semua mati,” kata Joss.

Isaura melihat ke kertas itu. Aksaranya tidak bisa ia baca, tetapi ia bisa membaca angsa yang tertusuk panah itu. Jadi kalau mereka gagal, ia akan kehilangan semuanya. Dan kalau mereka berhasil, sebaik-baiknya, kalau setiap hal yang mustahil itu terjadi dan kakaknya mengulurkan tangan, maka pada akhirnya ia harus memasang tutupnya. Ia mencari jalan yang lain di sekeliling kalimat itu. Tidak ada.

“Ada satu baris lagi,” kata Odile. “Digarisbawahi. *Awas Sabit. Ia membuka apa yang ditutup.* Pisau itu. Yang dipakai imam kalian. Itu bukan untuk menyegel. Itu kunci.”

Tangan Isaura sudah ada di sisi tubuhnya, di atas mantel. Di bawah rusuknya ada sebuah bekas luka yang melengkung. Darah ayahnya jatuh ke atas batu itu lima belas kali, dan memberi makan segelnya. Darah Isaura jatuh satu kali, dari luka yang dibuat Sabit, dan segel itu pecah berkeliling seperti jahitan.

Di seberang meja Cassian menjadi sangat pucat.

“Baskom itu,” katanya. Bibirnya hampir tidak bergerak. “Aku mau membawanya ke sana. Sesudah selesai. Aku mau menuangkannya ke atas petinya, darah kalian berdua, supaya tertutup selamanya. Darah dari pisau itu.” Ia menatap ketiga lembar itu. “Itu akan membukanya. Kalian berdua mati, dan dia keluar, dan tidak ada siapa-siapa lagi. Empat tahun kertas ini ada padaku. Aku tahu aku tidak bisa membacanya. Aku tidak pernah bertanya kepada siapa pun siapa yang bisa.”

Tidak ada yang punya sesuatu untuk dikatakan tentang itu. Adela melihat ke meja. Sesudah beberapa saat ia mengambil teko, menuangkan teh, dan mendorong cangkir itu ke seberang, tidak sepenuhnya sampai kepada Cassian, tetapi ke arahnya.

“Kenapa kita tidak menunggu saja?” tanyanya kepada Odile, dengan kasar. “Cuma satu malam, kau bilang. Kepung guanya. Isaura duduk di dapur ini dan tidak pergi ke mana-mana. Malamnya lewat.”

“Gelang itu selesai pada malam itu juga,” kata Odile. “Sudah kuhitung simpulnya. Sesudah itu anakmu yang terikat kepadanya, sampai mati, dan tidak ada yang bisa melepasnya. Dan tahun depan dia akan mencoba lagi, dengan anakmu masih di tangannya.”

Adela menutup mata.

Mereka menyusun apa yang perlu dibawa. Itu tidak banyak. Ketika semuanya sudah berdiri, Odile Marsh berhenti di depan Cassian untuk membetulkan mantelnya sendiri, dan pandangannya jatuh ke bahu kiri laki-laki itu. Ia mendekat. Ia mengangkat satu jari ke jahitan yang merah itu, dan jarinya mulai menghitung.

Isaura sedang mengikat kantong. Ia mendengar perempuan itu menarik napas. Ia mendengar pamannya berkata, sangat pelan, “Nanti dingin,” dan sesudah itu sesuatu yang tidak tertangkap olehnya. Ketika ia mengangkat kepala, Odile sedang memandang Cassian dengan mata basah dan mulut terkatup. “Ada apa?” tanya Isaura.

“Tidak ada apa-apa,” kata Odile Marsh. “Jahitannya bagus.”

Mereka berangkat lewat gerbang utara. Hari itu putih dan tidak berangin. Di kepala barisan ada panji kapal perak, dan di belakangnya delapan ratus orang yang datang untuk merobohkan sebuah kota dan sekarang berjalan ke arah yang salah. Kabar tentang pembacaan itu sudah lebih dulu sampai ke jalan-jalan.

Di sepanjang tembok orang berdiri dan menonton ratu mereka pergi, kalau ia memang ratu mereka. Pada musim semi mereka menabur sekam di jalan ini, menangis, dan mendoakan supaya jalannya ringan. Sekarang tidak ada yang menangis. Seorang laki-laki meludah, melihat ke ludahnya, dan tampak tidak yakin.

“Fajar Kelabu,” kata seorang perempuan di dekat gerbang, tidak keras, kepada seorang anak yang bertanya siapa itu. Perempuan itu tidak berkata apa-apa lagi. Isaura tidak bisa mendengar dari suaranya apakah itu sebuah sapaan atau sebuah tuduhan. Ia membawa nama itu bersamanya, sebab mungkin memang keduanya.

Di persimpangan yang pertama Isaura menoleh untuk mengatakan sesuatu kepada Joss, dan di sebelahnya hanya ada seekor keledai.

Di salju ada jejak yang mendahului mereka semua, satu langkah dan satu seretan, ke arah nyanyian yang samar di sebelah utara. Ada sehelai jerami terikat di pelana yang kosong itu. Isaura bertanya kepada Adela kapan laki-laki itu pergi, dan Adela berkata, “Laki-laki yang mana?”`
},
{
  id: "b39", label: "Bab 39", title: "Luka yang Bukan Miliknya",
  scene: "assets/images/scenes/s39.webp", mood: "night", ambient: ["fire", "night"], music: "grief",
  text: `*Renfrey Thale, bangsawan. Menguncir rambut anaknya setiap pagi. Selalu miring, dan tidak ada yang boleh membetulkannya.*

Tidak ada yang curiga pada anak kecil.

Emeric mempelajarinya pada musim panas dan musim gugur itu. Kalau orang tidak bicara, orang lain mengira ia tidak mendengar, dan kalau ia juga pendek, mereka mengira ia tidak ada. Emeric mengisi tempat tinta di ruangan tempat orang membicarakan perang. Ia tidur di gerobak selimut selama lima hari, di tengah delapan ratus orang bersenjata, dan setiap pagi seseorang menemukannya dan berkata bahwa ia seharusnya tidak ikut, dan memberinya bubur.

Pada malam yang kelima mereka berkemah di bawah sebuah biara, dan di sebelah atas, di sepanjang lereng, ada api-api yang lain. Orang di sana bernyanyi. Kata para pelaut jaraknya satu jam jalan kaki. Kata mereka tidak ada yang boleh ke sana, karena Wren ada di sana, dan ratu sudah melarang.

Emeric menunggu sampai juru masak itu tidur. Pisau itu ada di dalam kemejanya, terbungkus kain lap, dan sudah menggores perutnya di dua tempat. Pisaunya untuk roti. Giginya besar-besar. Ia sudah memikirkannya dengan teliti, seperti dulu ia memikirkan rusa. Ayah mengajarinya bahwa orang harus tahu di mana jantungnya sebelum menarik tali, supaya binatang itu tidak kesakitan. Ia tidak yakin masih peduli pada bagian yang terakhir.

Di pinggir perkemahan mereka ada tumpukan jerami untuk kuda. Ia mengambil sehelai dan mengikatnya di pergelangan tangannya sendiri. Ia harus memakai giginya untuk mengencangkan simpul itu, dan rasanya seperti ladang.

* * *

“Aduh, kecilnya,” kata seorang perempuan. “Kamu dari mana, Nak? Sudah makan?”

Lengannya kemerahan sampai ke siku. Wajahnya wajah bibi yang baik.

Emeric berdiri diam sekali. Di belakang perempuan itu ada api unggun, orang-orang yang duduk mengelilinginya sambil berbagi selimut, dan sebuah panci yang besar. Tidak ada seorang pun yang menjaga. Mereka hanya bergeser untuk memberinya tempat. Kakek yang di ujung tersenyum kepadanya dengan tiga gigi. Semua orang di sini memakai jerami, dan semua orang memandang ke atas, ke arah gunung, seperti orang yang menunggu kapal.

Tangan yang kemerahan itu mengambil mangkuk, mengisinya, dan mengelap pinggirnya dengan celemek. Emeric tahu persis bagaimana tangan itu mengelap mangkuk. Ia tahu di rak mana mangkuk itu ditaruh, di dapur rumahnya.

“Sup jelai,” kata perempuan itu. “Anakku juga dulu suka yang encer.” Ia melihat wajah Emeric di dalam cahaya api, dan memiringkan kepalanya. Senyumnya tidak berubah, tetapi di balik senyum itu ada yang mencari-cari. “Aku pernah melihatmu.”

Emeric mengambil mangkuk itu, supaya ada yang dikerjakan tangannya. Ia tidak memakannya. Ia mengangguk.

“Ya, kan? Di mana, ya.” Kemudian wajah itu menjadi terang. “Kamu yang di tangga! Yang dipilih!” Ia sungguh-sungguh gembira. Ia menoleh kepada yang lain. “Ini anak yang dipilih itu. Lihat, dia datang sendiri.” Dan kepada Emeric, dengan mata basah, “Mawar Abu akan senang sekali. Beliau pernah menanyakanmu. Ayo. Kuantar.”

Mereka memegangi tangannya sepanjang jalan, karena salju di situ licin.

* * *

Kemah gadis itu dibuat dari kain layar. Di depannya ada dua orang laki-laki dengan parang, dan di dalamnya begitu banyak lampu sampai dindingnya kuning. Kemah yang di sebelahnya lebih kecil. Dari sana terdengar seseorang mendengkur.

Gadis itu duduk di atas peti pakaian. Ia tidak memakai sepatu. Kedua kakinya disodorkan ke dekat anglo, dan di pangkuannya ada setangkup roti yang baru digigit sekali. Kalau orang tidak melihat matanya, ia seperti anak yang belum disuruh tidur. Di atas sehelai kain di sebelahnya ada sebuah tengkorak, dan ia sudah menaruh sarung tangannya di dalam tengkorak itu, supaya tidak hilang.

“Anak yang dipilih, Yang Mulia,” bisik perempuan itu, dan berlutut, dan mendorong Emeric sedikit ke depan.

Gadis itu tidak berkata bahwa ia bukan Yang Mulia. Ia melihat lewat atas kepala perempuan yang berlutut itu dan mengangkat dua jari, dan perempuan itu mundur dengan wajah bahagia. Kemudian ia melihat kepada Emeric. Matanya merah. Sejak musim panas, setiap kali Emeric menutup mata, mata itu ada di sana, dan sekarang ia heran bahwa ukurannya biasa saja.

“Oh, kamu,” katanya. “Kerahmu miring lagi.”

Salah seorang yang membawa parang berkata, “Dia membawa sesuatu di bajunya, Yang Mulia.”

“Tentu saja. Kalau tidak, untuk apa dia datang?” Ia menggigit rotinya, mengunyah, dan menimbang. “Keluar.”

“Yang Mulia—”

“Kamu mau aku mengulanginya?”

Mereka keluar. Tutup kemah itu jatuh. Di dalam hangat, baunya cengkih, dan sekarang hanya ada mereka berdua. Ke mana pun Emeric bergeser semua nyala lampu itu rebah menjauhinya.

Emeric sudah menyiapkan sebuah kalimat. Ia menyusunnya selama lima hari di bawah selimut. Kalimat itu dimulai dengan *namanya Linnet*. Ia membuka mulut, dan tempat itu ada lagi, tempat di dalam dirinya yang tidak bisa dilewati, dan tidak ada yang keluar.

Maka ia mengeluarkan pisau.

“Pisau *roti*,” kata gadis itu. Alisnya naik. Ia tidak mengejek; ia tampak benar-benar tertarik. Ia menaruh makanannya, mengibaskan remah dari roknya, dan membetulkan duduknya supaya menghadap lurus kepada Emeric. Kedua tangannya ada di pangkuan. Ia tidak mengangkatnya. “Aku penasaran apa yang akan jadi dari kamu. Kukira kamu akan jadi pendiam. Orang yang dipilih biasanya begitu. Ayo. Aku tidak akan bergerak. Kamu tahu tempatnya?”

Emeric tahu tempatnya.

Dua langkah. Pada langkah yang kedua ia mendengar dirinya bersuara, bukan kata, sesuatu yang tinggi, dan ia mendorong dengan kedua tangan, dengan seluruh badannya, seperti kalau mendorong pintu yang macet. Beludru itu melawan sebentar. Kemudian tidak. Pisau itu masuk sampai ke gagangnya. Buku jarinya mengenai dada orang itu. Dada itu hangat, dan bergerak naik, lalu turun.

Bayangan di dinding layar terhuyung, dan memegangi dirinya sendiri. Gadis itu tidak.

Ia menunduk melihat gagang kayu yang keluar dari gaunnya. Ia menyentuhnya dengan satu jari. Tidak ada darah. Lama sekali tidak ada yang bersuara di antara mereka. Di kemah sebelah dengkur itu berhenti, seseorang bergumam tentang katak, dan dengkur itu mulai lagi.

Emeric menariknya. Pisau itu keluar dengan mudah. Bilahnya bersih, dan kering, dan di setiap giginya ada cahaya lampu. Pada gaun itu ada sebuah lubang kecil dengan benang-benang yang putus. Di dalam lubang itu kulitnya putih.

Wajah gadis itu berubah. Emeric melihatnya, dan sesudahnya, kalau orang bertanya, ia tidak bisa menerangkan apa yang dilihatnya. Bukan marah. Seperti kalau orang menendang sesuatu di dalam gelap, dan mendengar bunyinya pecah, dan baru ingat apa yang ditaruhnya di situ.

“Oh,” katanya lembut. “Bukan aku.”

Tangannya naik ke bahu kirinya sendiri, dan berhenti di sana. Tidak ada apa-apa di sana.

“Pulanglah,” katanya kepada Emeric. “Lari. Mungkin masih sempat. Lihat siapa yang kena.”

Emeric tidak mengerti. Kakinya mengerti lebih dulu. Ia sudah sampai di tutup kemah ketika suara itu memanggilnya, dan suara itu tidak lembut lagi; suara itu hanya terdengar lelah, dan agak kesal.

“Aku sudah bilang tidak akan menyakiti anak-anak,” kata gadis itu. “Kamu saksinya. Aku tidak bergerak.”

* * *

Jarak satu jam jalan kaki itu ditempuh Emeric dengan berlari. Ia jatuh berkali-kali. Di pergelangan tangannya jerami itu tidak mau putus.

Di perkemahan yang di bawah semua orang bangun. Obor berjalan ke sana kemari. Tidak ada yang bertanya dari mana ia datang. Ia mengikuti orang-orang yang berlari, menyelinap di antara kaki mereka, seperti biasa, sampai ke lingkaran cahaya di depan kemah ratu, dan berhenti.

Laki-laki yang dipanggil Bapa itu terbaring di atas mantel seseorang. Jubahnya kelabu. Dari bahu kiri sampai ke dada ada jahitan yang merah, dan merah itu berjalan. Jahitan itu mengeluarkannya tusuk demi tusuk, rapi, seperti orang menulis satu baris huruf, dan di sekelilingnya wol itu sudah hitam. Adela Orsolan berlutut di belakangnya dan menyandarkan laki-laki itu ke dadanya, dan kedua tangannya menekan di tempat yang benar. Darah itu keluar lewat sela-sela jarinya.

“Dia sedang duduk,” kata Adela kepada semua orang, dengan suara yang terlalu keras. “Dia cuma duduk. Kami sedang bicara. Dia bilang tehku tidak enak. Tidak ada yang menyentuhnya. Aku ada di *depannya*.”

“Lepaskan jubahnya,” kata ratu. Ia sudah ada di sana, tanpa mantel. “Paman. Tahan. Aku mau lihat lukanya.”

“Tidak ada lukanya,” kata laki-laki itu. Ia terbatuk. “Isa. Jangan dibuka. Dengar dulu.”

“Benang itu,” kata seorang nenek yang jarinya hitam. Ia berdiri di pinggir cahaya, memegangi tongkatnya dengan dua tangan, dan mulutnya gemetar. “Itu Benang Merah. Itu bukan untuk mulutnya saja. Apa pun yang menusuk gadis itu akan keluar di situ. Aku melihatnya di dapur. Aku menghitung simpulnya, dan aku tahu.” Air mata berjalan di antara keriput-keriputnya. “Dia minta aku diam. Dan aku diam. Aku tua, dan aku sudah pernah lupa satu kali, dan yang satu ini aku ingat, dan aku *diam*.”

Semua orang memandang jubah itu. Tidak ada yang memandang Emeric.

Pisau itu masih di tangannya. Ia membawanya sepanjang jalan. Ia mengangkatnya, dan melihatnya. Gigi-giginya besar, dan jarak antara tusukan di jahitan yang merah itu, di tempat yang paling deras, sama.

Pisau itu jatuh di salju. Bunyinya kecil, tetapi ratu menoleh.

Emeric melihat wajah ratu mengerti. Tidak perlu lama. Ia menunggu apa yang akan datang sesudah itu di wajah itu. Ia ingin sekali hal itu datang. Kalau mereka memukulnya, semuanya akan menjadi benar lagi, sedikit.

“Aku menusuk *dia*,” katanya. Suaranya pecah. “Aku menusuk dia. Aku tahu tempatnya. Aku tidak … dia yang—”

“Emeric,” kata laki-laki itu.

Nama itu. Diucapkan pelan, ke arah bawah, oleh seorang bapak. Emeric menutup telinganya dengan kedua tangan.

“Bawa dia ke sini,” kata laki-laki itu kepada seseorang. “Tolong. Aku tidak bisa berteriak.”

* * *

Tangan Bapa Cassian dingin, dan telapaknya penuh bekas luka yang licin. Ia tidak memegang keras-keras. Ia hanya menaruhnya di atas tangan Emeric, di atas salju, dan menunggu sampai Emeric melihat kepadanya.

“Dengar baik-baik,” katanya. “Aku memakainya sendiri. Kamu tahu artinya? Aku tahu untuk apa benang ini. Aku tahu sejak malam yang pertama. Ada pisau kecil di laciku, dan aku bisa melepaskannya kapan saja.” Ia harus berhenti untuk mencari napas. “Aku tidak melepasnya. Setiap pagi aku memakainya lagi. Jadi ini punyaku. Bukan punyamu. Kamu mengerti?”

“Aku yang—”

“Kamu mendorong pisau ke orang yang membunuh adikmu. Orang dewasa di negeri ini seharusnya sudah mengurusnya lama sebelum kamu harus melakukannya. Aku salah satunya.” Ia melihat lurus kepadanya. Matanya cokelat dan sangat lelah. “Ini bukan salahmu. Ulangi.”

Emeric menggeleng.

“Tidak apa-apa. Nanti saja. Tapi ada orang yang akan mengingatkanmu.” Mata itu naik melewati kepala Emeric, kepada ratu, dan menunggu di sana sampai ratu mengangguk.

“Kenapa tidak dilepas?” tanya ratu. Ia berlutut di sisi yang lain. Suaranya seperti kertas. “Paman tahu. *Kenapa tidak dilepas?*”

“Kalau jubah ini dilepas, simpulnya mencari bahu yang lain,” kata Cassian Velmere. “Ada satu bahu yang paling dekat dengannya. Dari dulu.” Jari-jarinya bergerak sedikit, seperti hendak membetulkan sesuatu. “Bahumu kecil, Isa. Aku pernah mengukurnya dengan pisau. Aku tidak mau melakukannya dua kali.”

Ratu itu menunduk sampai dahinya ada di atas tangan pamannya. Bahunya berguncang, dan tidak ada bunyinya.

“Kau bilang itu cuma untuk masuk angin,” kata Adela. Dagunya ada di atas rambut laki-laki itu. Wajahnya marah sekali. “Tadi. Aku bertanya, kenapa kau tidak ganti jubah, yang itu jelek. Kau bilang, nanti masuk angin.”

“Iya.”

“Kau ini laki-laki paling bodoh yang pernah kunikahi.”

“Cuma ada satu.”

“Makanya,” kata Adela. Kemudian mulutnya bengkok. Ia menekankannya ke pelipis Cassian dan tetap di sana. Lama. Orang-orang di sekeliling mereka mulai melihat ke tempat lain. “Sisanya kapan-kapan, kubilang waktu itu,” katanya, tidak jelas, ke dalam rambut laki-laki itu. “Aku masih punya sisanya. Panjang. Kau harus mendengarnya sampai habis.”

“Bacakan saja,” kata Cassian. “Aku di sini.”

Kemudian laki-laki itu bertanya apakah Wren baik-baik saja. Ia bertanya kepada Emeric, sebab hanya Emeric yang baru dari sana. Dan Emeric, yang tidak pernah lagi memulai kalimat kalau tidak dipaksa, berkata, “Dia mendengkur. Dia ngomong soal katak.”

Wajah laki-laki itu menjadi begitu lembut sampai sulit dilihat.

“Kalau dia bertanya,” katanya kepada Adela, “jangan bilang dulu. Dia belum punya katanya. Tunggu sampai kata itu kembali. Aku tidak mau dia mendengarnya dan tidak tahu siapa yang kalian bicarakan.” Ia menutup mata, dan membukanya lagi. “Isa. Kamu masih di situ?”

“Di sini.”

“Ada yang mau kuceritakan. Dari dulu aku tidak boleh. Sekarang sudah boleh, dan aku tidak punya waktu, itu lucu.” Salju mulai turun sedikit-sedikit, dan tidak mencair di jubahnya. “Dia umur enam. Dia takut kuda. Dia tidak mau mengaku. Dia bilang kudanya bau, dan pendapat kuda itu tentang dia tidak sopan. Aku menggendongnya mendekat sepanjang sore supaya dia bisa memberi wortel. Besoknya Lucan duduk di pagar. Umurnya sembilan. Dia tidak bilang apa-apa, dia cuma menonton, dan makan apel. Dan dia berkata kepadaku, *Naikkan aku.*”

Ia tersenyum. Giginya merah.

“Kakinya gemetar sekali sampai pelananya berbunyi. Dagunya di atas. Aku menuntun kudanya satu putaran, dan dia tidak melihat ke bawah, dan dia tidak melihat ke depan. Dia melihat ke Lucan. Setiap langkah. Dan waktu turun, dia berdiri di depanku dan muntah ke sepatuku. Terus dia bilang, *Kamu tidak lihat itu.*” Napasnya berbunyi. “Aku bilang aku tidak lihat. Aku menepatinya. Tiga puluh tiga tahun. Kamu orang yang pertama.”

“Paman,” kata ratu.

“Aku tidak tahu itu ada gunanya atau tidak. Dia membunuh Lucan. Dia akan membunuhmu. Aku cuma tidak mau aku satu-satunya yang ingat, lalu aku …. Harus ada yang tahu dia pernah melakukannya. Dia takut, dan dia naik, karena ada yang menonton.”

“Aku simpan,” kata ratu. “Aku tulis.”

“Jangan ditulis. *Bilang* kepadanya.”

Sesudah itu Bapa Cassian bicara lagi, tetapi tidak kepada mereka. Ia menyebut beberapa kata, satu per satu, dengan jeda di antaranya. *Katak. Kolam. Bebek. Sendok.* Seperti orang yang menghitung sesuatu sebelum tidur, supaya yakin tidak ada yang hilang. Adela menjawab setiap kata itu dengan “ada”. Ia mengatakannya setiap kali. *Ada. Ada. Ada.* Dan pada suatu saat ia mengatakannya, dan tidak ada kata berikutnya. Ia menunggu.

Topi laki-laki itu jatuh di salju di sebelah mereka. Angin mendorongnya sedikit, ke arah gelap. Adela melepaskan satu tangan dari dada Cassian, mengulurkannya jauh-jauh, dan menangkap topi itu.

* * *

Mereka membasuhnya sebelum fajar. Nenek yang jarinya hitam itu yang melakukannya, dan ia tidak mau dibantu. Ketika jubah itu akhirnya dilepas, tidak ada benang di sana. Yang ada hanya sobekan yang lama, dari bahu sampai ke dada, dan tepi-tepinya hangus.

Jadi sekarang bahu yang lain. Emeric mendengar mereka membicarakannya dengan suara rendah. Tidak boleh ada anak panah. Tidak boleh ada seorang pun yang melempar batu.

Ratu duduk di atas karung pelana dengan buku di lutut. Lilinnya pendek. Emeric berdiri di dekatnya. Ia tidak tahu harus berdiri di mana lagi. Ia melihat pena itu turun dan menulis dengan huruf yang rapi, *Cassian Velmere, lima puluh empat tahun*. Sesudah itu pena itu tidak bergerak, dan setetes tinta berkumpul di ujungnya.

“Apa yang dia suka?” tanya ratu. Mungkin kepada dirinya sendiri. “Aku mengenalnya seumur hidupku. Dan aku tidak tahu harus menulis yang mana.”

Emeric memikirkannya.

“Dia tidak suka teh yang tidak enak,” katanya. “Tapi dia habiskan.”

Ratu menatapnya. Kemudian ia menulisnya. *Menghabiskan teh yang tidak enak.* Ia meniup tintanya sampai kering. Di jari-jarinya masih ada warna cokelat, di sekeliling kukunya, tempat yang selalu dilupakan orang.

Ratu membalik beberapa halaman, dan menaruh jarinya pada sebuah baris. Di sana ada sebuah nama yang dikenal Emeric. Hanya nama, dan umur, dan sesudah umur itu sebuah tempat yang kosong. Semua orang yang lain di halaman itu punya kalimat.

“Yang ini bukan aku yang boleh menulisnya,” kata ratu. “Aku menunggu, kalau-kalau kamu mau. Tidak harus sekarang.”

Dingin sekali. Di atas, di lereng, orang-orang itu masih bernyanyi. Emeric membuka tangannya, dan melihat bahwa jerami itu masih ada di pergelangan. Ia menggigitnya sampai putus, dan meludahkannya.

“Minta penanya,” katanya.

Pena itu terlalu besar untuknya, dan ujungnya tersangkut, sebab sudah lama ia tidak menulis. Ia menulis sekali lagi nama itu dari awal, di tempat yang kosong, dengan huruf L yang ekornya melingkar, sebab Linnet selalu membuatnya begitu dan berkata bahwa itu ekor kucing. *Linnet*. Lalu ia memikirkan angsa, dan pita, dan sendok yang selalu ditinggal di dalam mangkuk. Ia menulis pelan-pelan, dengan lidah di sudut bibirnya.

*Itu kursinya.*`
},
{
  id: "b40", label: "Bab 40", title: "Tengkorak Siapa?",
  scene: "assets/images/scenes/s40.webp", mood: "dawn", ambient: ["wind"], music: "theme",
  text: `*Cassian Velmere, imam, lima puluh empat tahun. Menghabiskan teh yang tidak enak.*

Ada orang duduk di atas Batu Penuai dan memotong roti.

Isaura berhenti di tangga. Di belakangnya barisan itu berhenti juga, kuda demi kuda, sampai ke bawah. Hari itu tidak berangin, dan awan menggantung begitu rendah sehingga lereng Draughmar putus separuh jalan. Orang yang di atas batu itu memakai dua kepangan putih dan selendang domba. Sepatunya tergantung-gantung beberapa jengkal dari tanah, persis di atas tempat darah Isaura dulu mengalir ke rumput.

“Kau lama,” kata Una Brannoch.

“Una. Itu—”

“Meja,” kata Una. “Orang tuaku menyebutnya Meja. Duduklah. Kalau kalian memakainya untuk hal lain, itu urusan kalian.” Ia mengiris. “Mereka lewat di desaku enam hari yang lalu, orang-orang dengan jerami itu. Dari pondok yang di atas. Mereka menyembah tungkunya selama ini, kau tahu? Mereka bernyanyi, dan membawa selimut, dan naik ke Rumah Tetangga. Jadi aku turun lewat celah. Kupikir, kalau yang satu lewat, yang satu lagi menyusul.”

Isaura duduk. Batu itu dingin menembus mantelnya. Di bawah sana, di sebelah tembok biara, ada gundukan tanah yang baru, dan tanah itu masih menempel di bawah kukunya. Mereka menguburkan Cassian di sana kemarin pagi. Adela yang menggali paling lama. Ia tidak membiarkan siapa pun mengambil sekop itu darinya.

Una memperhatikan tangannya. Ia tidak bertanya. Ia menarik jarum dari kerahnya, menusuk ujung jarinya sendiri, dan menekankan titik merah itu ke batu, di dalam cekungan yang tengah, setenang orang menyeka meja. Kemudian ia memberikan roti.

“Aku dulu pernah bilang ada cerita,” katanya. “Kau bilang lain kali.”

“Ya.”

“Sudah lain kali?”

Dari atas, dari balik awan, terdengar nyanyian. Malam tinggal lima jam lagi.

“Sudah,” kata Isaura.

* * *

Orang lembah bilang bahwa Raja Orrin membaringkan dirinya sendiri di sini, kata Una, dan memang ada yang berbaring. Namanya Perrin.

Ia menceritakannya sambil mengunyah, tanpa menaikkan suara. Dua bersaudara datang dari hilir bersama orang-orang yang lapar. Yang tua pandai bicara. Yang muda pandai menggali parit, dan disukai anjing. Orang Skarne memberi mereka tempat di dekat api, sebab begitulah kalau ada tamu, dan memperlihatkan kepada mereka bagaimana caranya mengetuk pintu Tetangga. Setitik saja. Setahun sekali, dari tangan orang yang memimpin, sebelum roti yang pertama. Sudah begitu sejak nenek dari nenek Una.

“Yang tua itu bertanya, *Kalau setitik memberi satu ladang, berapa untuk satu lembah?*” kata Una. “Tidak ada orang kami yang pernah menanyakannya. Itu seperti bertanya kepada tuan rumah, berapa harga istrinya.”

“Lalu dia membunuhnya.”

“Dia *memintanya*. Itu yang jelek.” Una membersihkan remah dari pangkuan. “Kata nenekku begini. Dia bilang kepada adiknya, *Berbaringlah di situ sebentar. Aku menyusul. Kita berdua.* Dan yang muda itu berbaring, karena kakaknya yang minta. Dia bahkan bergeser, supaya ada tempat.”

Batu itu panjangnya kira-kira setinggi orang. Isaura duduk di pinggirnya. Di sebelahnya, sampai ke tepi yang jauh, masih ada tempat untuk seorang lagi.

“Orrin tidak menyusul,” katanya.

“Dia menengok sekali ke ladang, dan ladangnya sudah hijau. Kemudian dia membersihkan tulang adiknya baik-baik, membawanya pulang, berkata kepada orang-orang bahwa ada seorang raja yang menyerahkan dirinya untuk mereka, dan menaruh namanya sendiri di situ. Kepada orang yang bertanya kenapa dia masih hidup, dia berkata bahwa tanah mengembalikannya.” Una mengangkat bahu. “Lama-lama tidak ada yang bertanya. Orang kami menceritakannya kepada orang kalian satu kali. Itu yang kalian sebut perang perbatasan.”

Tahun 131, 207, 318. Tiga kepala yang berjajar di buku pelajaran, sebuah sulaman di dinding ruang makan, anak-anak yang disuruh menurunkan suara. Dan di dalam naskah di biara, di tempat yang seharusnya ada sebuah nama, sebuah sobekan. Seseorang di sana pernah tahu. Seseorang memegang kertas itu, membacanya, merobek satu kata, dan meletakkan sisanya kembali di bawah sampul yang salah.

*Untuk satu, sebuah takhta seumur hidup. Saudaranya sendiri. Harus yang disayangi, dan harus mau.*

“Jadi dari sini,” kata Isaura. “Bukan dari rawa. Dia tidak mengarangnya. Dia cuma membaca apa yang dilakukan kakek kami, dan menghitung bahwa dua lebih baik daripada satu.” Ia melihat ke tangannya. Ada tawa di suatu tempat di dalam dirinya, yang tidak baik. “Empat ratus tahun. Setiap kali kami lapar kami melihat ke sebelah, siapa yang paling sayang kepada kami.”

Una tidak membantahnya.

“Aku seharusnya bertanya pada hari itu,” kata Isaura. “Di Rumah Tunggu. Kamu memegang lenganku.”

“Kau sedang melihat pita,” kata Una. “Aku juga.”

* * *

Roti itu tidak bisa ditelan cepat-cepat; roti itu padat, asam, dan harus dihormati. Isaura mengunyah. Di sebelahnya, di dalam cekungan batu, titik merah itu sudah menjadi cokelat.

“Setitik,” katanya. “Ayahku memberi lebih dari itu. Setiap tahun, dari tangannya. Aku membaca suratnya. Dia bilang petinya minta lagi, dan lagi, dan tahun demi tahun semakin haus. Akhirnya itu membunuhnya.”

“Bagaimana dia memberikannya?”

“Dengan pisau kecil. Sendirian. Musim gugur.”

“Bukan itu yang kutanya.” Una menunggu. “Kalau aku memberimu roti karena kau lapar, kau makan, dan kau kenyang. Kalau aku melemparkannya kepadamu karena aku takut kau akan menggigitku, apa yang kaupelajari dari situ?”

Isaura melihat seorang laki-laki di dalam gua, berdiri di sebelah peti, lama sekali, tidak bisa menyebutkan kenapa pipinya basah. Lima belas kali. Ayahnya tidak pernah tahu siapa yang ada di dalam sana. Ia hanya tahu bahwa ia takut kepada yang di dalam itu.

“Bahwa kalau aku menggeram, ada roti,” katanya pelan.

“Setetes cukup, kalau diberikan dengan sayang. Kalau dengan takut, tanah akan minta terus, dan tidak akan kenyang. Bukan karena dia jahat. Karena kau yang mengajarinya.” Una menyelipkan jarum itu kembali ke kerahnya. “Kalian pandai sekali di bawah sana. Kalian punya buku. Tapi kalian memberi makan rumah itu dengan ketakutan selama empat ratus tahun, lalu kalian heran kalau lantainya bergerak.”

Mereka duduk. Di tangga bawah seekor kuda mendengus. Besok musim dingin.

“Kau masih berutang kepadaku setengah karung,” kata Una. “Sebelum salju. Kau ingat? Kau mau menipuku. *Tamsin Oake*, katamu, dan kau taruh saja janjimu di situ seperti telur busuk.”

“Aku menebusnya. Kamu tidak mau menerima—”

Isaura berhenti.

Ia melihat tangan yang tua dan cokelat di atas kerak roti. Ia mendengar suara itu, yang sabar dan tidak marah, di sebuah dapur, pada musim semi. *Di sini janji cuma mengikat kalau semua namanya benar. Yang berjanji, dan yang jadi saksi. Kalau salah satunya palsu, janjimu itu angin. Besok kau bisa datang dan memungutnya lagi.*

Una sedang memandanginya dengan mata abu-abu itu. Ia tidak membantu. Ia kelihatan seperti orang yang sudah menaruh panci di atas api sejak musim panas dan baru sekarang mendengarnya mendidih.

“Saksi,” kata Isaura. Lidahnya kering. “Kalau aku bersumpah di atas sesuatu. Dan orang memberitahuku nama yang salah untuk benda itu. Semua orang memberi tahu semua orang nama yang salah, sejak awal ….”

“Berapa raja sudah menaruh tangannya di atas anak itu,” kata Una, “dan memanggilnya Orrin?”

*Segala yang bernapas di Nythoria adalah milikku.* Balai itu penuh sampai ke pintu. Tulang itu dingin dan licin, dan Isaura menekan telapaknya kuat-kuat supaya tidak ada yang melihatnya gemetar. Satu kalimat, dan kakaknya bisa menghabiskan seluruh negeri seperti isi dompet. *Mereka milikmu*, kata Ysolde. *Aku cuma meminjam.*

“Bagaimana caranya?” tanyanya. “Memungutnya lagi.”

“Seperti kau menaruhnya. Tangan di atas saksinya. Lalu kau panggil dia dengan nama yang benar, dan kau bilang kau tidak mau lagi.” Una turun dari batu itu dengan hati-hati, dan menepuk-nepuk roknya. “Tapi kau harus menyentuhnya. Kalau dari jauh, itu cuma orang berteriak.”

Dan tengkorak itu ada di atas sana, di pangkuan orang yang paling tidak boleh tahu.

Isaura melipat sisa roti itu di dalam saputangan. Untuk pertama kali sejak malam di Balai Tengkorak ada sesuatu di dalam dirinya yang tidak jatuh. Itu bukan harapan. Itu lebih mirip sebuah anak tangga, di tempat yang gelap, yang ternyata ada di bawah kaki.

* * *

Para pemuja menunggunya di kaki gua, di lereng yang saljunya sudah terinjak-injak sampai menjadi lumpur.

Tiga ratus orang, kira-kira. Mereka berdiri berbaris, bergandengan siku, dari tebing sampai ke jurang, dan mereka menyanyikan lagu itu dengan mulut tertutup. Ada perempuan yang menggendong bayi. Ada kakek-kakek. Di belakang mereka lereng itu naik ke sebuah lubang yang hitam, dan dari dalam lubang itu keluar cahaya. Di kiri dan di kanan, di balik batu-batu, orang-orang Adela sudah mengambil tempat, dan setiap busur sudah punya talinya.

“Aku bisa membuka barisan itu sebelum kau selesai bernapas,” kata Adela. Sejak kemarin ia hampir tidak bicara. Ia memakai sebuah topi laki-laki, yang terlalu besar, diikat di bawah dagu dengan tali layar.

“Aku tahu. Jangan.”

“Aku *tahu* jangan. Aku cuma mau kau dengar bahwa aku bisa.” Adela melihat ke lubang yang hitam itu, dan bibirnya memutih. “Satu goresan saja di badannya sekarang jatuh kepadamu. Dan yang bocor jatuh kepada anakku. Jadi delapan ratus orang berdiri di sini dan memegangi busurnya seperti orang memegangi bunga.”

Sella Marrin berjalan ke depan.

Ia tidak meminta izin. Ia membawa karung tepung yang kosong, membentangkannya di salju, sepuluh langkah dari barisan itu, naik ke atasnya dengan kakinya yang masih terbungkus, dan mulai. Tidak ada kertas di tangannya. *Agnes Harrow. Osric Harrow. Joan Pask, dan Kit Pask, empat bulan.* Orang-orang itu bernyanyi lebih keras. Ia tidak menaikkan suaranya. Ia menunggu di antara setiap nama. Karena ia menunggu, setiap kali ada sebuah lubang di dalam nyanyian mereka, dan ke dalam lubang itulah nama berikutnya jatuh.

Pada nama yang ketiga puluh nyanyian itu sudah berlubang-lubang. Pada nama yang keenam puluh empat sudah tidak ada nyanyian.

Maren Holt maju dengan sebuah kantong. Ia memakai kacamatanya. Ia membalik kantong itu.

Bunyinya di atas es seperti hujan yang kering. Orang di barisan yang pertama melihat ke kaki mereka.

“Dari Ladang Hollin,” kata Maren. “Dua jengkal di bawah akar. Saya yang menggali. Siapa yang di sini pernah kehilangan orang di Gang Tali, atau di Dunmarrow, atau di parit di mana saja, dan pernah diberi tahu bahwa jenazahnya sudah diurus dengan baik, silakan maju dan mencari. Saya sudah mencari punya saya.” Suaranya tetap kering sampai ke kata yang terakhir, dan di situ patah.

Seorang laki-laki muda berlutut dan muntah. Seorang perempuan mulai mencabuti jerami di pergelangannya dengan kuku, dengan gigi, dan berkata *tidak, tidak, aku kasih anakku makan itu.* Di beberapa tempat siku-siku terlepas.

Tetapi tidak di semua tempat.

“Kami tahu,” kata seseorang.

Perempuan itu berdiri di tengah barisan. Lengan bajunya tergulung, juga dalam udara sedingin ini, dan kulitnya merah. Ia tidak marah. “Mawar Abu tidak pernah berbohong kepada kami,” katanya. “Kami yang mengangkatnya. Kami yang menanam. Saya mencuci mereka dulu, satu-satu, dengan air hangat. Yang Mulia pikir kami tidak menangis?”

Ia melihat kepada Isaura dengan mata yang basah dan jernih. “Tiga tahun yang lalu anak saya mati. Yang Mulia menulisnya di buku Yang Mulia. Saya jalan dua hari untuk itu. Yang Mulia baik sekali. Sesudah itu saya pulang, dan masih tidak ada apa-apa di panci.”

Itu saja. Tidak ada yang bisa dijawab dari situ. Orang-orang di kiri dan kanannya mengangguk.

*Fajar Kelabu*, kata seseorang di barisan belakang. Tidak mengejek. Seperti orang menyebut nama musim yang tidak ingin dialaminya lagi.

Isaura melepas sarung tangannya. Ia menyerahkan pedang yang dipasangkan Adela di pinggangnya kepada Adela kembali. Lalu ia berjalan. Seseorang di belakang memanggil namanya, dan ia tidak menoleh. Salju berbunyi di bawah sepatunya. Ia berjalan sampai napas perempuan itu dan napasnya bertemu di udara.

“Halaman enam puluh dua,” katanya. “Jem. Empat tahun. Suka sup yang encer.”

Mulut perempuan itu terbuka.

“Kamu benar. Itu tidak mengisi panci. Aku memberimu satu baris, dan dia memberimu roti.” Suaranya tidak keras, tetapi sekarang tidak ada bunyi yang lain. “Dulu aku berpikir bahwa tugasku melindungi kalian dari hal-hal yang tidak enak didengar. Jadi aku memendekkannya. Aku menulis *wabah*. Aku menulis *jantungnya*. Aku memperlakukan kalian seperti anak-anak, dan aku menyebutnya sayang. Tidak lagi. Masih ada satu hal yang tidak bisa kukatakan hari ini, sebab orang bisa mati karenanya. Kuberi tahu kalian bahwa hal itu ada. Dulu itu pun tidak kulakukan. Selebihnya kalian sudah tahu semuanya, sama seperti aku.”

Ia melihat ke sepanjang barisan itu, ke wajah-wajahnya. Ia mengenal banyak. Tukang sabun itu. Seorang kakek yang dulu mencium tangannya pada buku jari yang kedua.

“Di dalam sana ada anak umur sembilan tahun,” katanya. “Dia mengoleksi kancing. Aku mau masuk dan mengambilnya. Aku tidak akan memerintah kalian pulang. Aku tidak akan menyuruh orang memanah kalian. Kalau kalian mau berdiri di sini, berdirilah, dan aku tidak akan bisa lewat, dan nanti malam selesai. Itu bisa kalian pilih.” Ia menarik napas. Dadanya sakit oleh dingin. “Tapi kalian akan memilih sambil menatapku.”

Tidak ada yang bergerak.

Ia menunggu. Itu yang paling sulit, dan ia sudah belajar dari orang yang pandai. Ia tidak menambahkan apa-apa. Ia melihat ke mata yang di depannya, dan ketika mata itu berpaling ia melihat ke mata yang di sebelahnya. Salju mulai turun lagi. Ia teringat bahwa ia bisa saja salah. Mereka bisa memilih roti. Ia belum pernah sungguh-sungguh membiarkan hal itu mungkin, dan sekarang hal itu berdiri di sana, dengan tiga ratus wajah.

Di dekat tebing seseorang melepaskan sikunya.

Anak itu terlalu tinggi. Mantelnya mantel orang lain. Pergelangan tangannya menjulur dari lengan mantel itu, merah oleh dingin, dan di pergelangan itu ada jerami. Tentu saja ia di sini. Ia tidak punya siapa-siapa lagi. Pada suatu malam seluruh kelompoknya berjalan masuk ke sebuah rumah satu demi satu, dan ia satu-satunya yang ditarik keluar. Sesudah itu ia pergi ke mana ada orang banyak dan ada makanan. Ia memandang Isaura seperti orang yang memandang air yang dalam.

“Berenang,” kata Tobin Reeve dengan suara serak. “Yang Mulia tanya saya suka apa. Waktu itu. Enggak ada yang pernah tanya.”

Ia mundur satu langkah, ke samping.

Sebuah celah terbuka, selebar badan seorang anak laki-laki. Untuk waktu yang lama hanya itu. Kemudian perempuan yang mencabuti jeraminya menyingkir, dan menarik suaminya. Kemudian si kakek. Lalu dua, lalu lima; tidak bersorak, tidak menangis, dengan malu. Barisan itu terbuka separuh. Yang separuh lagi tetap di tempatnya, dan bergeser untuk menutup lubang-lubangnya, dan lubangnya terlalu banyak.

Perempuan dengan lengan kemerahan itu tidak menyingkir. Ia berdiri di pinggir celah itu, begitu dekat sampai Isaura harus lewat dengan bahu miring. “*Tiga* tahun,” bisiknya, ketika Isaura lewat. “Bukan empat. Dia belum sempat empat.”

“Aku betulkan,” kata Isaura.

* * *

Di mulut gua seorang laki-laki sedang menurunkan kayu bakar dari punggungnya.

Ia memakai jerami di pergelangan, dan tidak ada yang menarik di wajahnya. Orang-orang berjalan melewatinya dengan lilin di tangan dan tidak melihatnya. Ia menyusun kayu itu satu per satu, dengan kaki yang satu agak diseret, sambil bersiul. Lagunya tidak beraturan sama sekali. Itu lagu untuk bebek, karangan seseorang, dan siulannya sumbang di tempat yang benar.

Isaura hampir jatuh oleh leganya. *Hidup.* Siulan itu berhenti, dan mulai lagi dari depan. *Hidup, dan masih cerewet.* Joss tidak mengangkat kepalanya. Ia membawa sepotong kayu yang terakhir masuk ke dalam, ke tempat yang terang, dan bayangannya menghilang di antara bayangan yang lain.

Di belakang Isaura ada langkah yang kecil. Ia menoleh.

Emeric Thale sudah melewati barisan itu juga. Tidak ada yang mencegahnya; tidak pernah ada. Ia memegang sesuatu yang terbungkus kain lap dengan dua tangan, jauh dari badannya, dan mengulurkannya.

“Ini tidak bisa dipakai buat dia,” katanya.

“Aku tahu,” kata Isaura.

“Aku tidak mau menyimpannya lagi.” Ia memikirkan bagian yang berikutnya. “Itu pisau roti. Punya Nell. Harus ada yang mengembalikan.”

Isaura menerimanya. Pisau itu lebih ringan daripada yang ia kira. Ia menyelipkannya di ikat pinggang, di tempat pedang tadi. Emeric mengangguk, berdiri sebentar, lalu turun kembali, ke arah seorang perempuan bertopi yang sudah berjalan separuh lereng untuk menjemputnya. Adela Orsolan tidak datang lebih dekat. Ia mengangkat satu tangannya, dengan telapak terbuka, menghadap ke Isaura. Dari jauh itu bisa dikira sebuah salam.

*Yang kedua kusimpan.*

Artinya, barangkali, kembalilah dan ambil. Isaura mengangkat tangannya juga.

Isaura memeriksa barangnya, seperti orang yang akan bepergian. Buku Nama, di bawah lengan. Lilin itu, sejengkal, sumbunya masih putih. Sebutir gandum yang sudah terlalu tua untuk tumbuh, terselip di antara dua halamannya. Pisau roti. Sebuah nama yang benar. Musim semi yang lalu ia memanjat ke lubang ini dengan pinggang yang terluka dan seorang anak yang berlumuran darahnya, dan waktu itu ia tidak membawa apa-apa. Ia hanya ingin berbaring.

Ia tidak ingin berbaring sekarang. Ia takut sekali. Ia ingin musim dingin, teh, dan omelan. Ia ingin tahu bagaimana kelanjutannya.

Cahaya itu keluar menyambutnya, hangat, dan semua nyala di sepanjang dinding menunduk ke dalam. Dari sana, dari tikungan yang terakhir, terdengar dua suara.

“Dilipat *dua* dulu. Baru digulung.”

“Itu kalau selimutnya persegi, Tikus. Ini tidak persegi.”

“Semua selimut persegi!”

“Siapa yang bilang?”

“Selimutnya!”

Isaura menunduk di bawah ambang yang rendah, dan masuk.`
},
{
  id: "b41", label: "Bab 41", title: "Kamu Selalu Datang",
  scene: "assets/images/scenes/s41.webp", mood: "ritual", ambient: ["cave", "fire"], music: "dread",
  text: `*Linnet Thale, delapan tahun sebelas bulan. Itu kursinya.*

“Kakimu,” kata Ysolde. “Lap dulu.”

Ada sehelai karung di dekat mulut gua, dibentangkan rata. Isaura memandanginya. Kemudian ia mengelap kakinya, yang kiri, lalu yang kanan, sebab ia tidak tahu apa lagi yang harus dilakukan orang di ambang tempat seperti ini.

Ia hampir tidak mengenali gua itu. Sejauh yang bisa diingatnya dengan terang, ia pernah dua kali ke sini, dan dua kali gua itu gelap. Sekarang lilin berdiri di setiap tonjolan batu, di celah-celah, di atas goresan ayahnya, ratusan, bermacam-macam, lilin lebah, lilin lemak, sumbu yang mengambang di dalam mangkuk sup. Orang membawanya dari rumah.

Semua nyalanya rebah ke satu arah, begitu rendah sampai ada yang menjilat batu. Udaranya sepanas dapur. Di sepanjang dinding para pemuja duduk dengan lutut ditarik ke dada, empat puluh orang atau lima puluh, dan tidak ada yang bernyanyi lagi. Mereka menunggu.

Di tengah-tengahnya, di lantai yang sudah disapu, ada lingkaran kapur. Dua belas lilin yang besar berdiri di atas garisnya. Peti itu ada di dalamnya, tutupnya disandarkan di sebelahnya. Sepatu biru tua ibu mereka masih di tempatnya, dengan tumit rapat. Orang yang menggambar garis itu sudah melengkungkannya sedikit, supaya sepatu itu tidak perlu digeser.

Kakaknya sedang menata meja.

Tidak ada kata lain untuk itu. Tidak ada mejanya, hanya sehelai kain di lantai, dan di atas kain itu, tepat di tengah, tengkorak itu. Ysolde berlutut di depannya. Ia memindahkannya selebar jari ke kiri, mundur untuk melihat, lalu memindahkannya kembali. Ada semangkuk air. Ada serbet. Gaun hitam itu punya lubang kecil di atas dada, dan seseorang sudah menisiknya. Ia menepuk-nepuk selimut yang terlipat menjadi alas duduk, dua kali, untuk memeriksa empuknya, dan pada tepukan yang kedua Isaura melihat dinding di belakangnya.

Di sana ada bayangan seorang perempuan yang duduk tegak, dengan tangan di pangkuan. Ysolde membungkuk, mengulurkan tangan, dan menyibakkan rambut dari wajahnya. Bayangan itu tidak bergerak sama sekali. Bayangan itu sudah siap sejak tadi.

“Kakak *lama*,” kata Wren.

Ia duduk di sebelah tengkorak itu, dengan ember katak di antara kakinya dan topi sampai ke alis. Suaranya cemberut. Tetapi ia sudah setengah berdiri, dan tangannya sudah terulur. Baru di tepi garis kapur ia berhenti, melihat ke bawah, dan menarik kembali ujung sepatunya. “Aku tidak boleh lewat sini,” katanya. “Nanti gambarnya rusak. Kak Merah bikinnya dari siang.”

“Bagus gambarnya,” kata Isaura.

“Kapurnya kurang.” Mata anak itu berkeliling, ke lilin, ke orang-orang yang diam itu, ke dinding, dan cepat-cepat kembali dari dinding. Ia menggosok pergelangan kirinya. “Tadinya seru. Kami bikin perkemahan. Sekarang semuanya tidak mau ngobrol.” Suaranya mengecil. “Kakak datang sama siapa?”

“Sama ibumu. Dia di bawah, di lereng.”

“Sama Maren? Sama Kak Emeric?” Wren memilin tali embernya. Ia kelihatan sedang mendaki sesuatu di dalam kepalanya, sampai di sebuah tempat yang tidak ada jalannya, lalu mengambil jalan memutar. “Terus yang satu lagi? Yang suka memasak sup. Dia ikut, tidak? Aku mau kasih lihat dia Tuan Untung sudah bisa lompat ke luar ember.”

Isaura membuka mulut.

Ada seribu nama di bawah lengannya, dan ia sanggup membacakan semuanya di depan orang-orang yang membencinya. Yang ini tidak bisa. *Dia belum punya katanya*, kata Paman, dengan salju yang tidak mencair di jubahnya. *Tunggu sampai kata itu kembali.* Ia mencoba menyusun wajahnya. Ia pandai menyusun wajah; ia pernah melakukannya di depan tujuh ratus orang. Bibirnya tidak mau diam.

“Supnya asin,” kata Wren kepadanya, dengan ragu, untuk membantunya. “Tapi enak.”

“Iya,” kata Isaura. “Enak.”

Ysolde sudah berhenti menata.

Ia masih berlutut, dengan serbet di tangan. Matanya ada di wajah Isaura. Ia melihatnya seperti dulu ia melihat garam, minyak, dan abu di lipatan sikunya sendiri. Isaura tahu bahwa dirinya sedang dibaca, dan ia tidak punya tenaga untuk menutup bukunya. Tangan kakaknya naik ke bahu kirinya, dan berhenti di sana. Tujuh, silang, tujuh. *Lihat siapa yang kena*, katanya kepada seorang anak laki-laki, dua malam yang lalu.

Sekarang Ysolde sendiri yang melihat.

Isaura menunggu kalimat itu. Pasti ada kalimatnya. Paman mereka ikut memegang tulang itu, membakar nama Ysolde, dan membacakan doa orang mati di atas kepalanya ketika ia masih bernapas. Ysolde berhak atas sebuah kalimat, dan ia tidak pernah melewatkan yang seperti itu. Mulut Ysolde terbuka. Kemudian ia menunduk, melipat serbet itu menjadi dua, lalu empat, dan menaruhnya di sebelah mangkuk.

“Wortelnya kebesaran,” katanya akhirnya, kepada serbet. “Di supnya. Dari dulu.”

* * *

“Biar anak itu keluar,” kata Isaura. “Aku masuk.”

Isaura berdiri dengan ujung sepatu persis di luar garis. Dari sini panas lilin itu sampai ke wajahnya. Ia sudah menyiapkan sebuah pidato pendek untuk ini, tentang syarat dan jaminan. Ia pernah menukar dua belas sandera dengan sebuah jembatan. Tetapi tidak ada yang perlu ditawar, sebab mereka berdua menginginkan hal yang sama, dan itu membuatnya sulit berdiri.

“Dengan sadar,” kata Ysolde. “Dan mau.”

“Dengan sadar. Dan mau.”

“Kamu tidak akan melakukan sesuatu yang bodoh.”

“Aku berdiri di depan guamu,” kata Isaura. “Kurasa itu sudah.”

Sudut bibir itu bergerak. Ysolde bangkit, mengibaskan lututnya, dan menunjuk Wren dengan dagu. “Tikus. Bangun. Kamu boleh melihat dari pinggir.”

“Terus Kak Isa ngapain?”

“Duduk.”

“Terus Kak Merah?”

“Duduk juga.”

Wren melihat dari yang satu ke yang lain. Ia sembilan tahun, dan tidak bodoh, dan sepanjang tahun ini orang dewasa sudah berkali-kali menyuruhnya menunggu di tempat lain sebentar. “Aku tidak suka permainannya,” katanya. Ia tidak beranjak. Tangannya sudah memegang rok hitam itu. “Sudah malam. Kita ke tempat yang ada rotinya saja. Semuanya. Aku mau ….” Ia mencari kata itu, kata untuk pergi ke arah sebuah rumah. Kata itu tidak ada, dan dagunya mulai gemetar. “Aku mau *itu*.”

Tidak ada yang menjawab. Di dinding, bayangan yang duduk itu menoleh kepada Wren lebih dulu daripada pemiliknya.

Seseorang bangkit dari antara para pemuja.

Laki-laki itu tidak tergesa-gesa. Ia menepuk-nepuk serbuk kayu dari celananya, lalu berjalan melewati lutut-lutut itu sambil berkata *permisi, permisi*, dengan kaki yang satu agak diseret. Orang-orang menggeser badan untuknya dan melupakannya sebelum ia lewat. Di tepi garis ia berhenti. Ia mencabut helai jerami dari pergelangannya, melihat sekeliling mencari tempat untuk membuangnya, dan akhirnya memasukkannya ke saku.

“Kamu lagi,” kata Ysolde.

“Aku membawakan kayu bakarmu tiga hari,” kata Joss Arden. “Tidak ada satu pun terima kasih.”

“Kayunya basah.”

“Itu *gunung*.”

Hanya ada dua orang di seluruh negeri yang mengenal laki-laki ini dari masa ketika ia masih punya nama, dan keduanya ada di dalam gua ini, dan yang satu sudah membakarnya. Ysolde memandanginya dari atas ke bawah. Ia tidak khawatir. Ia tampak seperti seorang nyonya rumah yang menemukan sendok lama di laci, yang dikiranya sudah dibuang. “Bawa anak itu ke pinggir,” katanya. “Kalau dia dingin, pakaikan mantelnya yang tebal. Dan jangan menceritakan yang lucu-lucu. Dia harus tidur sesudah ini.”

Alis Joss yang sebelah naik. Yang di bawahnya tidak ikut. Ia berjongkok di luar garis itu, setinggi topi Wren. “Halo,” katanya. “Kita belum kenal. Aku punya kancing yang jelek sekali. Kamu mau lihat?”

Wren memandangnya. Sesuatu lewat di wajahnya, mencari-cari, dan tidak menemukan pintu. Di telapak tangan Joss ada sebuah kancing kecil, kelabu, retak di pinggirnya.

“Itu *memang* jelek,” kata Wren, dan suaranya serak. “Aku pernah punya yang begitu.”

“Pasti hilang.”

“Tidak. Kukasih orang.” Ia mengerutkan alisnya. “Siapa, ya.”

Joss harus melihat ke langit-langit gua sebentar. Kemudian ia mengulurkan tangannya melewati garis itu. Wren memandang Isaura, dan Isaura mengangguk. Anak itu mengambil embernya dan menyeberang dengan satu langkah yang sangat lebar supaya tidak ada kapur yang rusak.

Sepanjang satu detak jantung mereka berdiri berdekatan, anak itu dan Isaura, di sisi yang sama. Isaura menekan bibirnya ke topi yang berbau katak itu. “Bawa topi,” bisiknya. “Kamu yang bilang.”

“Kakak nanti ke sini lagi?”

“Lihat aku dari situ,” kata Isaura. “Jangan tutup matamu. Kamu boleh melihat semuanya.”

Dari pergelangan kiri Wren keluar cahaya. Merahnya tipis, merah kawat yang baru ditarik dari tungku, dan berdenyut satu kali, lalu satu kali lagi, dengan irama yang dikenal Isaura, sebab irama itu ada di dadanya sendiri. Wren mendesis dan mengibaskan tangannya. Joss sudah mengangkatnya. Ia membawanya ke tepi gua, ke tempat yang paling jauh, lalu duduk dengan punggung menghadap lingkaran. Anak itu melihat dari atas bahunya dengan mata yang besar sekali.

Paling jauh itu dua puluh langkah. Selama benang itu masih utuh, seribu langkah pun tidak ada gunanya.

“Dia tidak apa-apa,” kata Ysolde. “Cuma hangat. Benangnya sudah selesai, tinggal menunggu giliran.” Ia menggeser salah satu lilin yang besar itu dengan dua jari, dan menahannya. “Masuk. Angkat kakimu.”

Isaura mengangkat kakinya.

Ia mengira akan merasakan sesuatu. Kilat, barangkali. Yang ia rasakan hanyalah bahwa bunyi di luar garis itu menjauh, seperti kalau kepala dimasukkan ke dalam air mandi. Lilin itu digeser kembali. Kemudian ia mendengar yang di dalam.

Mereka bernyanyi. Bukan para pemuja. Suara-suara itu tidak ada dadanya; mereka keluar dari batu, dari kapur, dari sela gigi tengkorak itu, tinggi dan rendah, anak-anak, orang tua, seorang laki-laki dengan aksen Wend, ratusan, dan sesudah itu ribuan, dan di belakangnya lagi sesuatu yang jauh lebih besar. Mereka menyanyikan lagu itu.

Dan Isaura mengerti dengan bulu kuduk yang berdiri bahwa yang jauh lebih besar itu bernapas. Itu seluruh negeri. Empat ratus ribu orang sedang tidur malam ini, atau menyusui, atau memperbaiki jala, dan sebagian kecil dari napas mereka ditarik ke sini, sebaris demi sebaris, lewat satu kalimat yang pernah ia ucapkan.

* * *

“Duduk di situ,” kata Ysolde. “Bukan. Di selimutnya. Kamu mau masuk angin?”

Isaura duduk dan menaruh Buku Nama di sebelahnya. Kakaknya melihat buku itu, melihat gagang kayu di ikat pinggang Isaura, dan mengangkat alis.

“Itu pisau roti.”

“Punya orang. Harus dikembalikan.”

“Aku kenal pisau itu,” kata Ysolde. Ia tidak memintanya.

Ia mencelupkan jarinya ke dalam mangkuk, mengeringkannya dengan serbet, satu per satu, lalu duduk di seberang kain itu, dengan tengkorak di antara mereka. Dari dekat kelihatan bahwa ia belum tidur. Kulit di bawah matanya biru. “Aku mengerjakan ini sesuai urutannya,” katanya. “Jadi jangan bicara. Tahun itu terlalu terburu-buru, dan lihat hasilnya. Pertama kapurnya. Lalu kamu masuk. Sudah. Sekarang darah yang kedua harus mengenal yang pertama.”

Ia memutar tengkorak itu sampai sisi kirinya menghadap ke cahaya, dan noda yang sebesar daun itu mengilap. “Taruh tanganmu di sini. Di atas Lucan.”

Ada saat-saat ketika orang harus sangat hati-hati dengan wajahnya. Isaura menatap noda itu. Ia tidak menatap yang lain. Jantungnya berbunyi begitu keras sampai ia yakin orang yang nyawanya diikat dengannya pasti mendengarnya juga; tetapi orang akan takut di sini, dalam keadaan apa pun. Kakaknya akan mengira itu takut. Itu memang takut.

“Kamu mempelajari ini dari mana?” tanyanya. “Semuanya. Urutannya.”

“Dari biara. Di peti ketiga, di bawah kitab tentang penyakit domba.” Ysolde meluruskan lipatan kain. “Leluhur kita sendiri. Kamu tahu bahwa dia tidak naik ke batu itu? Dia menaikkan orang lain. Aku tertawa seharian. Empat ratus tahun mereka memasang gambarnya di mana-mana.”

“Orang lain siapa?”

“Adiknya.”

“Adiknya siapa namanya?”

“Di kertasnya disobek.” Ysolde mengangkat bahu. “Penting?”

Nada itu wajar sekali. Ia sungguh-sungguh bertanya. Dua puluh tahun orang ini mengingat jumlah lilin dan tangan mana yang memegang boneka. Ia menyalin naskah itu sampai ke garis bawahnya. Ia sampai di sebuah sobekan yang panjangnya satu kata, menulis di pinggirnya bahwa di situ ada sobekan, lalu meneruskan ke baris berikutnya.

*Karena mereka punya nama.*

*Semua orang punya nama, Isa.*

“Tidak tahu,” kata Isaura. “Buatku iya.”

Ia melepas sarung tangannya. Ia meletakkan telapak tangannya di atas tulang itu, di tempat yang pernah disentuhnya pada umur dua puluh satu, dan yang disentuhnya lagi pada musim semi, sendirian, di sebuah balai yang kosong. Tulang itu dingin dan licin, sedikit cekung di pelipis. Dua kali ia menyapanya dengan nama orang yang membunuhnya.

Suara-suara itu mendekat. Ia merasakannya di pergelangan, di gigi, di belakang mata, empat ratus ribu benang. Semuanya diikat di sini, dan ujungnya ada di tangan orang yang duduk di seberangnya. *Ini rasanya*, pikirnya dengan mual. *Setiap ladang. Setiap musim. Ini yang dirasakannya setiap kali.*

Itu tidak buruk. Itu yang paling buruk dari semuanya. Rasanya seperti tidak akan pernah kedinginan lagi.

“Halo,” katanya kepada tulang itu. “Maaf lama sekali.”

Alis Ysolde bergerak.

“Kamu pandai menggali parit,” kata Isaura. “Anjing suka kepadamu. Kamu bergeser supaya ada tempat.” Suaranya mulai gemetar, dan ia membiarkannya. “Namamu Perrin. Perrin Velmere.”

Nyanyian itu tersandung.

Mata merah itu membelalak. Isaura belum pernah melihatnya begitu. Pada saat yang sama ia melihat betapa cepat pikiran di belakang mata itu berlari; berlari ke pondok, ke sebuah sore pada musim semi, ke seseorang yang pulang dengan karung di punggung dan bercerita sambil mencuci tangan bahwa orang gunung tidak mau menerima janji dari nama yang palsu. Ysolde mendengarnya waktu itu, dan menguap. Tangan kakaknya melesat ke depan. Jari-jarinya mencengkeram pergelangan Isaura dan menarik, dan ia kuat. Isaura menekan telapaknya sampai tulang itu berderit.

“Orang bersumpah di atasmu dan memanggilmu Orrin,” katanya, cepat sekarang, “dan semua yang diucapkan kepadamu dengan nama itu bohong, dan yang kuucapkan juga. Aku memungutnya lagi. Aku tidak mau.”

“*Isa*—”

“Tidak ada yang bernapas di Nythoria yang menjadi milikku.”

Ia mengatakannya dengan suara biasa. Suara itu tidak bergema, dan bumi tidak bergerak. Hanya ada sebuah bunyi, dekat sekali, di bawah telapaknya, bunyi benang yang putus. Lalu satu lagi. Lalu semuanya sekaligus, dan ia terdorong ke belakang seperti kalau tali tambatan dilepas dan perahunya baru sadar bahwa ada arus.

Napas yang besar itu pergi. Ia mendengarnya pergi, ke bawah, ke lembah-lembah, setiap orang mengambil miliknya sendiri. Di sebuah gang di Aurelyth seorang tukang roti menggeliat dalam tidurnya. Atau Isaura mengarangnya; ia tidak akan pernah tahu.

Nyanyian itu menipis, dari ribuan menjadi ratusan, dan dari ratusan menjadi sesuatu yang hampir tidak terdengar, sebuah bisik di dalam batu, tiga belas suara dan yang sesudahnya, orang-orang yang tidak bisa pulang karena sudah habis dipakai. Di sepanjang dinding gua lilin-lilin itu berdiri tegak. Untuk pertama kali malam itu mereka hanya lilin.

Kemudian semuanya rebah lagi. Tetapi tidak serendah tadi.

* * *

Ysolde menarik tangannya kembali. Ia melihat telapaknya, bagian depan, bagian belakang.

Ia pucat sampai ke bibir. Selama beberapa saat ia tidak bersuara sama sekali, dan di antara para pemuja seseorang mulai merintih pelan-pelan, sebab orang yang berbulan-bulan merasakan matahari di punggungnya akan tahu kalau matahari itu diambil.

“Semuanya,” katanya. “Kamu membuang *semuanya*. Dari hulu sampai pesisir. Kamu tahu apa yang bisa kubuat dengan itu?”

“Aku sudah melihat apa yang kamu buat.”

“Tidak akan ada lagi yang kelaparan. Tidak satu orang pun. Selamanya.”

“Iya,” kata Isaura. “Cuma yang dipakai membayarnya.”

Mereka bertatapan di atas anak yang dulu dipanggil Orrin itu. Ada marah di wajah Ysolde, murni dan putih, dan Isaura menunggu apa yang akan datang di belakangnya. Yang datang bukan yang ia duga. Bahu kakaknya turun. Ia menghela napas lewat hidung. Dan pelan-pelan, mula-mula di sudut yang kiri, ia tersenyum.

“Kamu mendapatkannya dari nenek roti itu,” katanya. “Kamu pulang dan menceritakannya di depan hidungku, dan aku sedang memikirkan ragi.”

Ia menggeleng-geleng. Benar-benar ada bangga di suaranya. Bangga itu tidak dibuat-buat, dan tidak mengubah apa pun. “Bagus, Isa. Kejam sekali. Tidak ada yang pernah merampokku sebesar itu.”

Ia mengambil tengkorak itu dengan dua tangan dan menaruhnya di pinggir kain, di sebelah sarung tangan Isaura, seperti orang menyingkirkan piring yang sudah selesai dipakai. “Sayangnya, ritual ini tidak memerlukan mereka. Itu cuma perabot. Dia cuma memerlukan satu orang yang kusayangi.”

Ia menepuk pangkuannya.

“Kemari,” katanya.

Isaura sudah tahu. Ia mengetahuinya sejak di dapur istana, dengan air di panci yang mulai berbunyi; sejak Odile Marsh menaruh jari di atas baris itu, *keduanya harus mau*.

Pada saat itulah ia mengerti bahwa tidak ada pasukan yang bisa ia bawa. Tidak ada tipu daya. Pintu ini hanya bisa ditutup dari sisi yang sebelah sana, oleh orang yang membukanya. Kakaknya tidak pernah melakukan apa pun karena dipaksa, dan tidak pernah melakukan apa pun karena diminta. Ysolde harus sampai di sana sendiri. Yang bisa dilakukan Isaura hanyalah memastikan bahwa ketika Ysolde sampai, ada seseorang di pangkuannya.

*Dia menyanyikan bait yang tidak ada*, kata ibunya. *Kamu jangan memercayai apa-apa dari situ, Isa. Janji.*

Isaura tidak berjanji. Ia hanya punya itu. Dua baris yang tidak berguna bagi siapa pun, dua puluh tahun yang lalu, dinyanyikan oleh seseorang yang seharusnya sudah selesai. Sebuah lagu yang panjangnya satu bait lebih daripada yang diperlukan. Mungkin kakaknya memang lupa ujungnya. Mungkin ia hanya senang bernyanyi. Atau barangkali, dengan bait terakhir sudah di ujung lidah dan adiknya hampir tidur, orang ini mencari-cari alasan untuk belum sampai, tidak menemukan satu pun, lalu mengarangnya.

Di atas batu altar itu, pada musim semi, Isaura berbaring karena sudah lama sekali ia lelah. Orang banyak berkata bahwa itu berani. Tidak ada beraninya; ia hanya menaruh barang yang berat.

Sekarang kakinya tidak mau bergerak. Ia ingin melihat apakah enam biji apel itu tumbuh. Ia ingin Wren setinggi garis di kayu. Ia ingin memecat juru masak itu untuk yang kedua belas kalinya. Ia begitu ingin hidup sampai mulutnya kering. Ia merangkak menyeberangi kain itu dengan tangan dan lutut, dan membaringkan kepalanya di pangkuan orang yang akan membunuhnya.

Pangkuan itu hangat. Lipatan rok itu mencetak pipinya. Dari sini ia melihat apa yang dulu dilihatnya pada umur lima tahun, nyala yang banyak, kuning, bergoyang. Batu di bawahnya sedikit melandai ke kiri. Tubuhnya mengenali tempat ini, dan yang paling menakutkan malam itu terjadi, yaitu bahwa tubuhnya mulai mengendur.

Tangan itu ada di rambutnya. Tangan itu tidak gemetar.

“Ada yang mau kamu katakan?” tanya Ysolde di atas kepalanya. Suaranya biasa. “Orang biasanya bilang sesuatu.”

Isaura memikirkannya. Ada banyak. Ada seluruh buku, sebutir gandum, dan seekor kuda. Kalau ia mengeluarkannya sekarang, itu akan menjadi tawar-menawar, dan Ysolde akan mendengarnya sebagai tawar-menawar. Orang ini bahkan tidak bisa dibujuk untuk mengenakan sepatu pada pagi hari.

“Lantainya dingin,” katanya.

Tangan itu berhenti.

Lama sekali tidak terdengar apa-apa. Lalu selimut ditarik dari bawah lutut seseorang, dengan jengkel, dan disusupkan ke bawah punggung Isaura. Ujungnya ditekan rapat di sekeliling kakinya.

“Dari dulu,” gumam Ysolde. “Banyak maunya.”

Dari tepi gua terdengar Wren menarik ingus. Joss sedang menghitung sesuatu, pelan sekali, untuk anak itu atau untuk dirinya sendiri. Di luar pasti masih turun salju. Isaura mencari tangan yang satu lagi, yang tidak ada di rambutnya, menemukannya di atas batu, dan memegangnya. Jari-jari itu lebih dingin daripada lantai.

Ia mendengar napas ditarik di atasnya. Di dalam batu, bisikan itu diam untuk memberi tempat.

*Tidurlah, gandum kecil*, nyanyi kakaknya, *malam belum tua*.`
},
{
  id: "b42", label: "Bab 42", title: "Satu Bait Lebih Panjang",
  scene: "assets/images/scenes/s42.webp", mood: "ritual", ambient: ["cave", "fire"], music: "box",
  text: `*Halaman ini dibiarkan kosong. Di sudutnya ada bekas jari bertepung.*

Orang selalu mengira bahwa di dalam kepala Ysolde gelap.

Itu menghina. Di dalam kepalanya ada lampu di setiap ruangan, lantainya disapu, dan segala sesuatu berada di tempat ia menaruhnya. Ia tahu di mana letak setiap hal. Kalau ada pintu yang tidak dibukanya, itu karena ia sudah tahu apa isinya, dan isinya membosankan.

*Tidurlah, gandum kecil*, nyanyinya, *malam belum tua.*

Suaranya kering. Seharusnya tadi ia minum dulu. Lagu ini harus dinyanyikan pelan dan rata, tanpa hiasan, dan setiap baris melepaskan satu simpul. Ia menyusunnya sendiri pada umur tujuh belas dari sebuah lagu ibunya dan sepotong naskah tentang domba, dan sampai sekarang ia tidak menemukan apa pun yang perlu diperbaiki.

Di pangkuannya kepala adiknya berat dan panas. Di garis kapur, dua belas lilin berdiri menunggu. Di pinggir gua Tikus sedang menatapnya dari atas bahu anak tukang roti itu dengan sepasang mata yang basah. Ysolde tidak melihat ke sana, sebab orang yang sedang bekerja tidak melihat ke penonton.

*Angin menghitung bulirmu, satu, dua.*

Baris yang kedua selalu baris Lucan.

Ia tidak keberatan mengingat Lucan. Ia hanya jengkel karena harus. Orang mestinya selesai dengan sesuatu yang sudah dibayar.

Lucan duduk di batu ini, kira-kira di tempat kaki Isa sekarang. Ia berkeringat karena berlari, dan ia bertanya, *Sakit di mana?* Ysolde menunjuk perutnya. Lucan melihat ke lilin-lilin itu, ke kapur, kemudian kepadanya, dan telinga Lucan memerah seperti kalau ia mengetahui sesuatu yang memalukan tentang orang lain. Lalu ia melepaskan rompinya dan menyelimutkannya ke bahu Ysolde. Itu bagian yang paling bodoh. Ia sudah tahu, dan kancing rompi itu pun masih dibetulkannya.

Tangannya jelek. Kukunya tidak pernah tumbuh rata lagi sejak lumbung itu, dan ada bekas luka putih di setiap ujung jarinya. Dua hari dua malam. Tangan yang satu patah, dan ia memakai tangan yang satunya. Ketika lubang itu akhirnya terbuka selebar mulut cangkir, yang masuk lebih dulu bukan cahaya, sebab di luar juga malam, melainkan jari-jari itu, licin oleh darah, meraba-raba dalam gelap. *Aku di sini*, kata Lucan. Ia mengatakannya terus. Ia selalu mengatakan hal yang sama, orang itu. Kosakatanya kecil sekali.

Mestinya itu tangan Ayah. Ysolde sudah menyiapkan wajah untuk Ayah.

Pada akhir musim panas, Ysolde turun ke kapel, membuka tutup guci, dan meminum kakaknya sampai habis, dan karena itu ia tahu juga bagian yang tidak terlihat. Orang mati menyimpan yang terakhir di paling atas.

Ia mencari marahnya. Ia yakin marah itu ada; ia memeriksanya dengan teliti, ke sudut-sudut, ke bawah, sebab tagihan itu terlalu kecil jumlahnya. Yang ada di sana hanya dingin, sebuah lampu di jendela, sup angsa, dan *dia menggigil*. Itu saja. Sampai napas yang terakhir Lucan memikirkan bahwa *adiknya* kedinginan.

Itu yang mengganggunya. Orang yang marah bisa dibantah.

*Yang jauh akan pulang, yang lapar akan makan*, nyanyinya, sedikit lebih cepat daripada seharusnya, lalu diperlambatnya lagi.

* * *

Yang pertama bukan Lucan. Orang selalu lupa bahwa ada urutannya.

Ia enam belas tahun, dan baru turun dari kereta. Ibu mengizinkannya pulang dari rawa untuk hari ulang tahunnya. Ada kue. Ada tujuh orang yang bertanya apakah di rawa ada buaya. Ia memakai sepatu yang abu-abu, yang baru. Pada malam hari ia berbaring di ranjangnya yang bertirai kuning dengan perut penuh gula, dan di atas meja di sebelahnya lampu itu menyala, seperti setiap malam sejak ia berumur sembilan.

Lalu lampu itu mati.

Barangkali angin. Barangkali pelayan yang bodoh, yang mengira minyak bisa bertahan sampai pagi. Ia duduk tegak di dalam gelap.

Itu bukan soal takut. Ysolde tidak takut pada gelap; ia pernah tinggal di sana. Hanya saja di dalam gelap ada langit-langit yang turun, pelan-pelan, ada debu yang masuk ke dalam mulut, dan jauh di atas, sangat jelas, sebab di bawah reruntuhan semua terdengar jelas, suara ayahnya mengucapkan sebuah nama. Selalu nama yang sama. Dua suku kata. Nama itu masih jatuh sampai sekarang, dan belum sampai ke dasar.

Ia mengambil lampu itu dan keluar. Lorong pun gelap. Seluruh deretan lampunya padam, sampai ke ujung. Ia berjalan menyusuri dinding dengan ujung jari, dan membuka pintu pertama yang ada orangnya.

Kamar pelayan. Dua ranjang, atas dan bawah. Anak yang di bawah sudah membuka mata.

“Aku tidak suka sendirian,” kata Ysolde kepadanya. Itu benar; ia tidak pernah suka. “Siapa yang mau menemaniku?”

Anak itu mau. Ia mau sekali. Ia turun dengan kaki telanjang, membisikkan sesuatu ke ranjang yang di atas, dan menggandeng tangan Ysolde sepanjang lorong seakan-akan ialah yang tahu jalan. Telinganya mencuat. Baunya bau panci.

Di kamar anak itu naik ke ranjang bertirai kuning dengan bunyi kagum, diberi sisa kue, dan bertanya apakah boleh bernyanyi, sebab kalau bernyanyi gelapnya jadi lebih kecil. Ysolde berkata boleh. Lagunya lagu Ibu; semua orang di istana itu bisa menyanyikannya. Anak itu menyanyikannya keras-keras dengan mulut penuh, tertinggal setengah ketukan di setiap baris tanpa menyadarinya, dan sampai di ujung dengan senang sekali.

Lalu, seperti anak-anak, ia tertidur di tengah sebuah kalimat.

Namanya pendek. Isa menyebutkannya belum lama ini, di balai, dengan suara yang sampai ke potret yang paling ujung. Ysolde mengulanginya, dan malam itu juga nama itu sudah tidak ada lagi. Bunyinya seperti sesuatu yang menetes.

Jadi gelap itu kembali. Ysolde duduk di pinggir ranjang dengan lampu di pangkuan, dan mencoba.

Ia baru mempelajarinya di rawa. Itu mantra yang paling kecil, mantra untuk anak-anak. *Apa yang mau kamu bayar?* tanya Odile Marsh setiap kali. Setetes darah. Umur satu hari. Kenangan tentang satu makan siang. Yang kecil dibayar dengan yang kecil.

Ysolde mengucapkan kata-katanya, tiba di tempat bayaran itu disebutkan, dan berhenti. Sebab kenapa? Kenapa harus dari dirinya? Hari-hari itu miliknya. Darah itu miliknya. Ia sudah sekali diberikan kepada tanah oleh orang lain, seutuhnya, tanpa ditanya, dan ia mendapatkan dirinya kembali dengan kuku. Ia tidak akan memotong-motongnya sekarang untuk sebuah *lampu*.

Ia mengucapkan mantra itu sekali lagi, dari awal sampai akhir, dan melewati bagian itu. Tidak terjadi apa-apa. Tentu saja. Langit-langit itu turun sejengkal lagi. Anak itu bernapas dengan mulut terbuka.

“Siapa,” kata Ysolde ke dalam gelap, dengan sangat jengkel, sebab kalau tidak jengkel suaranya akan pecah, “yang mematikan lampunya?”

“Siapa yang membayar?” kata seseorang.

Suara itu sopan. Itu yang diingatnya, dan yang tidak bisa dijelaskannya kepada siapa pun, sebab orang selalu mau mendengar tentang asap. Suara itu kering, pelan, dan agak lelah, seperti juru tulis yang sudah hampir pulang, yang masih akan mengerjakan permohonanmu, asalkan diisi dengan benar. Tidak ada orang di kamar itu. Ia menunggu, dan suara itu pun menunggu, tanpa mendesak. Terdengar bunyi yang sangat kecil, seperti pena diketuk-ketukkan ke tepi botol supaya tintanya tidak menetes.

Belum pernah ada yang bertanya kepadanya. Di lumbung itu tidak ada seorang pun yang berpikir untuk menanyainya.

Ysolde menoleh. Ia melihat anak itu, atau tempat dari mana napas itu datang. Ia tidak membencinya. Kelak orang akan mencarinya juga, kebencian itu, dan bertanya apakah ada suara di kepalanya yang menyuruh. Tidak ada. Hanya ada dua orang di atas ranjang dan sebuah pertanyaan, dan untuk pertama kali dalam hidupnya bukan ia yang terbaring di bawah sementara orang lain berdiri memilih. Ia mengangkat tangannya dan menunjuk.

Lampu itu menyala.

Cahayanya kuning, dan bagus, dan sampai ke setiap sudut. Langit-langit ada di tempat langit-langit. Pada tirai itu ada bordir daun-daun yang jelek. Ysolde menarik napas yang panjang sampai ke perut, dan baru sesudah itu ia melihat ke samping. Anak itu masih tidur. Mulutnya masih terbuka. Di sudutnya ada remah kue, dan remah itu tidak bergerak lagi.

“Satu,” kata suara itu, dan pena itu menggores. “Untuk sebuah lampu. Itu tidak hemat, kalau Nona izinkan. Barang curian selalu murah harganya.”

Di dinding ada bayangan seorang gadis yang duduk memegang lampu. Ysolde menurunkan lampunya. Bayangan itu menurunkannya juga, sesaat kemudian.

Suara itu memperkenalkan diri, menyebutkan namanya dengan ringkas, lalu menerangkan syarat-syaratnya, satu per satu, tanpa huruf kecil. Tiga belas nama, dan yang malam ini boleh dihitung, kalau Nona berkenan. Sesudah itu Nona boleh membayar apa pun dengan milik siapa pun, dan akan ditimbang dengan semestinya; satu orang untuk satu musim, bukan untuk satu lampu. Lalu masih ada harga yang penghabisan, dan itu diri Nona sendiri. Itu ditagih di belakang. Kalau Nona meninggal.

“Aku tidak akan meninggal,” kata Ysolde.

“Banyak yang berkata begitu,” kata suara itu tanpa menyinggung siapa pun. “Nona yakin?”

“Ya.”

“Saya wajib menanyakannya dua kali. Nona yakin?”

Kakinya dingin. Di bawah jendela seekor angsa menggerutu dalam tidurnya. Dan yang dirasakan Ysolde, dan ini juga tidak mau didengar orang, adalah lega. Lega itu begitu besar sampai ia hampir tertawa. Sejak umur sembilan ia berbaring menunggu langit-langit itu, dan sepanjang waktu ternyata hanya ini yang diperlukan. Orang cuma perlu berada di sebelah yang memilih.

“Aku yakin,” katanya.

Pagi harinya ada yang bertanya kenapa matanya merah. Penyakit rawa, katanya, dan minta dibuatkan telur.

* * *

*Kakakmu berjaga di ambang jalan.*

Di dalam lingkaran itu udara menjadi kental. Lilin yang pertama padam, tanpa asap. Lalu yang kedua. Begitulah seharusnya. Di sebelahnya tengkorak itu berkeringat, dan noda Lucan merayap di atas tulang, pelan, mencari temannya.

Sekarang bisa ia lihat. Waktu yang pertama ia tidak melihatnya; waktu yang pertama ia sembilan belas tahun, dan terburu-buru, dan ada orang tua yang berlari di jalan setapak. Kali ini ia bisa melihat jelas sampai ke dalam.

Mahkota itu tidak ada wujudnya. Karena itulah namanya demikian. Orang akan memandang ke atas dan melihatnya.

Ia akan duduk di Balai Tengkorak. Mereka akan berlutut, mereka tidak akan bangun terlalu cepat, dan tidak akan ada seorang pun di sebelah kirinya selangkah di depan. Ia tidak perlu lagi menghafal siapa yang kuat dan siapa yang bisa dibeli. Ayah-ayah akan menyuruh anaknya menundukkan kepala. Pada suatu hari semua yang sekarang hidup sudah mati, dan anak-anak mereka, dan orang akan berkata bahwa memang selalu begitu, selalu ada dia, sebelum sungai.

Dan Penagih itu akan berdiri di pagar dengan penanya, sopan, menunggu sebuah kematian yang tidak akan datang, dan Ysolde akan mengirimkan teh kepadanya.

Tidak akan ada lagi lumbung. Itu yang paling penting. Seluruh dunia akan menjadi sisi yang sebelah kiri.

Dan pagi harinya ia akan bangun.

Ia memikirkan pagi itu sambil menahan nada di kata *jalan*. Kamarnya, tentu saja dengan lampu. Tirai kuning; ia akan menyuruh orang mencari kain yang sama, dan mereka akan menemukannya, sebab mereka takut. Ia akan turun ke dapur. Ia suka dapur. Juru masak akan berlutut. Ysolde akan menyuruhnya minggir, dan memanggang sendiri.

Dan roti itu akan gosong. Rotinya selalu gosong; ada sesuatu pada tungku yang tidak pernah tunduk kepadanya, dan ia mulai menghormatinya. Ia akan mengeluarkan roti itu, hitam sampai ke dasar, menaruhnya di atas meja, dan berdiri dengan tangan di pinggang.

Dan orang akan berkata bahwa roti itu sempurna.

Semuanya. Setiap orang, setiap pagi. *Sempurna, Yang Mulia.* Mereka akan memakannya sampai habis dengan gigi berdarah, sambil memujinya. Besoknya juga. Seratus tahun lagi juga. Tidak akan ada seorang pun di seluruh dunia yang duduk di seberang meja dengan rambut acak-acakan, mengetuk-ngetuk kerak itu dengan buku jari, dan bertanya apakah ini makanan atau genting.

Ysolde menemukan bahwa ia sudah berhenti menahan nada itu. Entah sejak kapan.

*Sayang sekali*, pikirnya, dan mencoba menaruh pikiran itu di rak, di antara hal-hal yang sayang. Kue yang bantat. Gaun beludru itu. Pikiran itu tidak mau diam di sana. Ia terus jatuh ke lantai, menggelinding, dan harus dipungut lagi.

* * *

Tinggal ujungnya.

Sepuluh lilin sudah padam. Ujung itu dua baris saja. Ia bisa menyanyikannya sambil tidur. Ia sudah menyanyikannya kepada anak-anak itu dan kepada orang-orang yang lain, tidak terhitung. *Jangan takut gelap. Berikan namamu.* Orang memberikannya dengan senang. Mereka mengucapkannya sambil lalu, sebagaimana orang menyerahkan mantel kepada pelayan di pintu. Isa sudah hampir sampai ke situ. Napasnya sudah panjang. Bibirnya sudah terbuka sedikit, dan lidahnya sudah di belakang gigi, di tempat huruf yang kedua dari namanya.

Isa tidak melawan. Anak ini benar-benar datang, mengelap kakinya, mencopet seluruh kerajaan dari saku Ysolde, dan kemudian merangkak ke pangkuannya dengan sukarela. Pada rambut di pelipisnya ada sehelai yang patah dan mencuat. Rambutnya halus. Dari dulu halus, licin, tidak bisa diapa-apakan; pita apa pun melorot. Umur lima tahun ia berbau susu dan boneka. Sekarang ia berbau kuda dan tinta, dan di kulitnya ada bau cemas orang dewasa yang tidak pernah hilang. Di bawah semua itu, tidak masuk akal, baunya masih sama.

Dua puluh enam, musim dingin ini. Ysolde belum memikirkan hadiahnya.

*Kenapa itu harus dipikirkan sekarang?* tanya Ysolde kepada dirinya sendiri dengan dingin.

Tangan di atas batu itu bergerak. Tadi, ketika berbaring, anak ini mencari tangannya dan memegangnya, tanpa minta izin, dan Ysolde membiarkannya, sebab ritual itu tidak dirugikan olehnya. Sekarang jari-jari itu mengencang. Tidak keras. Anak ini hanya memastikan bahwa yang dipegangnya masih ada. Kulitnya berlubang-lubang kecil oleh kapalan pena.

Lucan juga memegangnya. Lucan memegangnya sampai selesai, dan sesudah selesai masih beberapa saat. *Tidak apa-apa*, kata Lucan. Selalu yang itu. Lucan mengampuninya sebelum diminta. Ysolde tidak pernah meminta. Pengampunan itu tergeletak saja di sana selama dua puluh tahun, di tengah lantai yang bersih, dan tidak ada yang bisa memindahkannya.

Bibir Isa bergerak.

Ini dia, pikir Ysolde. Namanya. Ia menunduk supaya bisa mendengar.

“Kamu sumbang,” gumam Isaura.

Matanya tertutup. Ia sudah tiga perempat tidur. Suaranya kental dan keningnya berkerut, seperti anak lima tahun yang bonekanya dipegang terbalik.

Dan Ysolde Velmere, yang sudah menunggu malam ini dua puluh kali, yang sudah membayar dengan lebih banyak orang daripada yang bisa ia hitung, membuka mulut untuk menyanyikan dua baris yang tersisa, dan yang keluar dua baris yang lain.

*Kalau kau bangun nanti dan aku tiada,*

*marahlah padaku, asal kau ada.*

Ia mendengarkannya dengan heran. Iramanya cocok. Entah siapa yang mengarangnya. Bait itu tidak menggerakkan apa-apa; tidak ada simpul yang terlepas, tidak ada lilin yang padam.

Bait itu sama sekali tidak ada gunanya. Dulu pun begitu. Dulu ia menyanyikannya, lalu menyanyikannya lagi dari awal, dan ia masih menyanyikannya ketika Ibu masuk. Selama dua puluh tahun Ibu bertanya kenapa, *kenapa kamu menambahnya*, dan Ysolde pura-pura tidur. Orang yang ditanyai hal bodoh lebih baik tidur. Kalau ada jawabannya, jawaban itu ada di belakang salah satu pintu yang tidak perlu dibuka, dan ia tidak akan mulai membuka pintu malam ini.

*Marahlah padaku.* Isa pandai sekali marah. Isa marah dengan sopan. Tidak ada yang lebih buruk.

*Tidurlah, gandum kecil*, ia mulai. *Jangan takut gelap.*

Lilin yang kesebelas padam.

Tinggal satu baris. Empat kata. Tinggal satu lilin, dan di bawahnya wajah yang mengerut itu. Di dalam batu semua suara menahan napas untuk mendengar.

Di ambang yang sangat tipis itu ada sesuatu yang berdiri di belakang bahunya, dengan pena yang sudah dicelupkan. Ada satu pelajaran yang dibawanya keluar dari lumbung itu. Selalu ada yang harus tinggal di bawah kayu, dan satu-satunya kesalahan ialah membiarkan orang lain yang menyebutkan namanya. Ia percaya itu. Ia masih percaya. Ia tidak menyesal, tidak untuk satu pun dari mereka; ia memeriksanya, sebentar saja, dan di sana masih kosong dan rapi.

Ia membuka mulut untuk meminta nama adiknya, dan menutupnya kembali.

Tidak ada apa-apa yang terjadi sesudah itu. Ia menunggu, dan ia masih duduk di sana dengan mulut tertutup.

*Oh*, pikirnya. *Jangan sekarang. Memalukan sekali.*

* * *

Ia marah.

Marah itu datang dari kaki, dan ia tidak menaikkan suara, sebab ia tidak pernah menaikkan suara; ia hanya duduk tegak dengan gigi terkatup sementara marah itu mengisi semua ruangannya, dan membanting pintu demi pintu. Ia marah kepada Isa karena tidur. Siapa yang *tidur*? Siapa yang masuk ke rumah jagal, mengeluh tentang lantainya, lalu tidur?

Ia marah kepada lilin yang terakhir itu, yang terlalu terang, yang menyala tepat di matanya dan membuat matanya berair. Ia marah kepada seorang gadis yang duduk di tempat ini dua puluh tahun lalu dengan kaki yang kesemutan, dan mengarang-ngarang bait. Kebodohan orang lain bisa dimaklumi.

Ia sudah punya kalimatnya. Itu yang paling mengesalkan. Kalimat itu bagus, dan sudah dipakai sejak musim semi, dan setiap kali cocok. *Aku cuma tidak mau ikut mati.* Kalau ada yang bertanya kenapa ia memutih di atas tebing itu, kenapa ia tiga malam berdebat dengan kaldu, ia tinggal mengeluarkannya. Nyawa dibayar nyawa. Orang menjaga adiknya demi lehernya sendiri. Tidak ada yang bisa membantah, dan ia pun tidak perlu.

Tetapi malam ini benang itu sudah selesai. Ia yang mengikatnya, dan ia tahu. Ikatan itu sudah berdiri di ambang, dengan mantel terpasang, tinggal melangkah ke pergelangan anak sembilan tahun di pinggir sana. Sebaris lagi, dan Isa mati, dan Ysolde akan bangkit dan mengibaskan lututnya. Tidak ada yang akan menarik dadanya. Tidak ada orang yang batuk bersamanya. Kalimat yang bagus itu tidak berlaku lagi, sudah kedaluwarsa kira-kira sejak matahari terbenam. Ysolde meraba sakunya mencari yang lain.

Yang ditemukan jarinya sebuah kancing. Siang tadi ia melepaskannya dari pita di pergelangannya, sebab benda itu terus berdetak mengenai tulang.

Tanduk, gelap, dengan guratan putih seperti bulan. Upeti. Ujung benang itu dililitkan di situ. Setiap simpul punya dua ujung, dan yang mengikat selalu menyimpan yang satu. Ysolde tidak pernah memikirkan kenapa ia melilitkannya pada kancing ini dan bukan pada sebatang paku.

Ia mengeluarkannya dan menaruhnya di telapak tangan. Di seberang gua gelang itu berdenyut merah pada pergelangan yang kecil. Tikus menangis tanpa suara. Tikus takut kepadanya. *Itu* baru. Anak itu pernah menyuruhnya mencuci tangan.

Kalau benang ini putus, selesai sudah. Ikatan itu akan kembali ke tempatnya yang lama dan diam di sana. Tidak ada lagi yang bisa memindahkannya, sebab simpul seperti ini hanya bisa dibuat satu kali untuk satu nyawa. Isa mati, ia mati, dan Penagih itu akan membuka halaman yang penghabisan.

Dan malam ini Isa akan mati. Pintu itu sudah terbuka, dan pintu yang sudah dibuka tidak bisa ditinggalkan; ia yang menggarisbawahinya. Sebelum fajar ritual itu akan mengambil darah yang dijanjikan kepadanya.

Kecuali kalau ditutup. Dan cara menutupnya ditulisnya juga, di pinggir kertas, dengan huruf yang kecil, demi kelengkapan, sebab rumah yang paling indah pun punya ruang bawah tanah.

Peti itu ada di belakangnya. Ia tidak menoleh. Dari tadi pun ia tahu persis di mana letaknya, seperti lidah tahu di mana letak gigi yang tanggal. Di dalamnya gelap. Dua puluh tahun, dan tidak ada langit-langitnya, dan tidak ada dasarnya, dan sekarang tidak akan ada orang yang berhitung.

Itulah yang ada di sebelah sana. Ia menimbangnya dengan jujur. Di sebelah sini semuanya, selamanya, dengan lampu di setiap ruangan. Di sebelah sana sebuah kotak. Anak sembilan tahun pun bisa menghitungnya.

Ia menggigit benang itu.

Rasanya besi dan air liur. Tujuh, silang, tujuh; simpulnya sendiri, bagus sekali, dan melawan. Ia menggigitnya dengan gigi belakang, tanpa keanggunan sama sekali, dengan air mata di hidungnya karena cahaya sialan itu, dan sesuatu di dalam geraham kirinya retak, dan benang itu putus.

Di pinggir gua Tikus memekik. Seutas benang yang sudah menjadi cokelat, kotor, tidak ada istimewanya, jatuh ke batu.

Dan ikatan itu pulang, menubruk dada Ysolde seperti kepala seorang anak yang berlari di lorong. Napasnya hilang. Jantungnya melompat satu ketukan, dan mendarat di atas jantung yang lain. Dug. Dug. Isa. Berat sekali. Ia lupa betapa beratnya. Selama musim gugur ia hanya menanggung separuhnya.

Lilin yang terakhir itu mulai mengecil. Di sekeliling garis kapur terdengar bunyi seperti orang menghirup, panjang, dan tidak diembuskan lagi.

“Siapa yang membayar?” tanya sebuah suara di belakang bahunya.

Suara itu masih sama sopannya. Dua puluh tiga tahun, dan ia masih menunggu orang selesai dulu. Pena itu sudah siap. Tidak ada ancaman di situ. Penagih memang harus menanyakannya, dan tentu saja ada jawabannya, selalu ada; empat puluh orang duduk di sepanjang dinding, dan tiga ratus di lereng, dan mereka akan berterima kasih. Tangan Ysolde terangkat karena kebiasaan. Telunjuknya sudah setengah terulur.

Ia melihat telunjuk itu.

Kemudian ia melipatnya kembali ke dalam kepalannya, bersama kancing itu, menaruh kepalan itu di pangkuannya, dan tidak berkata apa-apa. Ia tidak menunjuk siapa pun. Ia juga tidak menjawab. Itu bukan sebuah jawaban. Hendaknya jangan ada yang mengira itu jawaban.

Pena itu menunggu.

Ini tidak akan pernah dikatakannya kepada Isa. Ia memutuskannya dengan cepat. Pintu itu dikuncinya, dan kuncinya ditelan. Kalau ditanya, ia akan bilang lilinnya terlalu terang. Ia akan bilang tenggorokannya kering, lagu itu tidak bagus, ia lupa. Isa akan menatapnya dengan mata kuning yang besar itu, dan akan *tahu*, sebab anak itu sudah belajar terlalu banyak tahun ini. Isa akan menyimpannya dan tidak akan mengatakannya, dan itu akan tidak tertahankan. Ia bisa mendengar bagaimana Isa tidak mengatakannya. Bertahun-tahun.

Mata adiknya bergerak-gerak di bawah kelopak. Rambut yang patah itu masih mencuat di pelipis. Ysolde menjilat ibu jarinya dan menekan rambut itu sampai rata. Rambut itu mencuat lagi.

“Bangun,” katanya. “Kamu berat.”`
},
{
  id: "b43", label: "Bab 43", title: "Rotinya Jangan Sampai Gosong",
  scene: "assets/images/scenes/s43.webp", mood: "cave", ambient: ["cave", "drip"], music: "box",
  text: `*Jem Cobb, tiga tahun. Suka sup yang encer.*

Isaura membuka mata, dan ia masih ada.

Ia memeriksanya dengan hati-hati. Lantai. Selimut yang tidak persegi. Sebuah dagu dari bawah, dan di atasnya langit-langit batu yang kuning oleh cahaya. Namanya masih di dalam mulutnya, utuh, di belakang gigi. Ia menelannya kembali.

“Kamu tidur,” kata Ysolde. Ia terdengar terhina. “Aku sedang menyembelihmu, dan kamu *tidur*.”

“Kamu berhenti.”

“Tenggorokanku kering.”

Ada noda merah di sudut bibirnya, dan pada noda itu melekat sehelai benang, pendek, cokelat. Ysolde sadar bahwa Isaura melihatnya, dan menyekanya dengan punggung tangan. Di tepi gua yang jauh Joss sedang memungut sesuatu dari lantai, dengan dua jari, seperti orang memungut ekor tikus. Pergelangan kiri Wren kosong. Di kulitnya hanya ada garis putih, di tempat matahari tidak pernah sampai sejak musim semi.

Isaura memandangi garis itu. Kemudian ia mendengar bahwa tidak ada yang bernapas.

Bunyinya seperti orang menghirup di balik pintu, dan terus menghirup. Lilin terakhir di garis kapur tinggal sebutir api biru. Seorang kakek di dekat dinding membuka mulutnya dan menepuk-nepuk dadanya dengan heran. Perempuan di sebelahnya rebah ke samping dengan tenang. Lalu tiga orang lagi, lalu sebaris.

Joss jatuh bertumpu pada satu lutut. Ia menahan Wren ke badannya dengan kedua tangan, dan di atas lengannya wajah anak itu memutih, bibirnya biru.

Dari luar, dari lereng, tidak terdengar kuda, tidak terdengar orang. Tiga ratus di sana, dan delapan ratus di belakang mereka. Kemudian sampai juga giliran Isaura; sesuatu mengulurkan tangan ke dalam dadanya, tanpa marah, dan mulai menarik.

“Ritual itu menagih yang kedua,” kata Ysolde. Ia sudah berlutut, dan melihat ke lilin itu, bukan ke orang-orang. “Dia mengambil semua yang ada di dekatnya dulu. Dia tidak bisa membedakan. Orang-orang ini tidak akan cukup, dan sesudah itu kamu. Paling lambat fajar.” Ia mengusap tangannya ke rok. “Kalau kamu kutarik ke luar garis, dia berbalik kepadaku, seperti dulu. Dan kamu ikut. Jadi jangan.”

“Aku tahu cara menutupnya.”

“Aku yang *menulisnya*,” kata Ysolde.

Mereka saling memandang. Isaura tidak punya napas untuk kalimat berikutnya, dan Ysolde, rupanya, sedang mencari-cari kalimat yang lain. Ia menemukannya. Suaranya ringan dan masuk akal; ia bisa saja sedang menawarkan teh.

“Di luar banyak orang.”

“Tidak,” kata Isaura.

“Yang sudah tua-tua saja.”

“Tidak. Lagi pula tidak laku. Harus saudara.” Bintik-bintik hitam mulai berjalan di pinggir matanya. “Kamu yang menulisnya.”

“Aku cuma bertanya.” Ysolde menoleh ke belakang bahunya, ke peti itu, sangat sebentar, dan membuang muka lagi. Ada otot yang bergerak di rahangnya. “Aku cuma tidak mau ikut mati,” katanya. “Supaya jelas.”

Itu benar. Kalau Isaura mati pagi ini, Ysolde ikut mati. Itu benar sekarang. Seperempat jam yang lalu tidak. Seperempat jam yang lalu benang itu masih merah, dan ikatan itu tinggal melangkah. Isaura melihat pergelangan yang kosong di seberang gua, dan bibir yang luka itu, dan mengerti kenapa kalimat itu menjadi benar kembali, dan siapa yang membuatnya begitu, dengan giginya.

“Tadi kamu bisa,” katanya.

Ysolde tidak menjawab. Ia menjadi sangat sibuk dengan serbet.

Isaura menarik pisau dari ikat pinggangnya.

“Itu ditusukkan orang ke dadaku,” kata Ysolde. “Dua malam yang lalu.”

“Aku tahu. Maaf. Cuma ada ini.”

“Kamu tidak membawa Sabit?”

“Sabit membuka apa yang ditutup.”

Hening sebentar. “Odile membaca catatan pinggirku,” kata Ysolde.

“Keras-keras. Di dapur.”

“*Semuanya*?”

Isaura menaruh gigi-gigi pisau itu di telapak kirinya, dan memikirkan roti, dan menariknya. Sakitnya terbelah dua di tengah jalan. Di seberang kain itu Ysolde mendesis dan membuka tangan kirinya. Di sana ada garis yang sama, dan darahnya mulai keluar. Begitulah dulu, pada musim semi, ketika mereka belum punya apa-apa selain ini. Ysolde melihat garis itu. Lalu ia mengambil pisau dari tangan Isaura dan menggores telapak kanannya sendiri, sama panjang, dengan cepat dan tanpa mengalihkan mata, dan telapak kanan Isaura terbuka.

“Hemat,” kata Ysolde.

Dengan empat tangan yang basah mereka memegang tengkorak itu. Tangan yang satu mau. Tangan yang satu lagi mau. Isaura merasakannya menetap; anak kunci itu akhirnya diputar ke arah yang benar. Darah itu turun ke atas noda yang berumur dua puluh tahun, dan noda itu, yang tidak mempan garam, cuka, dan pasir, menjadi basah, melarut, dan mengalir pergi. *Pulanglah*, pikir Isaura kepadanya. Tulang di bawahnya bersih.

Napas itu dilepaskan sekaligus, di seluruh gua, dan semua orang terbatuk. Di suatu tempat di luar seekor kuda meringkik dengan marah sekali.

Lilin yang kedua belas berdiri lagi. Nyalanya kecil dan tidak bertambah, dan di bawahnya lelehan mulai turun.

“Sampai fajar,” kata Ysolde. “Itu cuma mengganjal pintunya.” Ia duduk di atas tumitnya, memandangi kedua tangannya, dan akhirnya melihat ke belakang dan tidak membuang muka lagi. Peti itu berdiri di sana, di dalam garis, dua langkah jauhnya. Ia menimbangnya dengan bibir mencibir. Kamar di penginapan pun pernah ditimbangnya begitu.

“Petinya sempit,” katanya.

“Kamu yang kebanyakan dosa,” kata Isaura.

* * *

“Ayah,” kata Wren.

Ia duduk di pangkuan Joss, sedang batuk, dan kata itu keluar bersama batuknya. Ia berhenti. Wajahnya menjadi terang oleh rasa heran. “*Ayah*,” katanya lagi, dan menyentuh bibirnya. “Itu dia! Itu katanya! Yang suka memasak sup! Dari tadi aku cari-cari, terus tidak ada, ternyata cuma *Ayah*.” Ia tertawa. “Ayah. Ayah. Pulang. Aku mau pulang. Ayah di mana?”

Adela Orsolan sudah berlari melewati tikungan yang terakhir, dengan pedang di tangan, salju di rambut, dan topi yang terlalu besar itu tergantung di punggungnya. Ia mendengarnya. Isaura melihat kalimat itu mengenai Adela, dan kaki Adela masih membawanya tiga langkah lagi. Pedangnya jatuh. Ia mengambil anak itu dari Joss, duduk di lantai, begitu saja, dan memeluknya dengan kedua lengan dan kedua kaki.

Adela tidak memendekkannya. Kelak Isaura berterima kasih kepadanya untuk itu. Ia mengatakannya di telinga Wren, dengan kata yang sebenarnya, lalu mengatakan apa yang ditanyakan Cassian paling akhir. *Dia tanya apa kau baik-baik saja. Ada yang bilang kau mendengkur, dan ngomong soal katak. Dia senang sekali, Nak.* Yang keluar dari Wren sesudah itu bukan tangisan, belum. Itu bunyi orang yang sedang turun tangga dan kakinya tidak menemukan anak tangga yang berikutnya. *Tapi aku baru bisa bilang*, katanya. *Aku baru bisa. Aku belum bilang.*

“Dia tahu,” kata Adela. “Dia tahu. Bilang saja sekarang. Bilang sebanyak-banyaknya.”

Dan Wren mengatakannya, ke dalam mantel ibunya, terus-menerus, sampai kata itu menjadi basah dan tidak ada bentuknya. Tidak ada seorang pun di dalam gua itu yang bisa melihat ke arah lain.

Kecuali satu orang. Ysolde berdiri di tepi lingkaran dengan tangan terbungkus serbet, dan memperhatikan nyala lilin.

Anak itu yang mendatanginya. Lama sesudah itu, ketika suaranya sudah habis, Wren melepaskan diri dari lengan Adela dan berjalan sendiri menyeberangi batu, dengan ingus di dagu, sampai ke garis kapur. Kali ini ia tidak menghiraukan garis itu. Ia menginjaknya.

“Itu gara-gara Kakak,” katanya.

“Iya,” kata Ysolde.

“Kakak bilang gelangnya supaya aku tidak hilang.”

“Kamu tidak hilang.”

“*Ayahku* yang hilang!” Kepalan itu mengenai perut Ysolde, lalu sekali lagi, dan Ysolde membiarkannya; ia bahkan tidak mundur. “Kakak bohong! Aku sayang sama Kakak, dan Kakak *bohong*! Aku bela Kakak terus! Aku tidak mau ngomong lagi sama Kakak. Selamanya. Aku mau marah sampai aku *besar*.”

Sesuatu bergerak di wajah kakaknya. Isaura, yang sudah belajar membaca di tempat itu dari apa yang tidak ada di sana, melihatnya datang dan melihatnya disuruh pergi.

“Marahlah,” kata Ysolde. “Yang lama. Jangan sampai lupa.”

Wren menyeka hidungnya. Matanya jatuh ke kepalan yang sebelah, yang serbetnya mulai memerah, dan di sela-sela jari itu kelihatan pinggir sebuah benda dari tanduk. “Itu kancingku,” katanya. “Kembalikan.”

Ysolde membuka tangannya.

Kancing itu ada di tengah telapaknya, dengan guratan putihnya, dan sepotong benang yang sudah mati. Wren melihatnya lama. Tangannya naik separuh jalan. Kemudian ia menariknya kembali, berkata dengan marah sekali, “Tidak jadi,” dan berbalik. Sesudah tiga langkah ia berbalik lagi. Ia tidak memeluk Ysolde. Ia menunjuk ke bawah.

“Kaki Kakak itu selalu dingin,” katanya. “Pakai *kaus kaki*.”

Ia pergi ke ibunya, dan menyembunyikan wajahnya di sana, dan tidak menoleh lagi.

* * *

“Yang Mulia.”

Perempuan dengan lengan yang kemerahan itu sudah merangkak sampai ke garis kapur. Rupanya ia masuk juga, di belakang Adela, ketika orang di lereng sudah bisa bernapas. Bukan Isaura yang dipanggilnya. Dahinya menyentuh batu di depan sepatu abu-abu itu. Di belakangnya empat puluh orang yang lain sudah bangkit dan berlutut dengan bingung. Mereka melihat sekeliling, dan tidak mengenali tempat itu.

“Jangan pergi sendirian,” katanya. “Saya dengar. Yang Mulia mau masuk ke situ. Biar saya ikut. Saya tidak makan tempat. Saya tidak punya siapa-siapa lagi, cuma Yang Mulia, saya bisa jaga lampunya, saya bisa—” Suaranya pecah. “Mawar Abu yang memberi kami makan.”

Ada saat ketika hal ini akan menyenangkan Ysolde. Isaura melihat kesenangan itu datang, dan tidak menemukan tempat duduk.

“Siapa namamu?” tanya Ysolde.

Perempuan itu mengangkat wajahnya. Rupanya sudah lama tidak ada yang menanyakan itu kepadanya. Wajahnya menjadi muda.

“Mabyn,” katanya. “Mabyn Cobb, Yang Mulia. Sejak musim panas. Saya yang membersihkan kemah Yang Mulia. Saya yang di Thalewick, dan yang di Dunmarrow, yang mencuci—”

“Oh,” kata Ysolde. Ia memikirkannya. Ia tidak mengejek, dan justru karena itu suaranya sampai ke dinding yang paling belakang. “Aku tidak akan ingat.”

Tidak ada yang bergerak.

Isaura melihat perempuan itu berlutut di sana, mengulang kalimat itu di dalam kepalanya, dan meraba-rabanya, mencari sisi yang bisa dipegang. Sejak musim panas ia menyerahkan ladangnya, kedua tangannya, dan enam puluh empat orang yang dicucinya dengan air hangat. Ia menaruh semuanya di pangkuan seseorang, dan sekarang ia melihat bahwa pangkuan itu tidak pernah menunduk untuk melihat apa isinya. Ia bangkit pelan-pelan, dengan satu tangan di lantai. Umurnya kira-kira empat puluh. Ia mundur, dan tersandung.

“Mabyn,” kata Isaura.

Ia membuka Buku Nama di halaman enam puluh dua, mencari barisnya, dan menarik garis di atas satu kata. Di sebelahnya, dengan huruf yang jelek karena telapaknya dibalut, ia menulis yang benar. Ia memutar buku itu supaya bisa dibaca. *Jem Cobb, tiga tahun.* “Sudah kubetulkan,” katanya.

Mabyn Cobb menaruh satu jari di atas nama itu. Jari itu merah oleh air panas dan sabun. Ia menangis dengan mulut terbuka, tanpa bunyi. Ketika sudah selesai ia melepaskan jeraminya, mencari-cari di mana harus menaruhnya, lalu melipatnya ke dalam telapak. “Saya harus bilang kepada orang-orang di Dunmarrow,” katanya, tidak kepada siapa-siapa. “Tidak ada orangnya, ya. Saya harus bilang kepada siapa?”

“Ada satu,” kata Isaura. “Dia di luar. Dia berdiri di atas karung.”

Perempuan itu mengangguk. Ia berjalan ke luar. Sesudah itu yang lain, satu per satu. Mereka tidak bicara. Ada yang membungkuk ke arah lingkaran itu karena sudah biasa, dan di tengah jalan tidak tahu kepada siapa, dan meluruskan punggungnya lagi. Dan masing-masing, sebelum pergi, mengambil lilinnya, sebab lilin itu dibawa dari rumah.

Begitulah gua itu menjadi gelap. Tidak sekaligus. Satu tonjolan batu, lalu satu celah, lalu barisan di atas goresan ayah mereka. Isaura mendengar napas di sebelahnya memendek setiap kali ada yang padam. Ia tidak menoleh. Ia menggeser kakinya di atas batu, sedikit saja, sampai sisi sepatunya menyentuh sisi sepatu yang lain.

* * *

“Duduk,” kata Isaura. “Rambutmu kusut parah.”

Ysolde duduk membelakanginya, di atas selimut. Hanya tinggal lilin yang satu itu, dan dua buah obor yang ditinggalkan Joss di dekat mulut gua sebelum ia pergi mencari air untuk Wren. Isaura tidak punya sisir. Ia mengurainya dengan jari, dari ujung, simpul demi simpul.

Rambut itu hitam, tebal, dan keras kepala. Setiap kali ia menarik, garis di telapaknya terbuka lagi, helai-helai itu menjadi agak basah, dan ia mengelapnya dengan lengan baju. Pernah ada orang lain, ibu mereka, yang duduk di sini dan melakukan ini dengan tangan yang melepuh. Sekarang ia tahu bagaimana rasanya.

“Jangan ditarik.”

“Kalau begitu jangan bergerak.”

“Kamu mengepang seperti kamu mengukir.”

“Ada titipan,” kata Isaura kepada tengkuk itu. “Dari Paman. Dia minta supaya aku tidak menulisnya. Dia minta aku mengatakannya.”

Punggung di depannya menjadi lurus.

Tiga bagian. Kiri ke atas, kanan ke atas. “Ada anak umur enam tahun,” kata Isaura, “yang takut kuda. Dia tidak mau mengaku. Dia bilang kudanya bau, dan pendapat kuda itu tentang dia tidak sopan.”

“Itu *memang* bau.”

“Pamannya menggendongnya mendekat sepanjang sore, supaya dia bisa memberi wortel. Besoknya kakaknya datang, duduk di pagar, makan apel, dan tidak bilang apa-apa. Dan anak itu berkata, *Naikkan aku.*” Isaura menarik helai yang kanan, dan merapikannya. “Kakinya gemetar sekali sampai pelananya berbunyi. Dagunya di atas. Dia diputar satu kali keliling halaman, dan dia tidak melihat ke bawah, dan tidak melihat ke depan. Dia melihat ke Lucan. Di setiap langkah.”

Ysolde tidak berkata apa-apa.

“Waktu turun dia muntah ke sepatu Paman.”

“Dia *berjanji*,” kata Ysolde dengan suara tercekik.

“Dia menepatinya. Tiga puluh tiga tahun. Aku orang yang pertama.”

Lama sekali tidak ada yang bicara. Kepangan itu bertambah panjang. Isaura tidak bisa melihat wajah kakaknya, dan ia berpikir bahwa barangkali karena itulah orang mengepang rambut orang lain dari belakang.

“Kenapa dia menyuruhmu mengatakannya?” tanya Ysolde akhirnya. Suaranya kecil dan curiga. “Apa gunanya?”

“Dia juga tidak tahu. Dia bilang, harus ada yang tahu bahwa kamu pernah melakukannya. Kamu takut, dan kamu naik.”

Ysolde mengangkat tangan dan mengusap hidungnya. Tangan itu berbalut serbet.

“Sepatunya jelek,” katanya. “Aku menolongnya.”

Isaura meminta pita itu. Ysolde mengurainya dari pergelangannya, pita tua yang dulu merupakan kerah sebuah baju, dan mengulurkannya lewat bahu tanpa menoleh. Isaura mengikat ujung kepangan itu, dan menarik simpulnya sampai kencang. Miring sedikit. Ia memikirkan apakah ia akan mengulanginya, dan ia membiarkannya.

“Sudah,” katanya. “Cantik.”

*Tujuh ratus tiga puluh dua ribu lima ratus sembilan puluh sembilan*, kata sebuah suara di dekat mereka, sangat pelan.

Ysolde membeku.

Suara itu memang ada di sana sejak tadi, barangkali; terlalu lemah untuk didengar di antara semua suara yang lain. Suara itu datang dari kayu, dari tutup yang tersandar, dari dua telapak yang hangus. Dan dari cara Ysolde menoleh, Isaura tahu bahwa kakaknya pun mendengarnya. Darah mereka berdua masih basah di atas batu. Segel itu sedang diganti, dan yang lama boleh pergi.

“Rambutmu sudah disisir?” tanya Maelis.

Ysolde membuka mulut, dan menutupnya. Ia umur berapa saja pada saat itu.

“Isa yang mengepang, Bu,” katanya.

“Coba Ibu lihat. Ah. Miring.” Tidak ada napas di dalamnya, dan suara itu tetap seperti diembuskan. “Kalian sudah makan? Jangan berkelahi. Isa, titipan Ibu masih ada?”

“Masih, Bu.”

“Bagus. Nanti kasihkan. Ibu mengantuk.” Lama. “Sampai mana tadi?”

“Sembilan puluh sembilan, Bu,” kata Ysolde.

“Enam ratus,” kata ibu mereka dengan patuh. “Enam ratus satu ….”

Mereka menunggu yang berikutnya.

Air jatuh dari langit-langit ke lekuk di batu. Di sisi dalam tutup peti itu dua bekas tangan yang hitam memudar, mula-mula jarinya, lalu telapaknya, seperti embun di kaca ketika kamarnya menghangat. Kayu di bawahnya halus. Isaura menekan mulutnya dengan pergelangan tangan. Di sebelahnya Ysolde masih memiringkan kepala, masih mendengarkan, dengan bibir sedikit terbuka. Ketika sudah lama sekali tidak ada apa-apa, bibir itu bergerak membentuk sebuah kata.

*Dua.*

* * *

Hukuman itu punya dua bagian, dan bagian yang pertama harus selesai sebelum fajar.

Isaura duduk di dalam garis dengan Buku Nama di atas lutut. Ysolde duduk di tepi peti dengan tangan di pangkuan. Isaura mulai dari anak-anak itu, sebab mereka sudah menunggu paling lama. Sesudah setiap nama ia diam, dan di dalam diam itu, di dalam batu, satu suara berhenti bernyanyi. Isaura mendengarnya pergi. Bunyinya seperti orang meniup lampu di kamar sebelah, dengan sengaja, sebab hari sudah larut dan pekerjaannya sudah selesai. *Tilda Wray. Bersiul lewat lubang gigi.* Hening. *Hob Fenner. Takut angsa.* Hening.

Lalu Dunmarrow. Lalu tukang cuci, tukang perahu, peternak lebah. Ysolde mendengarkan dengan sopan. Mula-mula ia mengikuti jari Isaura turun di halaman; sesudahnya ia mengikuti lelehan di lilin. Ia menegakkan badannya sekali. Pada halaman yang keempat puluh ia menutup mulut dengan serbetnya, dan menguap.

“Masih banyak?” tanyanya.

Ia tidak bercanda. Ia bertanya seperti orang bertanya di kereta. Matanya merah dan jernih. Di sana tidak ada kekejaman, dan tidak ada apa-apa.

Isaura berhenti membaca. Ia menatap wajah itu, dan memaksakan diri untuk melihatnya sampai selesai. Orang ini menggigit putus seluruh hidupnya untuknya, dua jam yang lalu, dan tidak mau mengakuinya. Orang ini tidak bisa menemukan di dalam dirinya satu tempat pun untuk seorang peternak lebah. Dulu Isaura mengira salah satunya pasti tidak benar. Kalau dicari cukup lama, pikirnya dulu, yang satu akan membatalkan yang lain.

Ia membalik buku itu kembali ke halaman pertama.

“Pip Holt,” katanya.

“Yang itu *sudah*,” kata Ysolde.

“Ya. Kita mulai lagi.”

“Biar saya yang membaca yang itu.”

Maren Holt berdiri di luar garis kapur, dengan kacamata berembun dan lentera di tangan. Ia melihat ke mansetnya, lalu kepada orang di tepi peti. Isaura tidak tahu sudah berapa lama juru arsip itu di sana. Maren menurunkan lenteranya ke lantai, merapikan roknya, dan melipat tangan di depan, seperti anak yang disuruh maju ke depan para koki.

“Pip Holt,” katanya. “Delapan tahun. Dia selalu terlambat setengah ketukan. Dia bilang dia tidak terlambat, kami yang buru-buru.” Suaranya kering, rata, dan tidak patah. “Dia bilang cuma sebentar.”

Semua yang masih tersisa di dalam batu itu bernyanyi satu baris. Kemudian mereka diam. Ada satu suara yang menyusul di belakang mereka, keras, sepenuh hati, dan sampai di ujungnya dengan senang sekali. Lalu yang itu pun berhenti.

Maren berdiri dengan mata terpejam.

“Di mana dia?” tanyanya.

“Di bawah taman istana,” kata Ysolde. “Di sepanjang dinding sayap timur. Semuanya di sana.” Ia memikirkannya. Rupanya ia hendak menambahkan sesuatu yang berguna. “Aku menanam bakung di atasnya. Waktu itu. Yang putih.”

Dan tahun ini, pada musim gugur, ia membuatnya mekar, di depan dua ratus orang, untuk dipuji. Tangan Maren naik ke tepi mantelnya dan memegangnya. Ia mengangguk satu kali. “Terima kasih,” kata Maren Holt, seperti orang yang menerima bukunya kembali, dan itu hal yang paling mengerikan yang diucapkan orang pada malam itu.

Ia tidak pergi. Ia duduk di sebelah lenteranya, membetulkan kacamatanya, dan menunggu.

Isaura membaca. Kali ini dari awal sampai akhir. Suaranya hilang di Gang Tali dan kembali di Bukit Marl. Ysolde tidak menguap lagi; mungkin ia belajar, mungkin ia hanya tidak mau mendengar yang seribu itu untuk ketiga kalinya. Anselm Vey. Oswin Dray. Garret Lowe, yang bohong kepada Raja soal burung.

Ketika ia sampai kepada Cassian Velmere, yang menghabiskan teh yang tidak enak, di dekat mulut gua seseorang mengeluarkan bunyi, dan orang yang lain berkata, *Ssh, Nak, aku ada.* Satu demi satu lampu itu ditiup. Batu itu semakin sepi, semakin luas.

Yang terakhir ada di halaman tersendiri.

“Lucan Velmere,” kata Isaura. “Putra mahkota, dua puluh dua tahun. Berisik kalau makan. Dia datang kalau dipanggil.”

Ia mengangkat matanya. Ysolde duduk tegak sekali. Ia tidak menguap, dan tidak melihat ke lilin. Ia melihat ke lantai, ke suatu tempat di atas batu, kira-kira sejauh lengan dari ujung sepatunya, dan bahunya bergerak sedikit, seperti orang yang merasakan ada rompi disampirkan di sana.

“Iya,” katanya sesudah beberapa saat. “Dia memang begitu.”

Lalu sepi. Seharusnya sepi. Isaura sudah menutup bukunya ketika ia mendengarnya, jauh di dalam, satu suara, tinggi dan kecil. Suara itu bernyanyi sendirian, dengan rapi, dan sampai ke ujung bait dan mulai lagi. Tidak ada yang bisa menyuruhnya berhenti. Tidak ada yang tahu bagaimana memanggilnya.

“Yang ketiga belas,” bisik Maren.

“Siapa dia?” tanya Isaura.

Ysolde mendengarkan. Ia benar-benar mendengarkan, dengan kepala miring. “Rambutnya dikepang,” katanya. Itu yang ia punya. “Aku tidak tahu, Isa. Aku tidak menanyakannya.”

* * *

Garis di mulut gua sudah tidak hitam lagi.

Lilin kedua belas tinggal seujung kuku. Ysolde berdiri. Ia meluruskan roknya, mengangkat dagu, dan berjalan dua langkah itu. Ketika kakinya sampai di tepi peti ia melihat ke bawah, dan berhenti.

Tidak ada apa-apa di dalamnya. Hanya kain alas dengan lekuk-lekuknya, dan di bawah kepala, di tempat cahaya tidak sampai, gelap. Gelap itu tidak besar. Lebarnya selebar sebuah pintu. Isaura melihat tangan kakaknya menyentuh kayu itu. Buku jarinya terangkat sedikit, dan tidak mengetuk.

Ysolde tidak akan meminta apa-apa. Isaura tahu itu. Ia akan berdiri di sana sampai matahari terbit, dan sampai mereka berdua mati, sebelum meminta.

“Tunggu,” kata Isaura. “Ini belum selesai.”

Ia mengangkat kain alas itu, dengan kedua lekukannya, menggulungnya, dan menyingkirkannya. Kain itu tidak akan dipakai. Tidak akan ada garam, madu, dan doa itu; tidak ada orang mati di sini. Ia membentangkan selimut Wren yang tidak persegi. Di sebelah kiri, tempat ukiran gandum itu menonjol, ia menaruh selendangnya sendiri, dilipat empat, dan menekannya dengan telapak untuk memastikan bahwa cukup tebal. Kemudian ia membuka Buku Nama di antara dua halaman yang belum terpakai.

“Ibu menitipkan ini,” katanya. “Kamu tidak mau mendengarnya waktu itu. Sekarang kamu harus.”

Butir itu kecil sekali di atas telapak yang dibalut. Kelabu oleh umur, gemuk, dan utuh. Ysolde melihatnya, dan darah pergi dari wajahnya.

“Itu bayaran untuk tanah,” kata Isaura, “supaya tanah mengambil anaknya. Ibu mengambilnya dari karung yang paling baik. Dia menyuruh mereka berbalik. Dan dia tidak menaruhnya. Dia mengepalnya sampai masuk ke dalam lepuhnya, supaya Ayah tidak lihat.” Ia menarik napas. “Katanya begini. *Aku tidak menyerahkanmu.*”

Nyala yang kecil itu goyah.

Dua puluh tahun, di dalam gelap, bahu melawan bahu. Orang ini tahu bahwa butir itu tidak ada, dan tidak pernah bertanya. Ia hanya sekali menyebutnya, sambil lalu, dengan mulut penuh kerak roti. *Ibu sendiri tidak mau tanah menerimaku.* Isaura melihat kalimat itu diambil dari raknya, dibalik, dan dilihat bagian bawahnya. Ysolde menelan. Ia mengulurkan dua jari, menjepit butir itu dari telapak Isaura, menimbangnya, dan melihatnya dari dekat.

“Ibu memang pelit,” katanya.

Suaranya tidak keruan. Ia tidak mengembalikan gandum itu. Ia memasukkannya ke dalam saku, bersama kancing itu, dan menepuk saku itu dari luar.

“Satu lagi,” kata Isaura.

Lilin itu baru beberapa hari tersimpan di dalam mantel, atau sudah dua puluh tahun menunggu, tergantung dari siapa yang menghitung. Lilin lebah, setinggi sejengkal. Sumbunya putih. Ysolde mengenalinya. Tentu saja, ia yang menyenggolnya sampai berguling pada malam ketika ia bangun. Tetapi sekarang ia melihat sumbunya, dan melihat kepada Isaura.

“Ibu takut mereka melihat cahayanya,” kata Isaura. “Dia tidak pernah memaafkan dirinya soal ini. Jadi ini yang akan kita lakukan. Tutupnya ada retakannya. Dulu kamu yang membuatnya, kurasa, dengan mendorong. Lilinnya kuselipkan di situ. Di dalam sana waktu hampir tidak berjalan, jadi satu cukup untuk setahun; aku sudah bertanya kepada Odile. Dan tahun depan aku datang membawa yang baru.”

“Setiap tahun,” kata Ysolde.

“Setiap tahun,” ulang Isaura.

“Kakimu nanti beku. Kamu tidak pernah pakai sepatu yang benar.”

Isaura menggoreskan batu api itu. Satu goresan saja. Bunyinya kecil, apinya menggigit, dan sumbu yang sudah menunggu dua puluh tahun itu menghitam, menekuk, dan menyala. Tegak sebentar. Kemudian ia rebah, seperti semua api, ke arah Ysolde.

Ysolde menatap nyala itu tanpa bicara. Isaura memegang lilin itu di antara mereka, dan memanggilnya.

“Ysolde.”

Orang memanggil tiga kali supaya tanah tahu siapa yang datang. Isaura sudah melakukannya di atas banyak lubang. Ini bukan untuk tanah.

“*Ysolde*.”

Dulu Cassian diam di tempat ini, selama panjangnya satu nama, tiga kali, sebab nama itu tidak ada lagi.

“Ysolde Velmere,” kata Isaura.

“Aku di *depanmu*,” kata kakaknya. Bibirnya gemetar. “Aku tidak tuli.”

“Supaya kamu tahu,” kata Isaura, “kalau ada yang menunggu.”

Di luar seekor burung mencoba satu nada, dan memikirkannya lagi.

“Jadi hukumanku tetap jalan,” kata Ysolde. Ia sudah menegakkan bahunya. Lalu ia berhenti, memilih kata berikutnya dari sekian banyak yang ada, dan mengucapkannya tanpa membungkuk dan tanpa mengejek, dengan nada yang benar. “Yang Mulia?”

Tidak ada yang menyuruhnya.

“Tetap jalan,” kata Isaura.

* * *

“Siapa yang membayar?”

Pertanyaan itu datang dari samping, dari tempat yang tidak ada orangnya. Maren tidak menoleh; ia sedang mengelap kacamata. Adela tidak menoleh. Tetapi rambut di lengan Isaura berdiri, dan ia melihat bahwa Ysolde juga mendengarnya, dan sama sekali tidak terkejut.

Suara itu sopan. Itu suara paling sopan yang pernah didengarnya. Pada malam yang ketiga dari demam itu ada seseorang yang berdiri di sudut dan menunggu, dan Isaura mengira itu mimpi.

“Maaf mengganggu,” kata suara itu. “Tapi hampir pagi. Dan masih ada pos yang terbuka.”

Ysolde memandang ke arah sana. Di dinding di belakangnya bayangannya sudah lebih dulu berdiri dengan lengan setengah terangkat, dan telunjuk itu sudah menunggu untuk menunjuk; ke lentera di lantai, ke orang bertopi dengan anak di pelukannya, ke laki-laki pincang yang tidak diingat siapa-siapa. Seumur hidupnya tangan itu selalu tahu harus ke mana.

“Aku,” kata Ysolde.

Pena itu tidak menggores.

“Mohon maaf,” kata suara itu sesudah beberapa saat. Untuk pertama kali ia terdengar seperti orang yang halamannya hilang. “Nona yakin?”

“Yakin.”

“Saya wajib menanyakannya dua kali.”

“Aku ingat,” kata Ysolde. “Aku yakin. Jangan pakai muka itu. Tulis.”

“Itu harga yang penghabisan. Seharusnya ditagih sesudah Nona meninggal. Kalau Nona memberikannya sekarang, untuk … orang lain ….” Terdengar halaman dibalik, dibalik lagi, lalu jari yang menyusuri kolom sampai ke bawah. Itu lama. Isaura punya waktu untuk mendengar jantungnya, dan jantung yang satu lagi. “Tidak ada lagi yang tersisa untuk ditagih,” kata suara itu perlahan. “Sudah dua puluh tiga tahun saya menunggu, dan …. Ini jarang.” Pena itu akhirnya turun dan menulis satu kata saja. Terdengar tinta ditiup sampai kering.

“Lunas,” kata suara itu.

Buku itu ditutup. Dan tidak ada siapa-siapa lagi di sudut itu.

Di tangan Isaura nyala lilin itu bangkit dan berdiri lurus, seperti api di rumah siapa pun. Ysolde menurunkan tangannya, dan di dinding bayangan itu menurunkan tangannya juga, pada saat yang sama. Ysolde melihatnya. Ia mengangkat bahu. Bayangan itu mengangkat bahu. “Hm,” kata Ysolde, seperti menemukan bahwa pintu yang bertahun-tahun macet ternyata bisa ditutup.

Yang lunas hanya yang itu. Di batu masih ada anak yang bernyanyi. Isaura mendengarnya dan tidak melupakannya. Ia tidak akan pernah mengatakan kepada orang lain bahwa apa yang dilihatnya pagi itu menebus apa pun.

Ysolde duduk di tepi peti dan melepaskan sepatunya. Gesper yang kiri selalu macet; daunnya patah separuh. Ia menaruh sepatu itu di lantai di sebelah sepatu biru tua yang berdebu, mundur sedikit untuk melihat, lalu mendorong yang kanan dengan jari kakinya sampai rapat. Dua pasang, bertumit rapat, dengan ujung menghadap ke luar.

Maren bangkit. Ia berjalan sampai ke situ dan berdiri di atas sepatu yang abu-abu itu lama sekali. Bibirnya bergerak; ia sedang memeriksa sebuah daftar. Kemudian ia membungkuk, memegang sepatu itu pada tumitnya, dengan ujung jari saja, dan memutarnya. Sekarang ujungnya menghadap ke peti, bukan ke pintu. Ia tidak berkata apa-apa. Jauh kemudian, pada suatu sore yang biasa, ia menyebutkan kepada Isaura bahwa sejak pagi itu ia tidak pernah lagi memimpikan sepatu itu.

“Kakiku dingin,” kata Ysolde. “Tikus benar.”

Isaura melepas sepatunya sendiri. Ia mengenakan kaus kaki yang tebal, dari wol, hadiah untuk umur dua puluh. *Tidak semua tahun bisa istimewa.* Ia melepaskannya, berlutut, dan memakaikannya di kaki yang seperti es itu, yang kiri, lalu yang kanan. Di tumit yang kiri ada bekas luka berbentuk sabit kecil. Ia menarik kaus kaki itu sampai menutupinya.

“Itu *hadiahmu*,” kata Ysolde.

“Aku pinjamkan.”

Lalu Ysolde memegang tepi peti, mengangkat roknya, dan naik sendiri. Tidak ada yang membantunya, dan tidak ada yang mendorong. Ia berbaring telentang, menggeser bahunya ke atas selendang itu, dan memandang ke langit-langit gua dengan wajah orang yang akan mengajukan keluhan. Kemudian ia bergeser sedikit lagi, ke kiri, sampai di sebelahnya ada tempat. Ia melihat tempat itu. Ia kembali ke tengah.

Isaura menarik selimut sampai ke dagu kakaknya. Ia duduk di lantai yang dingin itu, dengan lilin di satu tangan, dan tangan yang lain masuk lewat tepi peti dan menemukan tangan kakaknya. Balutan bertemu balutan. Dan ia menyanyi. Suaranya hampir tidak ada; suaranya sudah habis untuk seribu orang.

*Tidurlah, gandum kecil, malam belum tua,*

*angin menghitung bulirmu, satu, dua.*

“Nadanya ketinggian,” kata Ysolde.

*Yang jauh akan pulang, yang lapar akan makan,*

*kakakmu berjaga di ambang jalan.*

Kali ini tidak ada yang mengomentarinya. Mata merah itu terbuka lebar. Ysolde mendengarkan, dan Isaura melihatnya sampai di tempat yang selama ini selalu dikelilinginya. Ujung itu kosong bagi Ysolde. Ia sudah dua puluh tahun tidak mendengar yang asli. Jari-jarinya mencengkeram.

*Tidurlah, gandum kecil, jangan takut gelap,*

*lampu kutinggalkan sampai fajar hinggap.*

Air turun dari sudut mata itu, satu garis, ke pelipis, ke dalam kepangan. Ysolde tidak menyekanya; ia mungkin tidak tahu. Pada malam yang pertama, dari dalam kayu ini, ada orang yang bertanya siapa yang mematikan lampunya. Tidak ada yang bisa menjawabnya waktu itu.

“Oh,” kata Ysolde. “Jadi begitu.”

Kelopaknya sudah berat. Ia melawannya, dengan jengkel, seperti anak yang belum mau pergi dari pesta. Ada sesuatu yang masih ingin ia katakan; Isaura melihatnya mengumpulkan kalimat itu, menolaknya, lalu mengambil yang lain. Alisnya turun. Suaranya sudah separuh jalan ke tempat lain, dan tetap saja itu perintah.

“Rotinya,” katanya, “jangan sampai gosong.”

“Iya,” kata Isaura.

Mata itu masih merah sampai yang terakhir. Lalu mata itu tertutup.

Napasnya memanjang. Sekali, dua kali. Isaura menghitungnya sampai dua puluh, masih memegang tangan itu, dan berkata kepada dirinya sendiri, *sesudah hitungan berikutnya*. Garis di luar sudah menjadi abu-abu. Ia menghitung sampai dua puluh lagi. Lalu ia menaruh tangan itu di atas selimut, yang sebelahnya di atasnya, dan bangkit.

Tutup itu berat. Joss memegang ujung yang satu tanpa disuruh, dan Adela Orsolan, yang datang tanpa sepatah kata pun dan dengan wajah basah, memegang ujung yang lain. Kayu bergeser di atas kayu. Cahaya di atas wajah itu menyempit dari selebar pintu menjadi selebar tangan, dan Isaura berhenti di sana, dan melihat. Lalu ia mendorong tutup itu sampai selesai.

Ia menekan kedua telapaknya yang berdarah ke atas ukiran gandum. Kayu itu menghangat. Terdengar bunyi kecil yang rapat, seperti jahitan yang ditarik kencang, berkeliling, dari kepala sampai ke kaki dan kembali lagi, dan ketika bunyi itu bertemu ujungnya sendiri, tidak ada lagi sambungan di antara tutup dan peti.

Di dalam garis kapur, lilin yang kedua belas padam. Asapnya naik lurus.

Retakan itu masih ada, selebar dua jari. Isaura menyelipkan lilin ibunya di sana, dan mengganjalnya dengan lelehannya sendiri. Sebagian cahayanya naik ke langit-langit. Sebagian lagi jatuh ke dalam.

Kemudian tidak ada lagi yang harus dikerjakan.

Ia duduk di lantai dengan kaki telanjang dan punggung bersandar pada kayu. Seseorang menyampirkan mantel di bahunya. Seseorang menggendong keluar seorang anak yang tertidur. Di mulut gua langit menjadi kelabu, lalu lebih pucat daripada kelabu, lalu, di atas punggung gunung yang di sebelah timur, warna yang tidak ada namanya, dan salju di seluruh lereng menerimanya. Hari pertama musim dingin. Orang-orang memanggilnya dari luar, dengan hati-hati, dan ia tidak menyahut.

Ia menunggu sampai matahari masuk dan jatuh ke atas peti itu. Lalu ia menaungi retakan itu dengan kedua tangannya, dan mendekatkan matanya. Lama ia tidak yakin. Cahaya pagi terlalu banyak. Ia menggeser telapaknya, dan menahan napas.

Di dalam sana, kecil dan kuning, masih ada yang menyala.`
},
{
  id: "b44", label: "Bab 44", title: "Halaman yang Ditulis Kembali",
  scene: "assets/images/scenes/s44.webp", mood: "snow", ambient: ["wind", "fire"], music: "theme",
  text: `*Perrin Velmere. Pandai menggali parit. Disukai anjing. Bergeser supaya ada tempat.*

“Yang ini,” kata Maren Holt, dan menaruh ujung penanya di bawah sebuah kalimat, “tidak benar.”

Isaura membacanya lagi. Di Rumah Tinta ketiga lampu menyala, padahal baru lewat tengah hari; sejak musim dingin datang, salju menutupi separuh jendela. Buku Silsilah terbuka di antara mereka. Di dekat jilidannya, di tempat selembar kertas pernah dipotong dengan penggaris, Maren sudah menjahitkan selembar yang baru. Kertasnya lebih putih daripada yang lain. Itu akan selalu kelihatan. Isaura yang memintanya begitu.

*Ysolde Velmere*, bunyinya, *anak kedua Halvard dan Maelis. Lahir awal musim gugur 373. Namanya dibakar pada tahun 392 atas perintah ayahnya, dan ditulis kembali pada tahun 412 oleh adiknya.*

Sesudah itu yang lain, sebaris demi sebaris. Tiga belas anak dari dapur istana, dengan nama mereka, dan yang ketiga belas dengan sebuah tempat yang kosong. Lucan. Puri Thalewick. Dunmarrow. Isaura memakai kata yang sebenarnya, dan ia tidak meletakkan yang paling berat di tengah, tempat mata orang sudah mulai lelah.

Tangannya kram. Ini lembar yang keempat; tiga yang pertama sudah masuk ke tungku.

Kalimat yang ditunjuk Maren ada di tengah halaman. *Pada umur enam belas tahun ia didatangi Penagih, yang menawarinya sebuah perjanjian.*

“Itu memang terjadi,” kata Isaura.

“Ya. Tapi di sini ia yang didatangi, dan Penagih yang menawari. Orang yang membacanya seratus tahun lagi akan mengira ada anak yang lewat di jalan dan digigit anjing.” Maren mendorong kacamatanya naik. Di mansetnya sudah tidak ada tulisan; sekarang ada bukunya. “Kakak Yang Mulia sendiri yang bilang begitu kepada ibunya. *Dia cuma bertanya. Aku yang menunjuk.* Kakakmu yang menunjuk.”

Itu pertama kalinya Maren Holt memanggilnya kamu. Ia tampaknya tidak menyadarinya.

Isaura melihat kalimat itu. Kalimat itu bagus. Ia menulisnya pada lembar yang pertama. Pada lembar yang kedua dan yang ketiga ia memindahkannya, mengubah letak komanya, dan tidak pernah bertanya kepada dirinya sendiri kenapa ia begitu menyayanginya. Ia mencelupkan penanya. Ia mencoretnya sendiri, satu garis, supaya masih bisa dibaca apa yang tadinya ingin ia katakan. Di atasnya ia menulis: *Pada umur enam belas tahun ia membayar sebuah lampu dengan nyawa Pip Holt.*

Maren membacanya sampai titik. Ia mengangguk, melepas kacamatanya, dan membersihkannya lama sekali.

Kemudian yang lain. Buku itu penuh dengan demam. *Lucan Velmere*, wabah; ia menarik garis, dan menulis di sebelahnya. *Maelis dari Wangsa Tarne*, duka; dan yang ini memerlukan tiga baris, sebab orang harus tahu berapa lama.

Di halaman pamannya ia menulis tentang empat tahun, sebuah surat yang dibuka, dan ribuan orang yang mati selama itu. Di bawahnya, dengan tinta yang sama, ia menulis tentang jahitan di bahu itu dan siapa yang diselamatkannya. Tidak ada kata *tetapi* di antara keduanya. Ia mencobanya dengan *tetapi*, dan dengan *meskipun*. Akhirnya ia hanya menaruh titik.

Yang paling lama halaman seratus delapan, halaman ayahnya.

Hari sudah gelap ketika ia selesai. Yang ditulisnya hanya empat kalimat. Bahwa Halvard Velmere memilih satu anak di sebuah lumbung, dan tidak pernah kembali untuk meminta maaf kepada yang lain. Bahwa ia membakar nama putrinya dan membohongi seluruh negeri. Bahwa ia memberi makan segel itu dengan darahnya selama lima belas tahun, karena takut, sampai ia mati. Bahwa ia menangis dan tidak tahu kenapa.

“Apa itu perlu?” tanya Maren. “Yang terakhir.”

“Tidak tahu,” kata Isaura. “Tapi itu benar.”

Maren memikirkannya, dan membiarkannya.

* * *

Musim dingin itu menjadi musim untuk memindahkan orang-orang mati.

Mereka mulai di Sicklemere, dalam perjalanan turun dari gunung, di sebelah tembok biara, di atas gundukan yang masih baru. Waktu itu Cassian dikuburkan dengan tergesa-gesa, dan tidak ada yang memanggil, sebab anaknya belum tahu. Sekarang anaknya berdiri di salju dengan topi yang ditarik sampai ke telinga. Isaura sudah menerangkan bagaimana caranya. Tiga kali, keras-keras. Nama yang lengkap, supaya tanah tidak salah menyambut.

“Itu kan bukan namanya,” kata Wren. “Namanya buatku bukan itu.”

Tidak ada seorang pun di sana yang mau berdebat tentang hukum. Wren mengepalkan kedua tangan. “*Ayah!*” serunya kepada gundukan itu, dan lereng mengembalikannya. “*Ayah!*” Yang ketiga pecah, dan ia mengulangnya dari awal, supaya hitungannya benar.

Sesudah itu, di jalan turun, Emeric Thale menghentikan keledainya di depan keledai Wren. Isaura cukup dekat untuk mendengar. Ia sudah menawarkan diri untuk mengatakannya; begitu juga Adela. Anak laki-laki itu menggeleng kepada mereka berdua.

“Aku yang menusuk,” kata Emeric. “Pisau itu. Aku menusuk dia, dan yang kena ayahmu. Aku tidak tahu. Tapi aku yang mendorong.”

Wren memandangnya. Lama sekali anak yang tidak pernah berhenti bicara itu hanya memandangnya, dengan mulut terkatup. Kemudian ia memutar keledainya, pergi ke depan, ke sebelah ibunya, dan sepanjang hari itu tidak menoleh ke belakang. Emeric makan malam sendirian. Ia tampak seperti orang yang sudah menerima apa yang dipesannya.

Pagi harinya Emeric sedang mengikat tali pelana ketika seseorang berdiri di sebelahnya. Wren menarik tangan Emeric, membukanya dengan paksa, dan menaruh sebuah kancing di sana. Kancing itu dari kuningan, dengan gambar jangkar. Yang paling bagus nomor dua. “Itu bukan karena aku sudah tidak marah,” katanya, dan pergi.

Kemudian taman istana. Mereka menunggu salju berhenti. Maren tidak mengizinkan siapa pun memakai cangkul di sana. Mereka menggali di sepanjang dinding sayap timur dengan sekop kecil dan dengan tangan, di bawah batang bakung yang sudah hitam oleh embun beku. Ada juru masak, ada penjaga, ada Tobin Reeve, yang sudah berminggu-minggu menggali di Ladang Hollin dan sekarang pandai sekali melakukannya dengan lembut. Mereka menemukan semuanya. Anak-anak itu tidak menua. Orang melihat, sekali, dan sesudah itu bicara tentang hal lain.

Tiga belas peti yang pendek, garam, minyak, dan madu. Tiga belas butir gandum yang baik. Abu di dahi. Beberapa orang tua dari anak-anak itu masih hidup. Mereka datang dari jauh, dan berdiri dengan canggung di antara para bangsawan sambil memegang tepi topi mereka. Maren memanggil adiknya sendiri. Ia melakukannya dengan suara arsip, yang tidak pernah mengganggu orang yang sedang membaca. “Pip Holt,” katanya. “Pip Holt. *Pip.*” Sesudah yang ketiga ia masih menunggu sebentar, setengah ketukan, dan orang-orang yang mengenalnya menunggu bersamanya.

Pada nisan yang paling ujung tidak ada apa-apa. Tukang batu itu bertanya apakah ia harus menulis *tidak dikenal*. Tidak, kata Isaura. Sisakan saja tempatnya.

Dan di makam keluarga, di bawah kapel, ada sebuah guci yang kosong dan sebuah peti yang kosong. Isaura dulu mencium guci itu, dan setiap tahun menaruh bunga di atas peti itu. Tidak ada yang bisa dimandikan. Ia berdiri di antara keduanya dengan Buku Silsilah di tangan dan memanggil mereka, masing-masing tiga kali, kakaknya, lalu ibunya. Tidak ada yang menjawab, dan memang begitulah seharusnya. Untuk pertama kali ada orang yang mengatakan kebenaran di ruangan itu. Lilin di dinding berdiri lurus.

Dari barat datang surat, dengan huruf yang ekornya melingkar. Mereka menemukan Ayah dan Linnet di kebun, tulis Emeric, di bawah pohon persik. Ia sudah memanggil mereka, masing-masing tiga kali. Kursi Linnet ia bawa pulang; bolehkah kursi itu ditaruh di Rumah Tinta? Maren bilang ia boleh belajar di sana kalau tidak menjatuhkan apa-apa. Ia belum pernah menjatuhkan apa-apa.

Dari Dunmarrow tidak ada surat, sebab Sella Marrin tidak suka kertas. Seorang tukang perahu yang membawa kabarnya. Gigi-gigi itu dikuburkan bersama pemiliknya, sejauh yang bisa dicocokkan orang; ada seorang perempuan yang dikirim Dewan untuk membantunya, dengan lengan merah, yang dulu mencuci mereka dan masih ingat siapa berbaring di sebelah siapa. Mereka tidak saling bicara, kata tukang perahu itu. Mereka hanya menggali.

Dan pada hari yang terakhir Sella berdiri di alun-alun dan memanggil enam puluh empat nama, masing-masing tiga kali. Baru malam hari ia selesai. Orang-orang dari sebelas desa berdiri di salju, dan tidak ada yang pulang.

* * *

“Jadi kalau dia mati,” kata Hesper Lorne, “kamu mati.”

“Ya.”

“Dan kamu baru mengatakannya *sekarang*.”

“Tadi kamu menuntut petinya dibakar,” kata Isaura. “Kupikir sebaiknya kalian tahu apa yang ikut terbakar.”

Dewan Lumbung bersidang di Balai Tengkorak, sebab tidak ada ruangan lain yang cukup besar untuk semua orang yang ingin melihat. Tiang di ujung balai itu kosong. Isaura berdiri di bawahnya dengan rok yang sudah ditisik. Di atas meja di depan dua belas orang itu ia sudah menaruh sebuah kotak berisi mahkota Lucan. Cap kerajaan sudah lebih dulu ada di sana, sejak ia berangkat ke gunung. Tidak ada lagi yang bisa ia serahkan.

Sidang itu berlangsung sembilan hari.

Isaura menjawab semuanya. Kadang-kadang ia sudah tidak ingat apa yang sedang dibelanya, dan sering kali memang ia tidak membela apa-apa.

Ia mau mengumumkannya kepada rakyat, katanya, tentang ikatan itu; ia sudah berkata di atas gunung bahwa masih ada satu hal, dan orang akan menanyakannya. Laki-laki dari wangsa Vance berkata bahwa itu gagasan yang bagus, dan dalam seminggu seorang janda dari Gang Tali akan berjalan ke istana dengan pisau dapur, untuk membunuh yang di dalam peti dengan cara yang paling mudah dijangkau. Tidak ada yang tertawa.

Mereka menundanya. Mereka menyimpan catatannya di Rumah Tinta, dengan segel, dan dengan tanggal kapan segel itu harus dibuka. Kepada orang yang bertanya Isaura hanya boleh menjawab bahwa hal itu ada, bahwa sudah tertulis, dan kapan mereka boleh membacanya. Ia menjawab begitu berkali-kali pada musim dingin itu, dan tidak sekali pun ia berkata bahwa itu bukan apa-apa.

Dan karena seorang ratu yang nyawanya diikat pada sebuah peti adalah ratu yang bisa dicekik siapa saja yang tahu jalan ke gua, mereka memutuskan bahwa apa pun yang terjadi dengan mahkota itu, orang yang memakainya tidak boleh lagi menandatangani sesuatu sendirian. Hukuman mati, tidak. Pajak, tidak. Perang, tidak. Isaura berkata bahwa itu seharusnya sudah dilakukan orang sejak zaman Orrin.

Tentang nama yang dikembalikan itu mereka berdebat dua hari. Akhirnya Hesper sendiri yang mendiktekan bunyinya kepada Piers Amory. *Ysolde Velmere adalah putri Raja Halvard, dan itu tidak dapat dihapus oleh siapa pun. Orang yang membunuh pewaris takhta tidak mewarisinya.* Dua kalimat. Lima belas tahun Dewan ini duduk satu meja dengan laki-laki yang pipinya sering basah, dan baru pada hari itu mereka tahu ada yang harus diputuskan.

Kepala penjaga penjara mendapat pembela. Bartram Voss memprotesnya sampai suaranya habis. Selama ini ia mendorong orang ke tali tanpa pembela, katanya, dan pekerjaannya sah.

Perempuan muda yang menuangkan akar kelam ke dalam bilik keempat bernama Sable Dunning. Ia melakukannya karena diminta dengan ramah. Ada saksi, ada tiga puluh satu keluarga di bangku-bangku itu, dan ada yang berteriak menuntut tali.

Isaura meminta izin bicara, sebagai saksi, dan bukan sebagai apa pun yang lain. Ia berkata bahwa ia sudah pernah memberikan tali kepada orang banyak, dan menandatanganinya sambil berdiri. Kedua orang itu dijatuhi hukuman menggali. Mereka akan menggali di ladang-ladang itu sampai tidak ada lagi yang putih di dalam tanah, dan sesudah itu mereka akan menggali parit.

Mabyn Cobb berdiri sebelum ada yang memanggil namanya. Puri Thalewick, katanya, dan Dunmarrow. Ia yang mencuci mereka. Tidak ada saksi yang menyebutnya, sebab saksinya tinggal dua orang anak. Yang satu masih di barat, dan yang satu lagi duduk di bangku yang paling belakang dengan sepotong roti di pangkuan.

“Saya minta tali,” kata Mabyn.

“Tidak,” kata Sella Marrin. Ia bahkan tidak berdiri. “Suruh dia ke tempatku. Dia masih ingat siapa di sebelah siapa. Aku tidak.”

Itu pun ditulis Piers Amory sebagai hukuman, dan tidak ada yang tahu kata lain untuknya.

Dan gandumnya. Itu hari yang paling panjang. Orang Dewan bukan orang jahat, dan mereka sudah menghitung karung. Ladang Hollin, dan Lorne, dan separuh lembah; kalau semua itu dikembalikan ke tanah, yang tersisa di dua lumbung hanya cukup sampai akhir bulan kedua, dengan jatah segenggam.

Lebih dari satu orang yang berkata, dengan suara rendah, bahwa rakyat tidak perlu diberi tahu. Isaura tidak menjawab mereka. Hesper Lorne yang menjawab. Ia bangkit, berjalan dengan tongkatnya ke meja kecil di sudut, mengambil sebutir benda putih yang ada di sana sejak akhir musim gugur, dan menaruhnya di depan orang yang terakhir bicara.

“Suapkan kepada saya,” katanya. “Saya mau lihat.”

Maka gandum itu dibajak masuk, di bawah salju. Tidak dimakan, dan tidak dijual kepada orang yang tidak tahu. Untuk menggantinya ada kapal.

Ilario Venn datang dengan sarung tangan yang baru. Ia melihat meja itu, melihat ratu yang tidak memakai mahkota, dan melakukan perhitungan di balik senyumnya. Ia bisa menuntut lebih. Mungkin ia teringat sebuah sarapan. Dewan menyerahkan Graywick kepadanya, dengan dermaganya, mercusuarnya, dan semua beanya. Tavrin menghapus enam ribu karung dan mengirimkan tiga ribu lagi sebelum laut membeku. “Pelabuhan yang bagus,” kata Isaura kepadanya. Seumur hidupnya itu milik mahkota. “Anginnya dari barat laut. Kamu harus memperbaiki tanggulnya.”

“Dan kakak Yang Mulia?” tanya Ilario Venn dengan sangat hati-hati. “Yang mengganti popok?”

“Sedang tidur,” kata Isaura.

Pada hari yang kedelapan mereka membubarkan Ordo Sabit. Bruder Ansgar sendiri yang membacakan surat pembubarannya. Ia tidak setuju, ia mengatakannya, dan ia tetap membacakan surat itu sampai selesai, sebab ia bukan orang yang membiarkan orang lain mengerjakan hal yang tidak enak. Sicklemere akan menjadi lumbung.

Di tangga Lumbung Agung, di depan siapa saja yang mau datang, Piers Amory membacakan Hukum Panen dengan kedua barisnya. Orang-orang mendengar yang pertama dengan bibir bergerak, seperti lagu lama. Kemudian ia membacakan yang kedua, yang tentang pewaris.

Isaura berdiri di antara mereka. Di sebelahnya seorang kakek berhenti menggerakkan bibir. Isaura melihat orang tua itu menghitung mundur, tahun 318, tahun 207, tiga kepala di buku pelajaran, sampai di sebuah altar pada musim semi yang lalu, dan seorang anak dengan tas berisi kancing.

Tidak semua orang datang untuk mendengar. Vance menutup jembatannya pada malam itu juga. Dua wilayah lembah di hulu mengirim surat bahwa mereka tidak akan membayar pajak kepada pembunuh, dan tidak menyebutkan pembunuh yang mana. Isaura membacanya di depan Dewan dari awal sampai akhir. Tidak ada kesalahan di dalamnya yang bisa ia tunjuk.

* * *

Pintunya biru, yang kedua dari sumur.

Isaura berjalan ke sana sendirian. Kudanya, kuda sewaan, ia tinggalkan di ujung jalan bersama penjaga yang disuruh Dewan ikut dengannya. Penjaga itu Rendal Croy. Pada hari ketiga sidang laki-laki itu kembali dan meminta pekerjaannya lagi, dari Dewan, katanya, bukan dari Isaura, dan ikat lengannya yang baru tidak bergambar apa-apa. Sepanjang jalan ia berkuda selangkah di belakang. Ia rupanya belum memutuskan harus memanggil Isaura dengan sebutan apa, jadi ia tidak memanggilnya.

Di halaman ada tali jemuran dengan sehelai kemeja yang kaku oleh dingin, kemeja laki-laki, kurus. Isaura mengetuk.

Wenna Vey mendengarkannya berdiri. Perempuan itu pendek. Tangan kirinya bengkak oleh encok, dan ia memegangnya dengan tangan kanan sepanjang waktu. Matanya cokelat. Di belakangnya, di meja yang penuh kain, duduk seorang gadis dengan jarum di mulut.

Isaura mengatakannya. Ia tidak membawa hadiah; ia sudah belajar dari seorang anak laki-laki tentang selimut. Ia mengatakan bahwa ada sebelas permohonan yang ditahan orang dan tidak pernah ditanyakannya. Ia mengatakan bahwa surat keempat baru sampai kepadanya berbulan-bulan sesudahnya, dan bahwa isinya benar, dari baris pertama sampai baris terakhir. Ia mengatakan siapa yang dilihat Anselm di jendela pada sidang itu, siapa yang diancamkan kepadanya, dan dengan demikian untuk siapa anak itu diam. Itu bagian yang tidak bisa dihindarinya. Ia melihat kalimat itu masuk ke wajah gadis itu.

“Aku?” kata Rose Vey. Jarum itu jatuh. “Dia diam karena *aku*?”

“Karena aku tidak bertanya dengan benar,” kata Isaura. “Kamu tidak berbuat apa-apa.”

“Dia menulis kepada kami,” kata Wenna Vey. “Waktu itu. Dia bilang ada hal penting yang mau dia tunjukkan kepada Yang Mulia. Dia mencuci kemejanya dua kali.” Ia melihat ke luar, ke jemuran itu. “Saya masih mencucinya. Saya tidak tahu kenapa.”

Hukuman untuk Isaura dibuat oleh Dewan, dan Hesper menawarkan supaya keluarga itu tidak perlu hadir. Wenna Vey hadir. Ia memakai kerudung hitam, dan anak perempuannya memegang sikunya. Mereka berdiri di halaman Lumbung, di batu yang itu juga, dengan salju sampai ke mata kaki. Surat yang bersegel itu dibuka.

Setiap tahun, pada tanggal yang sama, selama ia hidup, Isaura Velmere akan berdiri di sini dan membacakannya, menyebut nama Anselm, dan mengatakan dengan keras apa yang telah dilakukannya. Kalau ia sakit ia akan dibawa dengan tandu. Kalau tidak ada orang yang datang mendengarkan, ia tetap akan membacanya.

“Anselm Vey, penyalin dari Sicklemere, tidak bersalah,” kata Isaura kepada halaman itu. Suaranya sampai ke gerbang. “Aku membunuhnya.”

Tidak ada yang bersorak. Halaman itu setengah penuh. Ketika selesai, ia berjalan ke tempat dua perempuan itu berdiri, sebab ia berpikir bahwa mereka berhak melihatnya dari dekat.

Rose Vey umurnya empat belas, atau lima belas sekarang. Dagunya gemetar. “Aku tidak memaafkanmu,” katanya. “Ibu bilang aku boleh bilang.”

“Boleh,” kata Isaura.

“Aku tidak akan memaafkanmu tahun depan juga.”

“Aku akan datang tahun depan. Kamu bisa mengatakannya lagi.”

Wenna Vey tidak mengatakan apa-apa. Ia memandangi Isaura. Mulutnya bergerak-gerak, dan akhirnya ia menanyakan sesuatu yang rupanya sudah lama dibawanya, dengan suara yang sangat pelan.

“Orang bilang Yang Mulia menulis satu hal tentang setiap orang,” katanya. “Punya anak saya apa?”

“Memindahkan laba-laba dengan cangkir,” kata Isaura.

Perempuan itu menutup mulutnya dengan tangan yang bengkak itu. Ia mengangguk. Ia mengangguk terus, lalu berbalik, dan putrinya membawanya pulang melewati gerbang. Mereka tidak menoleh. Isaura berdiri di sana sampai jejak mereka penuh oleh salju.

* * *

Enam lawan lima.

Dewan memungut suara pada hari yang terakhir tahun itu, dengan kancing di dalam mangkuk, hitam dan putih. Pertanyaannya sudah ditulis sesederhana mungkin. Apakah Isaura Velmere diminta tetap memimpin, dengan kekuasaan yang sudah dikurangi itu, dan di bawah hukum yang sama dengan semua orang?

Isaura menunggu di dekat tiang. Ia sudah menyiapkan diri untuk kedua jawaban, dan ternyata ia tidak tahu yang mana yang lebih ditakutinya. Ada warung sup di suatu tempat di seberang laut. Ada juga musim dingin ini, dan ia tahu persis berapa karungnya.

Lima hitam. Enam putih. Tinggal satu orang.

Hesper Lorne duduk dengan kedua tangan di atas tongkat dan sebuah kancing di masing-masing tangan.

“Saya tidak memaafkanmu,” katanya. “Itu untuk catatan. Amory, tulis. Kamu meletakkan nama cucu saya di dalam sebuah buku dan menutup buku itu. Saya akan membawa itu ke kubur.”

Pena berjalan. “Dua minggu ini saya mencari orang lain. Saya menulis kepada sebelas wangsa. Mereka semua lebih tua daripada kamu. Mereka semua tahu cara menghitung karung. Kepada masing-masing saya tanyakan satu hal. Saya tanyakan apa mereka mau berdiri di balai ini setiap tahun, dan membacakan daftar itu, sampai habis, dengan nama Ivo di dalamnya.” Rahangnya bekerja. “Mereka semua bertanya apa itu perlu.”

Ia menaruh kancing yang putih ke dalam mangkuk, dan bunyinya kecil sekali.

“Punggungmu bungkuk kalau berdiri,” kata Hesper Lorne. “Perbaiki.”

Sumpahnya diucapkan hari itu juga, di tempat yang sama, di depan tiang yang kosong. Tidak ada tengkorak di atasnya. Perrin Velmere sudah berbaring di lereng Draughmar, tidak jauh dari sebuah batu panjang yang oleh orang Skarne disebut Meja, bersama selembar selimut dan sebutir gandum. Una Brannoch yang memanggilnya. Ada anjing seseorang yang duduk di sana selama pemakaman itu, dan tidak mau pergi.

“Tidak ada yang bernapas di Nythoria yang menjadi milikku,” kata Isaura. Tangannya tergantung di sisi tubuhnya; ia tidak tahu harus menaruhnya di mana. “Akulah yang menjadi milik mereka.”

Orang-orang ragu apakah harus berlutut. Beberapa melakukannya karena sudah biasa. Seorang tukang sabun setengah turun, melihat ke kiri dan ke kanan, lalu naik lagi. Lama-lama mereka semua berdiri. Mereka saling memandang, lalu memandang Isaura, setinggi mata. Suasananya kikuk sekali, dan Isaura belum pernah menyukai sesuatu di balai itu sebelumnya.

“Yang Mulia Isaura I,” tulis Piers Amory dengan suara keras, “Ratu Nythoria.” Penanya berhenti. Ia memandang kepadanya dari balik kertas. “Yang sesudahnya, Yang Mulia? *Pemilik Segala* ….”

“Coret,” kata Isaura.

* * *

Una Brannoch tidak mau menjaga gua itu dengan cuma-cuma.

Ia mengatakannya di bengkel tukang besi, di belakang kandang, sambil makan apel. Di dalam tungku ada sebuah pisau yang melengkung. Tukang besi itu sudah menolak dua kali, dan akhirnya Isaura sendiri yang memegang penjepitnya. Sabit itu berumur empat ratus tahun, dan tidak ada satu pisau lain pun di dunia yang bisa membuka apa yang terbaring di Draughmar. Bilahnya menjadi merah, lalu kuning. Isaura mengira akan ada bunyi. Benda itu hanya menunduk, perlahan, dari ujungnya, seperti seorang tua yang tertidur, lalu tidak lagi berbentuk pisau.

“Satu,” kata Una. “Kursi. Di meja kalian yang panjang itu. Bukan aku yang duduk; aku bisa mati bosan. Rowan Brae. Dia pendiam, dan dia tidak suka kalian. Itu yang kalian perlukan.”

“Baik.”

“Dua. Cerita anak itu. Aku mau itu ditulis. Bukan di bagian dongeng, dengan naga dan katak. Di rak yang satu lagi.”

“Sudah,” kata Isaura. “Maren menaruhnya di depan Orrin.”

Una mengunyah. Ia tidak berkata bahwa ia senang. “Tiga,” katanya, “kau berutang setengah karung kepadaku.”

“Aku pernah membawanya. Kamu yang tidak mau.”

“Waktu itu belum musim dingin.”

Maka Isaura membayarnya. Ia menimbangnya sendiri di lumbung istana, dari jelai yang datang dengan kapal. Ia menaruh tangannya di atas karung itu, menyebut namanya sendiri dan nama jelai itu, dan mengatakan bahwa ini lunas. Una mengangkatnya ke pundak. Umurnya tujuh puluh lebih, dan ia tidak mau dibantu.

“Janji yang bagus,” katanya. “Lama hidupnya.”

Kursi di meja panjang itu menjadi empat belas. Yang satu lagi untuk Penjaga Abu. Empat ratus tahun mereka memandikan setiap orang di kerajaan ini, dan selama itu, kalau pekerjaannya selesai, orang memberi mereka makan di luar.

Odile Marsh duduk di kursinya pada hari yang pertama, meraba-raba lengan kursi itu, dan tidak berkata apa-apa sampai sidang selesai. Sebelum pulang ia singgah di Rumah Tinta. Ia membawa daftar muridnya, tujuh nama dalam enam puluh tahun, dan di antara yang keempat dan yang kelima ada sebuah tempat yang selalu dikiranya noda. Ia minta Maren mengejakan nama Ysolde, huruf demi huruf, dan menulisnya di sana. *Pandai sekali*, tulisnya di belakangnya. *Aku melarangnya bertanya.*

Tidak semua yang hilang kembali. Isaura berharap, diam-diam, sampai musim dingin sudah lewat separuh. Ia mengamati wajah orang ketika mereka membaca halaman yang baru itu. Mereka membacanya, dan mengangguk, dan tidak ada yang berkata, *Ah, ya, tirai kuning itu.*

Orang mengenal Ysolde Velmere sekarang seperti mereka mengenal Raja Orrin. Ia sudah menjadi tulisan. Di Gang Ragi seorang laki-laki pincang masuk ke toko roti pada suatu sore, seperti setiap sore. Perempuan di belakang meja itu mendorongkan sepotong roti yang masih hangat, dan tidak mau menerima uangnya.

“Tuan makan malam di mana?” tanya Nell Arden. Ia mengelap meja yang sudah bersih. “Jangan salah paham. Cuma supnya kebanyakan. Selalu kebanyakan, saya tidak tahu kenapa.” Kain itu berputar. “Ada mangkuk di rak saya. Ada hurufnya. Saya pakai untuk bunga. Kemarin saya lagi menyiram, terus saya pikir, bunga itu tidak perlu mangkuk.” Ia mengangkat mata. “Nama Tuan pakai J, kan? Itu bukan buat Tuan, ya?”

Joss menceritakannya kepada Isaura malam itu, di anak tangga yang paling bawah. Ia mencoba menceritakannya dengan lucu. Ia sampai di bagian mangkuk.

“Aku bilang mungkin,” katanya, dan menutup wajahnya dengan topi.

* * *

Mahkota Lucan ditaruh Isaura di bawah potret Lucan.

Ada rak kecil di sana, yang dibuat tukang kayu dalam satu sore. Isaura meletakkan benda itu, mundur, dan melihat laki-laki muda di dalam bingkai itu, dengan tawa yang tertahan di sudut mulutnya. Ukurannya cocok sekali dengan kepalanya. “Terima kasih sudah meminjamkan,” kata Isaura.

Untuk Isaura mereka membuat yang lain. Peraknya dari panci. Bentuknya sebuah lingkaran, tidak lebih, dengan sebaris bulir yang digores tipis di sisi dalamnya, yang hanya diketahui orang yang memakainya. Pandai peraknya datang mengukur tiga kali. Isaura memakainya di depan cermin saku yang ia dapat untuk umur dua belas, dan memiringkan kepalanya ke kiri, lalu ke kanan, lalu menunduk untuk mengikat sepatunya. Mahkota itu tetap di tempatnya. Ia menunggu benda itu melorot, sepanjang hari itu, dan sepanjang hari berikutnya.

“Kamu kelihatan seperti orang,” kata Adela Orsolan.

Ia bersandar di pintu, dengan garam di sepatu dan topi yang diikat di bawah dagu. Ia datang untuk mengantar. Wren tinggal di Saltmere sekarang, dengan ibunya, di rumah yang jendelanya menghadap ke kapal; dan setiap kali ada orang yang pergi ke Aurelyth ia ikut, tinggal dua minggu, dan pulang dengan saku yang lebih berat. Tidak ada lagi yang sakit ketika melewati gerbang.

“Yang kedua masih kamu simpan?” tanya Isaura kepada cermin.

Adela memikirkannya. Tangannya terbuka, menimbang udara. Lalu ia maju, menarik telinga Isaura, keras, seperti orang menarik telinga anak yang mencuri kue, dan membetulkan letak mahkota itu dengan ibu jarinya.

“Masih,” katanya. “Panjang umur kau.”

Di sayap timur jendela sudah dibuka. Perabotnya sudah dikeluarkan lagi, dan yang ada hanya sebuah kursi berukir dengan bekas gigi, yang dititipkan sampai Rumah Tinta selesai mengecat lantainya. Wren berdiri membelakangi bingkai pintu. Tumitnya rapat, dagunya di atas, dan ia tidak jinjit, katanya, itu *kaus kaki*.

Isaura menekankan pisau roti rata di atas rambut itu dan menggoresnya. Nell sudah mendapatkan pisaunya kembali, sudah meminjamkannya lagi, dan berkata bahwa pisau itu rupanya punya banyak urusan. Garis yang baru itu ada di deret yang keempat, di sebelah deret Isaura sendiri. Ia menulis tahunnya. Ia mengukir namanya. *Wren*, empat huruf, tidak ada huruf S di dalamnya, dan ia berhasil dengan cukup baik.

Wren memeriksanya. Kemudian matanya pergi ke deret yang tengah, ke nama Ysolde yang tidak rata itu, dan ke sekelilingnya, tempat kayu itu cekung dan pucat, sebab orang pernah mengeroknya.

“Itu tidak ditutup saja?” tanyanya. “Pakai dempul. Biar tidak kelihatan.”

“Tidak,” kata Isaura. “Biar kelihatan.”

Wren mengusap cekungan itu. Ia masih marah. Setiap malam sebelum tidur ia menulis di sebuah buku kecil, dan ia memperlihatkan halamannya yang pertama kepada Isaura dengan menutupi sisanya. *Kak Merah. Nama aslinya Ysolde. Matanya merah. Dia tidak suka domba. Dia bohong. Jangan lupa marah.* Orang yang bertemu dengannya setiap hari bisa mengingatnya, dan sekarang tidak ada lagi setiap hari. Kata Maren cara ini akan berhasil, asalkan rajin.

“Kapan dia boleh lihat garisku?” tanya anak itu.

Isaura meniup serpih kayu dari ambang. “Nanti kuceritakan kepadanya,” katanya.

Malam itu di balai makan ada roti yang pertama dari jelai kapal itu. Itu roti yang kecil, dan harus dibagi untuk banyak orang. Mereka duduk di mana saja, Dewan, juru masak, dua orang Skarne, dan seorang perempuan tua dengan jari-jari hitam. Mereka menunggu Isaura memotong. Isaura mengambil jarum dari kerahnya. Ia menusuk ujung jarinya, dan menekankan titik yang merah itu ke atas papan, seperti orang mengetuk pintu. Setitik saja.

“Permisi,” katanya kepada yang di bawah. Lalu ia memotong rotinya.

* * *

Buku Nama itu hampir penuh.

Isaura membukanya di kamar, sesudah semua orang tidur. Di halaman yang masih kosong ia menulis nama-nama hari itu. Ada tiga, dua karena batuk, dan satu karena umur, di tempat tidurnya sendiri, dengan anak-anaknya di sekelilingnya, seorang pembuat payung yang tidak pernah punya payung. Musim dingin ini akan ada lebih banyak. Ia tahu berapa karungnya. Tetapi mereka akan mati oleh musim dingin, dan bukan oleh dia, dan itu perbedaan yang tidak akan dimengerti oleh orang yang belum pernah menjadi yang satunya.

Kemudian ia membalik buku itu sampai ke halaman yang paling belakang.

*Isaura Velmere, ratu. Suka duduk di anak tangga.*

Tinta itu sudah menjadi cokelat. Di sebelah kirinya, di tempat tanggal, masih kosong. Sepanjang tahun ini baris itu menunggunya dengan sabar. Pernah ada malam-malam ketika ia membukanya hanya untuk melihat bahwa tempat itu masih ada, memastikan bahwa kursinya belum diambil orang.

Isaura mencelupkan penanya, dan mencoretnya. Satu garis, dari ujung ke ujung. Ia meniupnya sampai kering. Di luar seorang penjaga menyebutkan jam. Ada anjing dengan telinga sobek yang menggaruk-garuk di depan pintunya. Isaura membukakannya, dan Dust masuk seakan-akan sudah lama diundang, lalu berputar tiga kali di atas permadani.

Ia tidur.

Padang itu berwarna senja. Rumputnya sampai ke betis. Cerobong itu miring ke kiri seperti dulu, asapnya naik, dan ada cahaya kuning di bawah pintu dapur. Ia berdiri di tangga batu tanpa alas kaki. Di dalam ada orang yang berjalan mondar-mandir, menarik kursi, lalu berhenti.

Buku jarinya terangkat, sejengkal dari kayu itu. Lalu ia ingat bahwa ini rumahnya juga, dan orang tidak mengetuk di rumah sendiri. Ia menekan gagang pintu itu, dan membukanya.

“Kamu *terlambat*,” kata seseorang di dalam. “Supnya sudah dingin. Kakimu, lap dulu.”`
},
{
  id: "epilog", label: "Epilog", title: "Bawa Saja Lagi Tahun Depan",
  scene: "assets/images/scenes/s45.webp", mood: "dawn", ambient: ["cave", "fire"], music: "box",
  text: `*Belum ada nama. Suaranya yang terakhir.*

“Aku cuma mau bilang,” kata Wren, “bahwa gunungnya tambah tinggi.”

“Gunungnya sama saja.”

“Tahun lalu tangganya tidak sebanyak ini. Aku menghitungnya. Kakak yang mengajari aku menghitung.” Ia berhenti di tikungan dan memindahkan tas itu ke bahu yang lain, dengan erangan yang ditujukan kepada seluruh lereng. “Ini isinya apa? Batu?”

“Roti.”

“Itu yang kubilang.”

Isaura naik di belakangnya, dengan tangan bertumpu pada lutut. Umurnya tiga puluh lima, dan ada sesuatu di pinggang kirinya yang selalu tahu kalau cuaca akan berubah. Hari itu cerah. Musim gugur baru mulai; di bawah mereka lembah itu cokelat dan kuning, di beberapa tempat masih hijau, tidak bagus, tidak jelek, ladang yang biasa saja. Biara di kaki lereng sudah lama tidak punya lonceng. Dari cerobongnya naik debu gandum. Di atas Batu Penuai ada orang yang meninggalkan setengah potong keju, dan sebuah cangkir.

Wren sudah sembilan belas tahun. Ia lebih tinggi daripada Isaura, dan tidak pernah membiarkan orang melupakannya. Ia punya rahang ibunya, dan cara ayahnya mengernyit kalau supnya terlalu asin. Sejak dua tahun lalu ia menjadi juru mudi kedua di atas kapal ibunya. Sakunya masih berbunyi kalau ia berjalan.

Sepanjang tahun ia tertawa dengan semua orang, dan setiap awal musim gugur, pada hari yang sama, ia muncul di gerbang Aurelyth dengan sepatu gunung dan muka masam, lalu berkata bahwa kalau tidak ada yang membawakan tasnya, Kak Isa pasti jatuh ke jurang.

Dua orang Skarne duduk di mulut gua dan bermain dadu. Mereka mengangguk. Yang lebih muda, yang waktu semua itu terjadi masih menggembalakan kambing neneknya, bergeser supaya ada tempat. “Una kirim salam,” katanya. “Katanya dia belum mati. Katanya jangan menunggu.”

“Bilang padanya aku bawakan lada.”

Wren menaruh tas itu di tanah, tepat di ambang, dan tidak satu jari pun melewatinya. Dari dalam sana terasa udara yang dingin dan diam. Samar-samar, jauh di belakang tikungan, ada warna kuning.

Ia tidak melihat ke sana. Ia menarik dari kantongnya sebuah buku kecil yang sudah gemuk oleh umur, yang keempat atau yang kelima, dan membuka halaman yang pertama, dan membacanya dengan bibir bergerak. Setiap pagi ia melakukan itu. Orang lain mengenal nama itu dari sejarah. Tidak ada orang lain di seluruh Nythoria yang mengenalnya karena sudah berjanji kepada diri sendiri untuk tetap marah.

“Matanya merah,” kata Wren kepada buku itu. “Dia tidak suka domba.” Ia menutupnya. “Aku umur sembilan belas, Kak.”

“Aku tahu.”

“Sekarang kami seumur.” Ia menendang kerikil. “Aku memikirkannya terus, di atas kapal. Dulu dia kelihatan *tua*. Dulu kupikir dia tahu semuanya. Terus sekarang aku sembilan belas, dan aku bahkan tidak bisa menyimpan uang.” Rahangnya mengeras. “Aku tidak jadi maklum. Jangan pikir begitu. Orang umur sembilan belas tahu mana yang boleh dan mana yang tidak.”

“Ya,” kata Isaura. “Mereka tahu.”

“Jadi bilang padanya aku masih marah.”

“Kamu bisa bilang sendiri. Tiga puluh langkah.”

“*Tahun depan*,” kata Wren, seperti setiap tahun. Ia mengangkat kerah mantelnya. Kemudian ia merogoh saku, mengaduk-aduknya, dan mengeluarkan sesuatu. Ia memeriksanya di dalam cahaya, dengan kepala miring, lalu menaruhnya di telapak tangan Isaura tanpa menatap Isaura. Sebuah kancing dari kulit kerang. Putih, kalau dilihat dari sini. Kalau dimiringkan ada merah di dalamnya.

“Ini jatuh dari baju orang,” katanya. “Tidak ada artinya. Aku tidak perlu.”

Isaura menggenggamnya.

“Bilang yang marah dulu,” kata Wren. “Baru kasih itu.”

* * *

Lilin tahun lalu masih menyala.

Tingginya tinggal seruas jari. Lilin itu berdiri di dalam retakan tutup peti, dengan kaki terbenam di dalam lelehan sepuluh tahun, dan nyalanya lurus. Isaura menaruh barang-barangnya di lantai. Ia mengelap kakinya pada sehelai karung yang ada di dekat dinding.

Kemudian ia mengeluarkan lilin yang baru, menyalakannya dari yang lama, dan menukar keduanya dengan cepat, sebab ia tidak suka ada saat ketika tidak ada lampu di sana, sependek apa pun. Yang lama ditiupnya. Setiap tahun puntung itu dibawanya pulang. Di kamarnya ada sebuah kotak dengan sembilan puntung di dalamnya, dan Emeric, yang mengurus daftar barang di Rumah Tinta dan tidak bisa membiarkan apa pun tanpa keterangan, sudah dua kali menanyakan itu untuk apa.

Dua pasang sepatu berdiri di sebelah peti. Yang biru tua, dan yang abu-abu, yang satu menghadap ke luar, yang satu ke dalam. Ia mengibaskan debunya.

Retakan itu dua jari. Ia mengukurnya dengan jarinya sendiri, dan ukurannya sama seperti tahun lalu dan seperti tahun yang pertama; tidak ada yang mendorong dari dalam. Lalu ia mencabut jarum dari kerahnya. Setitik. Ia menekankan jarinya ke atas ukiran gandum. Kayu itu menjadi hangat, sebentar, kemudian dingin lagi. Sepuluh tahun, dan segel itu tidak pernah meminta lebih.

“Cuma ini,” katanya kepada kayu itu. “Tidak pernah tambah mahal. Aku ini tawaranmu yang paling bagus.”

Ia menyelipkan kancing itu lewat retakan, di sisi yang tidak ada lilinnya. Ia mendengarnya jatuh di atas selimut. “Dari Wren. Dia masih marah.” Ia membuka kain, mengeluarkan roti itu, dan menaruhnya di atas tutup. Kulitnya sedikit gosong di sebelah kiri. Ia sudah mempelajarinya bertahun-tahun, sampai seberapa sedikit itu; terlalu banyak akan dikira mengejek. Di sebelah roti itu ia menaruh sebutir apel.

Apel itu kecil, hijau, dan ada bintiknya.

“Biji yang enam itu,” kata Isaura. “Tiga mati. Satu dimakan kambing. Yang dua di dekat dinding sayap timur, dan tahun ini berbuah. Yang ini yang paling bagus. Kamu bilang untuk kebun apelku.” Ia duduk di lantai, di atas mantelnya, dan bersandar ke sisi peti yang biasa. Kayunya sudah punya bentuk punggungnya. “Butuh sepuluh tahun, kubilang waktu itu. Kamu tanya aku mau ke mana.”

Kemudian ia menceritakan setahun ini.

Panennya biasa saja. Ia mengatakannya dua kali, sebab ia masih menyukai bunyinya. Tidak ada yang tumbuh dalam semalam; ada karat daun di Marl, dan hujan yang datang terlambat, dan sesudah semuanya dihitung masih ada sisa empat ribu karung. Musim dingin yang lalu lima puluh dua orang mati di seluruh Aurelyth, dan semuanya karena hal-hal yang memang membuat orang mati.

Hesper Lorne sudah menyerahkan kursinya, dan mengirim surat setiap minggu untuk menerangkan apa yang dikerjakan penggantinya dengan keliru. Wilayah lembah yang terakhir, yang sepuluh tahun mengirimkan surat yang sama tanpa membayar pajak, pada musim semi mengirim seorang perempuan muda dengan sepatu berlumpur. Ia berjalan masuk ke Balai Tengkorak, mencari nama wilayahnya di kursi-kursi itu, dan duduk. Tidak ada yang bertepuk tangan. Rowan Brae menggeser tempat tintanya supaya perempuan itu bisa menulis.

Vance membuka jembatannya lagi pada musim semi itu juga. Tidak ada surat permintaan maaf. Yang datang hanya daftar pajak. Daftar itu panjang, dan Isaura sudah menawarnya selama dua musim. Baru satu hal yang mereka sepakati. Orang yang membawa kucing boleh lewat tanpa membayar.

Dan segel di Rumah Tinta sudah dibuka, akhir musim dingin yang lalu, pada tanggal yang tertulis di luarnya. Piers Amory membacakan isinya di tangga Lumbung Agung. Sekarang semua orang tahu bahwa di Nythoria ada dua nyawa yang diikat menjadi satu, dan di mana yang satunya berbaring.

“Mereka diam lama sekali,” kata Isaura kepada peti itu. “Lalu ada yang bertanya apa dari dulu itu yang tidak boleh kukatakan. Kubilang iya. Dia bilang, *Oh*, dan pulang.”

Besoknya seorang janda dari Gang Tali datang ke istana dengan pisau dapur, persis seperti yang diramalkan orang di Dewan dulu. Croy sendiri yang menahannya di gerbang. Perempuan itu tersinggung. Pisau itu untuk roti, katanya, dan rotinya ada di keranjang, dan ia cuma mau tahu bagaimana cara mengirimkannya kepada dua orang yang berjaga di gua, sebab orang yang lapar suka tertidur.

“Dan Maren tersenyum,” kata Isaura. “Satu kali. Bulan lalu. Ada saksinya.”

Air menetes ke dalam lekuk di batu.

“Dan Joss.” Ia harus berhenti untuk mengumpulkan yang ini. “Kamu tidak akan peduli. Aku ceritakan saja. Dia makan malam di sana setiap hari sejak musim dingin itu. Dua tahun Nell memanggilnya Tuan. Sesudah itu Joss. Dia tidak pernah ingat, tidak satu hari pun, kamu mengerjakannya dengan teliti sekali. Dia cuma kenal lagi. Dari awal. Dia tahu Joss tidak suka bawang, dan kakinya sakit kalau hujan, dan dia menjahitkan mantelnya. Lalu musim panas ini ada tukang susu baru, dan dia bertanya siapa laki-laki yang di belakang itu. Dan Nell bilang, *Anak saya.*”

Isaura menatap nyala itu sampai ia menjadi dua. “Dia mengatakannya sambil menguleni. Dia sendiri tidak berhenti. Joss menjatuhkan satu nampan penuh. Dia bilang, *Ibu, nampannya jatuh*, dan Nell bilang, *Aku lihat.*”

Ia menyeka wajahnya. Tidak ada yang berkomentar. Di dalam batu, jauh sekali, satu suara kecil bernyanyi sampai ke ujung bait, dan mulai lagi. Sepuluh tahun Isaura mendengarnya setiap kali ia ke sini. Tahun ini ia membawa sesuatu untuknya. Ia meraba sakunya, dan kertas itu ada di sana.

“Sebentar lagi,” katanya. “Aku harus memberi tahu dia dulu.”

Lantai itu dingin. Ia menarik mantelnya rapat-rapat. Pada malam-malam yang lain, sepanjang tahun, ada potongan-potongan; sebuah sendok, sebuah jendela, seseorang yang memaki tungku di ruangan sebelah, dan ia terbangun sebelum sempat sampai di pintu. Hanya di sini, dengan punggung menempel pada kayu, ia mendapat satu malam yang utuh. Pipinya mencari ukiran itu. Ia menghitung bulirnya. Satu. Dua.

* * *

Anak kunci itu selalu macet. Orang harus mengangkat gagangnya sedikit.

Isaura sedang mengaduk panci ketika ia mendengarnya, bunyi besi yang menggaruk-garuk, dan sebuah umpatan. Lalu pintu itu terbuka. Bau rumput masuk, cahaya senja masuk, lalu Ysolde, dengan rok yang basah sampai ke lutut dan seikat bawang.

“Siapa yang mengunci pintu ini?” kata Ysolde. “Aku tinggal di *sini*.”

“Kamu sendiri. Setiap kali.”

“Supaya domba tidak masuk.” Ia menggantungkan kunci itu pada paku di dekat ambang. Ia menjatuhkan bawang itu di atas meja dari pintu bekas, mencium panci, dan menambahkan garam tanpa bertanya. Di meja itu ada dua buah kancing, berdampingan, di tempat yang bersih di antara mangkuk-mangkuk. Yang satu dari tanduk, gelap, dengan guratan putih. Yang satu lagi dari kulit kerang. Ysolde melihatnya. Ia menggeser yang kerang itu dengan ujung jari, selebar rambut, sampai sejajar.

“Dia masih marah,” kata Isaura.

“Bagus.”

“Dia lebih tinggi daripada aku. Dia bilang kalian sekarang seumur.”

“Dia *bilang* begitu?” Sesuatu yang akan menjadi senyum disuruh kembali ke dalam. “Aku sembilan belas *duluan*. Suruh dia antre.”

Ia menarik bangku dan duduk, dan mengangkat wajahnya ke arah lampu. Isaura melihat matanya.

Di sini ia selalu melihatnya, dan setiap tahun ia lupa bahwa ia akan melihatnya. Matanya kuning gelap. Seperti madu di dasar tempatnya, seperti mata orang-orang di dalam bingkai itu, sampai ke ujung balai, seperti mata yang ia temui setiap pagi di cermin saku. Api di tungku berdiri lurus. Isaura membuka mulut, memikirkannya, lalu mengaduk supnya.

“Apa lihat-lihat?” kata Ysolde.

“Tidak apa-apa.”

“Kamu selalu begitu. Seperti sapi melihat gerbang baru.” Ia menyipitkan mata yang kuning itu. Kemudian ia bangkit dari bangku, pelan-pelan, mengulurkan tangan, dan menangkap sesuatu di atas pelipis Isaura dengan dua jari. Ia menariknya ke cahaya. “Oh,” katanya. Belum pernah ada orang yang terdengar segembira itu. “*Oh.* Apa ini?”

“Apa?”

“Putih. Dari pangkal sampai ujung.” Ia memutar kepala Isaura ke kiri dan ke kanan, sebagaimana orang memilih semangka. “Akhirnya. Akhirnya kamu kelihatan lebih tua daripada aku.”

“Ini gara-gara kamu.”

“Yang ini gara-gara pajak jembatan. Aku bisa membedakannya. Duduk. Kamu tidak menyisir rambut ini sejak kapan? Sejak *aku*?”

Isaura duduk di lantai di depan bangku itu, dengan punggung di antara dua lutut. Sisir itu dari tulang, yang satu giginya patah. Kakaknya mulai dari ujung. Ia tidak lembut, dan ia mengomel sepanjang jalan; tentang simpul-simpul, tentang orang yang pergi tidur dengan rambut basah, tentang sabun istana, yang baunya seperti kakek.

Isaura memejamkan mata. Di luar jendela padang itu bergerak dalam angin. Domba-domba mengeluh. Ada sepotong roti di papan, hitam di sisi yang sebelah kiri, dan ada sebutir apel di sebelahnya, dan yang kedua ini sudah digigit.

“Asam,” kata Ysolde dengan mulut penuh, di atas kepalanya.

“Itu tahun pertamanya.”

“Hm. Tidak buruk, untuk sepupunya sepupu.”

Tiga bagian. Kiri ke atas, kanan ke atas. Isaura menunggu sampai kepangan itu separuh jadi, sebab orang lebih mudah mengatakan sesuatu kalau tidak saling melihat.

“Suatu hari aku akan mati,” katanya. “Bukan sekarang. Karena tua. Aku mau jadi tua sekali, dan jahat kepada pelayan. Tapi suatu hari.”

Tangan itu tidak berhenti.

“Kamu akan ikut,” kata Isaura.

“Aku tahu. Merepotkan.”

“Kamu tidak takut?”

“Pada siapa?” Rambut itu ditarik, dan dirapikan. “Dulu ada yang akan berdiri di jalan itu dengan buku. Sekarang tidak ada. Aku sudah mendengarkannya. Bertahun-tahun, di dalam sana, aku mendengarkan ke arah pagar. Sepi.” Ia mengatakannya dengan nada orang yang tetangganya pindah. “Jadi kita sampai di mana, kalau begitu? Kalau tidak ditagih. Orang-orang itu pergi ke mana?”

“Aku tidak tahu,” kata Isaura. “Kurasa ke tempat yang mereka bukakan sendiri pintunya.” Ia melihat meja itu dari bawah, dan loteng dengan anak tangga yang hilang, dan cangkir yang sompek. “Berarti kita di sini terus.”

Ysolde diam.

Lama ia diam. Sisir itu berhenti di udara. Isaura mendengar panci mendidih pelan, dan bunyi angin yang masuk dari atas, lewat batu yang longgar, dan keluar lagi dengan membawa asap ke dalam ruangan, seperti sejak hari yang pertama.

“Kalau begitu,” kata Ysolde, “cerobongnya harus dibetulkan.”

* * *

Mereka makan. Ysolde memaki supnya dan menghabiskan dua mangkuk. Kemudian Isaura mengelap tangannya, mengeluarkan kertas dari sakunya, dan membukanya di atas meja di antara kedua kancing itu.

“Aku menemukannya,” katanya. “Yang ketiga belas.”

Kakaknya melihat kertas itu. Dari tempat ini pun orang bisa mendengarnya kalau mendengarkan, di luar, jauh di balik pagar, satu suara yang tinggi. Ysolde mendengarnya setiap malam. Ia tidak pernah menyebutnya. Sekali, pada tahun yang keempat, ia berkata bahwa suara itu tidak buruk, hanya nadanya itu-itu saja.

“Maren yang mencari di kertas,” kata Isaura. “Delapan tahun. Tidak ada. Mereka cuma menulis *satu anak lagi*, dan jumlah kancing bajunya. Jadi Joss yang berjalan. Dia bilang dia tahu rasanya. Setiap kali ada waktu, dia pergi, dari desa ke desa, dan bertanya apa ada yang pernah mengirim seorang anak ke istana, dulu, dan sesudah itu tidak pernah menerima kabar, dan malu untuk bertanya. Musim panas ini dia sampai di sebuah rumah di atas Marrow. Ada seorang nenek di sana. Umurnya sembilan puluh satu, dan hampir tidak bisa melihat. Dia tidak menjawab apa-apa. Dia masuk ke dalam, dan keluar lagi membawa sepatu.”

Ia menunjukkan ukurannya, dengan ibu jari dan kelingking.

“Mereka memberi sepatu yang baru untuk ke istana. Jadi yang lama ditinggal. Dia menyimpannya. Tiga puluh dua tahun. Setiap musim semi dia mengolesnya dengan lemak, supaya kulitnya tidak pecah, kalau-kalau anak itu pulang dan mau memakainya. Dia tahu itu tidak akan muat lagi. Dia bilang, dia tidak tahu harus mengerjakan apa kalau bukan itu.”

Ysolde mengerutkan kening. Bukan kesedihan; Isaura sudah lama berhenti mencari itu di sana, atau hampir berhenti. Kakaknya hanya sedang menghadapi hitungan yang sulit.

“Yang rambutnya dikepang,” katanya.

“Ya. Neneknya yang mengepang.” Isaura memutar kertas itu supaya menghadap kepadanya. “Namanya Elsie Rook. Tujuh tahun. Dia selalu memakai sepatunya terbalik, yang kiri di kanan. Dia bilang rasanya enak begitu.”

Di balik pagar suara itu sampai ke ujung sebuah baris.

“Elsie,” kata Ysolde.

“Elsie Rook.”

“Elsie Brook.”

“Rook.”

Ysolde menggosok dahinya. Dulu ia akan mendorong kertas itu. *Kenapa aku harus hafal?* Sekarang ia melihat ke jendela, ke tulisan itu, lalu ke jendela lagi. Bibirnya bergerak. Ia mengatakannya, nama itu jatuh, dan ia memungutnya. “Elsie Rock. Jangan bilang apa-apa. Aku tahu. *Rook.*” Ia mengambil sepotong roti gosong, menggigitnya dengan marah, dan mencoba lagi dengan mulut penuh. Isaura tidak menolongnya. Isaura menuangkan teh. Lilin di meja itu turun seruas jari, dan ia menuangkan teh lagi. Di pinggir kertas itu ada bekas jari kakaknya, bertepung.

“Elsie Rook,” kata Ysolde. “Tujuh tahun. Elsie Rook. Sepatunya terbalik. Elsie Rook.” Ia mendorong kertas itu ke seberang meja, menutup matanya, dan mengatakannya sekali lagi kepada gelap di balik kelopaknya, pelan. Tidak ada satu huruf pun yang jatuh. “Elsie Rook.”

Ia membuka matanya. Ia menunggu, dengan dagu sedikit terangkat, seperti anak yang selesai mengucapkan hafalan.

Di luar sepi.

Mereka berdua mendengarkannya. Angin lewat di atas rumput, dan tidak ada apa-apa di dalamnya selain angin. Di sebuah bukit di Aurelyth ada tiga belas nisan yang pendek, dan sejak bulan lalu tidak ada lagi yang kosong; tukang batu itu mengukir namanya dalam satu pagi. Seorang nenek berumur sembilan puluh satu tahun, yang dibawa dengan gerobak, meraba nama itu dengan jari dari huruf yang pertama sampai yang terakhir, lalu menaruh sepasang sepatu di bawahnya. Terbalik.

“Dia berhenti,” kata Ysolde.

“Ya.”

“Hm.” Ysolde menarik cangkirnya ke dekatnya. Ia memandangi tehnya. “Sepi sekali,” katanya sesudah beberapa saat. Ia tidak menerangkannya, dan Isaura tidak bertanya.

Ysolde tidak pernah berkata bahwa ia menyesal. Tidak pada tahun ini. Mungkin tidak akan pernah. Tidak ada yang ditebus di dapur ini, dan seribu nama lebih masih berbaring di tempatnya masing-masing, dan kakaknya hafal satu. Isaura sudah lama berhenti menimbang yang satu terhadap yang lain. Ia menaruh keduanya di atas meja, dan makan di sebelahnya.

Cahaya di jendela mulai menipis di pinggirnya. Itu selalu cepat, bagian ini. Ysolde melihatnya juga, dan segera mulai mengumpulkan mangkuk dengan berisik.

“Lilinnya kutukar tadi,” kata Isaura. “Yang ini dari lebah Una. Sepuluh tahun aku tidak pernah bertanya.” Ia memutar cangkirnya. “Apa masih perlu?”

Kakaknya berdiri dengan tumpukan mangkuk di pelukan. Di belakangnya tungku itu menyala, dan bayangannya jatuh di lantai, di tempat yang seharusnya. Gelap sudah naik dari sudut-sudut ruangan, gelap yang biasa, yang datang sesudah makan malam. Ysolde melihat ke sana. Ia melihatnya cukup lama, dengan bibir terkatup, seperti melihat seorang bekas musuh yang duduk di seberang kedai dan sudah menjadi gemuk.

“Tidak perlu,” katanya.

Ia menaruh mangkuk-mangkuk itu ke dalam ember. Ia menggulung lengan bajunya. Punggungnya menghadap kepada Isaura, dan telinganya merah.

“Tapi bawa saja lagi tahun depan,” kata Ysolde.

* * *

Pagi sudah masuk ke dalam gua. Leher Isaura kaku, dan kaki kirinya mati rasa, dan di luar seseorang sedang bertengkar dengan dua orang Skarne tentang aturan dadu.

Ia tidak langsung bergerak. Ia melihat ke atas. Lilin itu masih menyala, di dalam retakannya, kecil dan tegak.

Roti di atas tutup peti itu masih ada, dengan sisinya yang gosong. Apelnya tidak ada.

Ia mengangkat tangannya untuk mengusap mata. Tangan itu putih oleh tepung, dan berhenti di dekat pelipis. Tangan itu meraba dari tengkuk ke bawah, silang demi silang, sampai ke ujung, tempat ada sebuah simpul yang ditarik sampai kencang.

Rambutnya sudah terkepang.`
},
];
