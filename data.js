// file: data.js

// Definisi bentuk huruf E, S, dan 5 menggunakan balok kecil.
// Setiap huruf terdiri dari beberapa kubus kecil (size 0.1) yang disusun membentuk huruf.

var size = 0.1;

function createCubeVertices(x, y, z) {
    var half = size / 2;
    return [
        x - half, y - half, z - half,
        x + half, y - half, z - half,
        x + half, y + half, z - half,
        x - half, y + half, z - half,
        x - half, y - half, z + half,
        x + half, y - half, z + half,
        x + half, y + half, z + half,
        x - half, y + half, z + half
    ];
}

function getCubeIndices(offset) {
    return [
        // Depan
        offset + 0, offset + 1, offset + 2, offset + 0, offset + 2, offset + 3,
        // Belakang
        offset + 4, offset + 5, offset + 6, offset + 4, offset + 6, offset + 7,
        // Kanan
        offset + 1, offset + 5, offset + 6, offset + 1, offset + 6, offset + 2,
        // Kiri
        offset + 0, offset + 4, offset + 7, offset + 0, offset + 7, offset + 3,
        // Atas
        offset + 3, offset + 2, offset + 6, offset + 3, offset + 6, offset + 7,
        // Bawah
        offset + 0, offset + 1, offset + 5, offset + 0, offset + 5, offset + 4
    ];
}

function createCubeColors(r, g, b) {
    return [
        r, g, b, r, g, b, r, g, b, r, g, b,
        r, g, b, r, g, b, r, g, b, r, g, b
    ];
}

// Posisi kubus kecil untuk huruf E (tanpa duplikat)
var ePositions = [
    // Top bar
    [-1.0, 0.15, 0],
    [-0.9, 0.15, 0],
    // Middle bar
    [-1.0, 0, 0],
    [-0.9, 0, 0],
    // Bottom bar
    [-1.0, -0.15, 0],
    [-0.9, -0.15, 0],
    // Left vertical
    [-1.0, 0.05, 0],
    [-1.0, -0.05, 0]
];

// Posisi kubus kecil untuk huruf S
var sPositions = [
    // Top horizontal
    [-0.1, 0.15, 0],
    [0.0, 0.15, 0],
    // Top left vertical
    [-0.1, 0.05, 0],
    // Middle horizontal
    [-0.1, 0, 0],
    [0.0, 0, 0],
    // Bottom right vertical
    [0.0, -0.05, 0],
    // Bottom horizontal
    [-0.1, -0.15, 0],
    [0.0, -0.15, 0]
];

// Posisi kubus kecil untuk angka 5
var fivePositions = [
    // Top horizontal
    [0.9, 0.15, 0],
    [1.0, 0.15, 0],
    // Top left vertical
    [0.9, 0.05, 0],
    // Middle horizontal
    [0.9, 0, 0],
    [1.0, 0, 0],
    // Bottom right vertical
    [1.0, -0.05, 0],
    // Bottom horizontal
    [0.9, -0.15, 0],
    [1.0, -0.15, 0]
];

// Scale the positions and size to make letters bigger
var scale = 2;
ePositions = ePositions.map(function(pos) { return [pos[0] * scale, pos[1] * scale, pos[2]]; });
sPositions = sPositions.map(function(pos) { return [pos[0] * scale, pos[1] * scale, pos[2]]; });
fivePositions = fivePositions.map(function(pos) { return [pos[0] * scale, pos[1] * scale, pos[2]]; });
size *= scale;

var vertices = [];
var colors = [];
var indices = [];
var offset = 0;

// Tambahkan kubus untuk E (Merah)
for (var i = 0; i < ePositions.length; i++) {
    var pos = ePositions[i];
    vertices = vertices.concat(createCubeVertices(pos[0], pos[1], pos[2]));
    colors = colors.concat(createCubeColors(1.0, 0.0, 0.0));
    indices = indices.concat(getCubeIndices(offset));
    offset += 8;
}

// Tambahkan kubus untuk S (Hijau)
for (var i = 0; i < sPositions.length; i++) {
    var pos = sPositions[i];
    vertices = vertices.concat(createCubeVertices(pos[0], pos[1], pos[2]));
    colors = colors.concat(createCubeColors(0.0, 1.0, 0.0));
    indices = indices.concat(getCubeIndices(offset));
    offset += 8;
}

// Tambahkan kubus untuk 5 (Biru)
for (var i = 0; i < fivePositions.length; i++) {
    var pos = fivePositions[i];
    vertices = vertices.concat(createCubeVertices(pos[0], pos[1], pos[2]));
    colors = colors.concat(createCubeColors(0.0, 0.0, 1.0));
    indices = indices.concat(getCubeIndices(offset));
    offset += 8;
}
