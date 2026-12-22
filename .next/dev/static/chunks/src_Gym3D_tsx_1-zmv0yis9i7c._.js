(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/Gym3D.tsx [app-client] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EquipmentCanvas",
    ()=>EquipmentCanvas
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.module.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$dumbbell$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Dumbbell$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/dumbbell.mjs [app-client] (ecmascript) <export default as Dumbbell>");
;
var _s = __turbopack_context__.k.signature();
;
;
;
function createKnurlTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (ctx) {
        ctx.fillStyle = '#808080';
        ctx.fillRect(0, 0, 128, 128);
        for(let y = 0; y < 128; y += 4){
            for(let x = 0; x < 128; x += 4){
                const checker = (x + y) / 4 % 2 === 0;
                ctx.fillStyle = checker ? '#b8b8b8' : '#4a4a4a';
                ctx.fillRect(x, y, 2, 2);
            }
        }
    }
    const tex = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CanvasTexture"](canvas);
    tex.wrapS = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RepeatWrapping"];
    tex.wrapT = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RepeatWrapping"];
    tex.repeat.set(8, 2);
    return tex;
}
function buildEquipmentGroup(type, knurlTex) {
    const group = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
    const darkIron = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
        color: 0x1a1a1d,
        roughness: 0.42,
        metalness: 0.88
    });
    const brushedSteel = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
        color: 0xb8bcc4,
        roughness: 0.22,
        metalness: 0.94
    });
    const knurledGrip = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
        color: 0x9ca3af,
        roughness: 0.36,
        metalness: 0.92,
        bumpMap: knurlTex,
        bumpScale: 0.03
    });
    const orangeAccent = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
        color: 0xff5c00,
        roughness: 0.28,
        metalness: 0.65,
        emissive: 0x331000,
        emissiveIntensity: 0.35
    });
    const rubberMat = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
        color: 0x111113,
        roughness: 0.78,
        metalness: 0.12
    });
    if (type === 'dumbbell') {
        const handle = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.11, 0.11, 2.2, 24), knurledGrip);
        handle.rotation.z = Math.PI / 2;
        group.add(handle);
        for (const side of [
            -1,
            1
        ]){
            const collar = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.17, 0.17, 0.1, 24), orangeAccent);
            collar.rotation.z = Math.PI / 2;
            collar.position.x = side * 0.62;
            group.add(collar);
            const innerHead = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.62, 0.62, 0.36, 8), darkIron);
            innerHead.rotation.z = Math.PI / 2;
            innerHead.position.x = side * 0.86;
            group.add(innerHead);
            const outerPlate = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.56, 0.62, 0.24, 8), rubberMat);
            outerPlate.rotation.z = Math.PI / 2;
            outerPlate.position.x = side * 1.15;
            group.add(outerPlate);
            const trimRing = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TorusGeometry"](0.42, 0.03, 12, 8), orangeAccent);
            trimRing.rotation.y = Math.PI / 2;
            trimRing.position.x = side * 1.28;
            group.add(trimRing);
            const cap = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.22, 0.22, 0.06, 20), brushedSteel);
            cap.rotation.z = Math.PI / 2;
            cap.position.x = side * 1.28;
            group.add(cap);
        }
        group.rotation.set(0.28, -0.45, -0.18);
    } else if (type === 'barbell') {
        const shaft = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.055, 0.055, 3.6, 20), knurledGrip);
        shaft.rotation.z = Math.PI / 2;
        group.add(shaft);
        for (const side of [
            -1,
            1
        ]){
            const flange = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.12, 0.12, 0.08, 20), brushedSteel);
            flange.rotation.z = Math.PI / 2;
            flange.position.x = side * 1.05;
            group.add(flange);
            const sleeve = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.085, 0.085, 0.82, 20), brushedSteel);
            sleeve.rotation.z = Math.PI / 2;
            sleeve.position.x = side * 1.5;
            group.add(sleeve);
            const plateBig = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.68, 0.68, 0.14, 32), rubberMat);
            plateBig.rotation.z = Math.PI / 2;
            plateBig.position.x = side * 1.22;
            group.add(plateBig);
            const plateStripe = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TorusGeometry"](0.5, 0.025, 10, 32), orangeAccent);
            plateStripe.rotation.y = Math.PI / 2;
            plateStripe.position.x = side * 1.29;
            group.add(plateStripe);
            const plateMid = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.52, 0.52, 0.11, 32), darkIron);
            plateMid.rotation.z = Math.PI / 2;
            plateMid.position.x = side * 1.38;
            group.add(plateMid);
            const lockCollar = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.13, 0.13, 0.1, 20), orangeAccent);
            lockCollar.rotation.z = Math.PI / 2;
            lockCollar.position.x = side * 1.53;
            group.add(lockCollar);
        }
        group.rotation.set(0.22, -0.5, -0.14);
    } else if (type === 'kettlebell') {
        const body = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SphereGeometry"](0.68, 32, 24), darkIron);
        body.scale.set(1, 0.96, 0.95);
        body.position.y = -0.22;
        group.add(body);
        const baseFlat = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.45, 0.48, 0.14, 28), rubberMat);
        baseFlat.position.y = -0.8;
        group.add(baseFlat);
        const orangeBand = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TorusGeometry"](0.56, 0.032, 12, 32), orangeAccent);
        orangeBand.rotation.x = Math.PI / 2;
        orangeBand.position.y = 0.16;
        group.add(orangeBand);
        const handle = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TorusGeometry"](0.42, 0.095, 16, 32, Math.PI * 1.15), brushedSteel);
        handle.position.y = 0.42;
        handle.rotation.z = -Math.PI * 0.075;
        group.add(handle);
        group.rotation.set(0.18, -0.55, 0);
    } else if (type === 'rack') {
        const postGeo = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.12, 2.3, 0.12);
        const positions = [
            [
                -0.85,
                -0.55
            ],
            [
                0.85,
                -0.55
            ],
            [
                -0.85,
                0.55
            ],
            [
                0.85,
                0.55
            ]
        ];
        for (const [x, z] of positions){
            const post = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](postGeo, darkIron);
            post.position.set(x, 0, z);
            group.add(post);
            const foot = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.22, 0.06, 0.22), orangeAccent);
            foot.position.set(x, -1.14, z);
            group.add(foot);
        }
        for (const x of [
            -0.85,
            0.85
        ]){
            const bottomRail = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.1, 0.1, 1.2), darkIron);
            bottomRail.position.set(x, -1.08, 0);
            group.add(bottomRail);
            const topRail = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.1, 0.1, 1.2), darkIron);
            topRail.position.set(x, 1.08, 0);
            group.add(topRail);
            const safetyArm = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.08, 0.08, 1.08), orangeAccent);
            safetyArm.position.set(x, -0.25, 0);
            group.add(safetyArm);
        }
        const pullupBar = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.04, 0.04, 1.72, 16), brushedSteel);
        pullupBar.rotation.z = Math.PI / 2;
        pullupBar.position.set(0, 1.08, 0.55);
        group.add(pullupBar);
        const loadedBar = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.035, 0.035, 2.3, 16), brushedSteel);
        loadedBar.rotation.z = Math.PI / 2;
        loadedBar.position.set(0, 0.35, 0.55);
        group.add(loadedBar);
        for (const side of [
            -1,
            1
        ]){
            const plate = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.36, 0.36, 0.08, 24), rubberMat);
            plate.rotation.z = Math.PI / 2;
            plate.position.set(side * 1.0, 0.35, 0.55);
            group.add(plate);
        }
        group.scale.setScalar(0.82);
        group.rotation.set(0.15, -0.6, 0);
    } else if (type === 'cable') {
        for (const side of [
            -1,
            1
        ]){
            const tower = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.28, 2.2, 0.36), darkIron);
            tower.position.set(side * 0.95, 0, -0.2);
            group.add(tower);
            const stack = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.22, 1.35, 0.24), rubberMat);
            stack.position.set(side * 0.95, -0.25, -0.2);
            group.add(stack);
            const pin = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.06, 0.06, 0.32), orangeAccent);
            pin.position.set(side * 0.95, -0.1, -0.18);
            group.add(pin);
            const pulley = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.12, 0.12, 0.05, 20), orangeAccent);
            pulley.rotation.z = Math.PI / 2;
            pulley.position.set(side * 0.78, 0.35, 0.15);
            group.add(pulley);
        }
        const crossBeam = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](2.1, 0.14, 0.22), darkIron);
        crossBeam.position.set(0, 1.06, -0.2);
        group.add(crossBeam);
        const archBar = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.035, 0.035, 1.6, 16), brushedSteel);
        archBar.rotation.z = Math.PI / 2;
        archBar.position.set(0, 0.96, 0.02);
        group.add(archBar);
        group.scale.setScalar(0.84);
        group.rotation.set(0.14, -0.5, 0);
    } else {
        // treadmill
        const deck = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](1.1, 0.16, 2.2), darkIron);
        deck.position.set(0, -0.62, 0.1);
        deck.rotation.x = -0.05;
        group.add(deck);
        const belt = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.84, 0.04, 1.98), rubberMat);
        belt.position.set(0, -0.53, 0.12);
        belt.rotation.x = -0.05;
        group.add(belt);
        for (const side of [
            -1,
            1
        ]){
            const trim = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.05, 0.04, 2.15), orangeAccent);
            trim.position.set(side * 0.54, -0.55, 0.1);
            trim.rotation.x = -0.05;
            group.add(trim);
            const upright = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.1, 1.35, 0.12), darkIron);
            upright.position.set(side * 0.5, 0.06, -0.82);
            upright.rotation.x = 0.16;
            group.add(upright);
            const rail = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.038, 0.038, 0.65, 12), brushedSteel);
            rail.rotation.x = Math.PI / 2;
            rail.position.set(side * 0.5, 0.34, -0.45);
            group.add(rail);
        }
        const consoleBox = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](1.14, 0.42, 0.24), darkIron);
        consoleBox.position.set(0, 0.72, -0.68);
        consoleBox.rotation.x = -0.45;
        group.add(consoleBox);
        const screen = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.86, 0.26, 0.04), orangeAccent);
        screen.position.set(0, 0.73, -0.56);
        screen.rotation.x = -0.45;
        group.add(screen);
        group.scale.setScalar(0.84);
        group.rotation.set(0.16, -0.68, 0);
    }
    return group;
}
function detectWebGL() {
    try {
        const canvas = document.createElement('canvas');
        return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')));
    } catch  {
        return false;
    }
}
function EquipmentCanvas({ model = 'dumbbell', interactive = false, scrollProgress = 0, className = '', label }) {
    _s();
    const hostRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const scrollRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(scrollProgress);
    const [webglSupported] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(detectWebGL);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EquipmentCanvas.useEffect": ()=>{
            scrollRef.current = scrollProgress;
        }
    }["EquipmentCanvas.useEffect"], [
        scrollProgress
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EquipmentCanvas.useEffect": ()=>{
            if (!webglSupported) return;
            const host = hostRef.current;
            if (!host) return;
            let renderer = null;
            try {
                renderer = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WebGLRenderer"]({
                    alpha: true,
                    antialias: true,
                    powerPreference: 'high-performance'
                });
            } catch  {
                return;
            }
            const width = Math.max(host.clientWidth, 260);
            const height = Math.max(host.clientHeight, 260);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
            renderer.setSize(width, height);
            renderer.toneMapping = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ACESFilmicToneMapping"];
            renderer.toneMappingExposure = 1.2;
            renderer.domElement.style.width = '100%';
            renderer.domElement.style.height = '100%';
            renderer.domElement.style.display = 'block';
            host.appendChild(renderer.domElement);
            const scene = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Scene"]();
            const camera = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PerspectiveCamera"](36, width / height, 0.1, 50);
            camera.position.set(0, 0.25, 4.9);
            const ambient = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AmbientLight"](0xffffff, 0.65);
            scene.add(ambient);
            const keyLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DirectionalLight"](0xeef2ff, 2.4);
            keyLight.position.set(3.5, 4.5, 4);
            scene.add(keyLight);
            const orangeRim = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PointLight"](0xff5c00, 14, 14, 1.8);
            orangeRim.position.set(-2.6, -1.2, 2.5);
            scene.add(orangeRim);
            const backRim = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DirectionalLight"](0xff8533, 1.8);
            backRim.position.set(1.5, 2.2, -3.5);
            scene.add(backRim);
            const knurlTex = createKnurlTexture();
            const equipment = buildEquipmentGroup(model, knurlTex);
            scene.add(equipment);
            const baseRot = {
                x: equipment.rotation.x,
                y: equipment.rotation.y,
                z: equipment.rotation.z
            };
            const targetOffset = {
                x: 0,
                y: 0
            };
            const currentOffset = {
                x: 0,
                y: 0
            };
            let dragging = false;
            let lastPointer = {
                x: 0,
                y: 0
            };
            let autoSpin = 0;
            const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const onPointerDown = {
                "EquipmentCanvas.useEffect.onPointerDown": (e)=>{
                    if (!interactive) return;
                    dragging = true;
                    lastPointer = {
                        x: e.clientX,
                        y: e.clientY
                    };
                    e.currentTarget.setPointerCapture?.(e.pointerId);
                }
            }["EquipmentCanvas.useEffect.onPointerDown"];
            const onPointerMove = {
                "EquipmentCanvas.useEffect.onPointerMove": (e)=>{
                    if (interactive) {
                        if (!dragging) return;
                        const dx = e.clientX - lastPointer.x;
                        const dy = e.clientY - lastPointer.y;
                        lastPointer = {
                            x: e.clientX,
                            y: e.clientY
                        };
                        targetOffset.y += dx * 0.012;
                        targetOffset.x = Math.max(-0.85, Math.min(0.85, targetOffset.x + dy * 0.008));
                    } else if (!reducedMotion) {
                        const rect = host.getBoundingClientRect();
                        const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
                        const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
                        targetOffset.y = nx * 0.45;
                        targetOffset.x = ny * 0.25;
                    }
                }
            }["EquipmentCanvas.useEffect.onPointerMove"];
            const onPointerUp = {
                "EquipmentCanvas.useEffect.onPointerUp": ()=>{
                    dragging = false;
                }
            }["EquipmentCanvas.useEffect.onPointerUp"];
            const listenerTarget = interactive ? renderer.domElement : window;
            if (interactive) {
                renderer.domElement.addEventListener('pointerdown', onPointerDown);
                window.addEventListener('pointerup', onPointerUp);
                window.addEventListener('pointermove', onPointerMove);
            } else {
                window.addEventListener('pointermove', onPointerMove, {
                    passive: true
                });
            }
            const resizeObserver = new ResizeObserver({
                "EquipmentCanvas.useEffect": (entries)=>{
                    for (const entry of entries){
                        const w = Math.max(entry.contentRect.width, 200);
                        const h = Math.max(entry.contentRect.height, 200);
                        camera.aspect = w / h;
                        camera.updateProjectionMatrix();
                        renderer?.setSize(w, h);
                    }
                }
            }["EquipmentCanvas.useEffect"]);
            resizeObserver.observe(host);
            let rafId = 0;
            const clock = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Clock"]();
            const renderLoop = {
                "EquipmentCanvas.useEffect.renderLoop": ()=>{
                    rafId = requestAnimationFrame(renderLoop);
                    const delta = Math.min(clock.getDelta(), 0.05);
                    const elapsed = clock.elapsedTime;
                    if (!reducedMotion && (!interactive || !dragging)) {
                        autoSpin += delta * (interactive ? 0.35 : 0.26);
                    }
                    currentOffset.x += (targetOffset.x - currentOffset.x) * 0.08;
                    currentOffset.y += (targetOffset.y - currentOffset.y) * 0.08;
                    const scrollShift = reducedMotion ? 0 : scrollRef.current * 1.4;
                    equipment.rotation.x = baseRot.x + currentOffset.x;
                    equipment.rotation.y = baseRot.y + autoSpin + currentOffset.y + scrollShift;
                    equipment.position.y = reducedMotion ? 0 : Math.sin(elapsed * 1.35) * 0.075 - scrollRef.current * 0.35;
                    orangeRim.intensity = 12 + Math.sin(elapsed * 1.8) * 2.5;
                    renderer?.render(scene, camera);
                }
            }["EquipmentCanvas.useEffect.renderLoop"];
            renderLoop();
            return ({
                "EquipmentCanvas.useEffect": ()=>{
                    cancelAnimationFrame(rafId);
                    resizeObserver.disconnect();
                    if (interactive) {
                        renderer?.domElement.removeEventListener('pointerdown', onPointerDown);
                        window.removeEventListener('pointerup', onPointerUp);
                        window.removeEventListener('pointermove', onPointerMove);
                    } else {
                        window.removeEventListener('pointermove', onPointerMove);
                    }
                    equipment.traverse({
                        "EquipmentCanvas.useEffect": (obj)=>{
                            if (obj instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"]) {
                                obj.geometry.dispose();
                                if (Array.isArray(obj.material)) obj.material.forEach({
                                    "EquipmentCanvas.useEffect": (m)=>m.dispose()
                                }["EquipmentCanvas.useEffect"]);
                                else obj.material.dispose();
                            }
                        }
                    }["EquipmentCanvas.useEffect"]);
                    knurlTex.dispose();
                    renderer?.dispose();
                    if (renderer?.domElement.parentNode === host) {
                        host.removeChild(renderer.domElement);
                    }
                    void listenerTarget;
                }
            })["EquipmentCanvas.useEffect"];
        }
    }["EquipmentCanvas.useEffect"], [
        model,
        interactive,
        webglSupported
    ]);
    if (!webglSupported) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: `gym3d-fallback ${className}`,
            role: "img",
            "aria-label": label || `${model} 3D visual`,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$dumbbell$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Dumbbell$3e$__["Dumbbell"], {
                    size: 84,
                    strokeWidth: 1.3
                }, void 0, false, {
                    fileName: "[project]/src/Gym3D.tsx",
                    lineNumber: 464,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: model.toUpperCase()
                }, void 0, false, {
                    fileName: "[project]/src/Gym3D.tsx",
                    lineNumber: 465,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/Gym3D.tsx",
            lineNumber: 463,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: hostRef,
        className: `gym3d-stage ${interactive ? 'is-interactive' : ''} ${className}`,
        role: "img",
        "aria-label": label || `Interactive 3D ${model} model`
    }, void 0, false, {
        fileName: "[project]/src/Gym3D.tsx",
        lineNumber: 471,
        columnNumber: 5
    }, this);
}
_s(EquipmentCanvas, "oZpUqSF+m9J7wRU/WTJWkzuxegA=");
_c = EquipmentCanvas;
var _c;
__turbopack_context__.k.register(_c, "EquipmentCanvas");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);

//# sourceMappingURL=src_Gym3D_tsx_1-zmv0yis9i7c._.js.map