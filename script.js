const jadwal = {

    senin: [
        "ZAINI HAFIDZ",
        "RISKY MAULANA"
    ],

    selasa: [
        "WILY SANDIKA",
        "GONJALES SINAMBELA"
    ],

    rabu: [
        "MUHAMMAD REZA",
        "ALDO FRANCISCO"
    ],

    kamis: [
        "ZAINI HAFIDZ",
        "RISKY MAULANA"
    ],

    jumat: [
        "WILY SANDIKA",
        "GONJALES SINAMBELA"
    ],

    sabtu: [
        "MUHAMMAD REZA",
        "ALDO FRANCISCO"
    ],

    minggu: [
        "LIBUR"
    ]

};



for (let hari in jadwal) {

    const tempat = document.getElementById(hari);

    jadwal[hari].forEach(nama => {

        const p = document.createElement("p");

        p.textContent = nama;

        tempat.appendChild(p);

    });

}