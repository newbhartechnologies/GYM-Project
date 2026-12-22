(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/Operations.tsx [app-client] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Attendance",
    ()=>Attendance,
    "Finance",
    ()=>Finance,
    "MemberCard",
    ()=>MemberCard,
    "Members",
    ()=>Members,
    "Renewals",
    ()=>Renewals
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calendar-days.mjs [app-client] (ecmascript) <export default as CalendarDays>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/download.mjs [app-client] (ecmascript) <export default as Download>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/flame.mjs [app-client] (ecmascript) <export default as Flame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$qr$2d$code$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__QrCode$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/qr-code.mjs [app-client] (ecmascript) <export default as QrCode>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trash.mjs [app-client] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trophy.mjs [app-client] (ecmascript) <export default as Trophy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$qrcode$2f$lib$2f$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/qrcode/lib/browser.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/Public.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/model.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$WorkspaceBackend$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/WorkspaceBackend.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$demoBackend$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/demoBackend.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$router$2f$dist$2f$development$2f$chunk$2d$Z7SQORRT$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-router/dist/development/chunk-Z7SQORRT.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Workspace$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/Workspace.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Club$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/Club.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature(), _s5 = __turbopack_context__.k.signature(), _s6 = __turbopack_context__.k.signature();
;
;
;
;
;
;
;
;
;
;
function MemberOptions({ members }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                value: "",
                children: "Select member"
            }, void 0, false, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 13,
                columnNumber: 12
            }, this),
            members.map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                    value: m.id,
                    children: m.name
                }, m.id, false, {
                    fileName: "[project]/src/Operations.tsx",
                    lineNumber: 13,
                    columnNumber: 69
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/src/Operations.tsx",
        lineNumber: 13,
        columnNumber: 10
    }, this);
}
_c = MemberOptions;
const weekdays = [
    'Sun',
    'Mon',
    'Tue',
    'Wed',
    'Thu',
    'Fri',
    'Sat'
];
function Members({ data, gym, role, demo, reload, exportRows, staffProfiles }) {
    _s();
    const { db, rpc } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$WorkspaceBackend$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWorkspaceBackend"])();
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [filter, setFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [page, setPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [chosen, setChosen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const member = data.members.find((m)=>m.id === chosen);
    const today = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localDay"])(gym.timezone);
    const shown = data.members.filter((m)=>(!filter || m.status === filter) && [
            m.name,
            m.phone,
            m.id
        ].some((v)=>v.toLowerCase().includes(query.toLowerCase().trim()))).sort((a, b)=>a.name.localeCompare(b.name));
    const pageSize = 8;
    const index = Math.min(page, Math.max(0, Math.ceil(shown.length / pageSize) - 1));
    const staff = [
        'owner',
        'manager',
        'reception'
    ].includes(role);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: role === 'trainer' ? 'Assigned members' : 'Member directory',
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "toolbar",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Workspace$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SearchBox"], {
                                value: query,
                                onChange: (v)=>{
                                    setQuery(v);
                                    setPage(0);
                                },
                                label: "Search members"
                            }, void 0, false, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 29,
                                columnNumber: 30
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                "aria-label": "Filter member status",
                                value: filter,
                                onChange: (e)=>{
                                    setFilter(e.target.value);
                                    setPage(0);
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "",
                                        children: "All statuses"
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 30,
                                        columnNumber: 119
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "active",
                                        children: "Active"
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 30,
                                        columnNumber: 157
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "suspended",
                                        children: "Suspended"
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 30,
                                        columnNumber: 195
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "archived",
                                        children: "Archived"
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 30,
                                        columnNumber: 239
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 30,
                                columnNumber: 7
                            }, this),
                            role === 'owner' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "button secondary",
                                onClick: exportRows,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__["Download"], {
                                        size: 16
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 31,
                                        columnNumber: 86
                                    }, this),
                                    " Export CSV"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 31,
                                columnNumber: 28
                            }, this),
                            staff && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "button primary",
                                onClick: ()=>setChosen('new'),
                                children: "Add member"
                            }, void 0, false, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 32,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 29,
                        columnNumber: 5
                    }, this),
                    shown.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Workspace$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Table"], {
                        headers: [
                            'Member',
                            'Status',
                            'Membership',
                            'Action'
                        ],
                        children: shown.slice(index * pageSize, (index + 1) * pageSize).map((m)=>{
                            const term = [
                                ...data.memberships
                            ].filter((t)=>t.member_id === m.id).sort((a, b)=>b.ends.localeCompare(a.ends))[0];
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "member-cell",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "avatar",
                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initials"])(m.name)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/Operations.tsx",
                                                    lineNumber: 35,
                                                    columnNumber: 62
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                            children: m.name
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/Operations.tsx",
                                                            lineNumber: 35,
                                                            columnNumber: 117
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                            children: m.phone || m.id.slice(0, 8)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/Operations.tsx",
                                                            lineNumber: 35,
                                                            columnNumber: 132
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/Operations.tsx",
                                                    lineNumber: 35,
                                                    columnNumber: 112
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/Operations.tsx",
                                            lineNumber: 35,
                                            columnNumber: 33
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 35,
                                        columnNumber: 29
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: 'status ' + m.status,
                                            children: m.status
                                        }, void 0, false, {
                                            fileName: "[project]/src/Operations.tsx",
                                            lineNumber: 35,
                                            columnNumber: 196
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 35,
                                        columnNumber: 192
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                        children: term ? (term.ends < today ? 'Expired ' : 'Ends ') + term.ends : '—'
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 35,
                                        columnNumber: 257
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            className: "button secondary",
                                            onClick: ()=>setChosen(m.id),
                                            children: "View"
                                        }, void 0, false, {
                                            fileName: "[project]/src/Operations.tsx",
                                            lineNumber: 35,
                                            columnNumber: 339
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 35,
                                        columnNumber: 335
                                    }, this)
                                ]
                            }, m.id, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 35,
                                columnNumber: 14
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 33,
                        columnNumber: 21
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "empty",
                        children: "No members match your search."
                    }, void 0, false, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 36,
                        columnNumber: 19
                    }, this),
                    shown.length > pageSize && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "toolbar pager",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "button secondary",
                                disabled: index === 0,
                                onClick: ()=>setPage(index - 1),
                                children: "Previous"
                            }, void 0, false, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 37,
                                columnNumber: 64
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "Page ",
                                    index + 1,
                                    " of ",
                                    Math.ceil(shown.length / pageSize)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 37,
                                columnNumber: 174
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "button secondary",
                                disabled: (index + 1) * pageSize >= shown.length,
                                onClick: ()=>setPage(index + 1),
                                children: "Next"
                            }, void 0, false, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 37,
                                columnNumber: 239
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 37,
                        columnNumber: 33
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 28,
                columnNumber: 12
            }, this),
            chosen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "dashboard-grid",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                        title: member?.name ?? 'New admission',
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "button secondary",
                                onClick: ()=>setChosen(null),
                                children: "Close profile"
                            }, void 0, false, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 40,
                                columnNumber: 5
                            }, this),
                            member && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: [
                                            "Member ID ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                children: member.id
                                            }, void 0, false, {
                                                fileName: "[project]/src/Operations.tsx",
                                                lineNumber: 41,
                                                columnNumber: 31
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 41,
                                        columnNumber: 18
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: [
                                            data.attendance.filter((a)=>a.member_id === member.id).length,
                                            " verified visits"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 41,
                                        columnNumber: 59
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 41,
                                columnNumber: 16
                            }, this),
                            staff && (role === 'owner' || !member || member.status === 'active') && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
                                label: member ? 'Save member' : 'Add member',
                                submit: async (v)=>{
                                    const id = await rpc('save_member', {
                                        g: gym.id,
                                        m: member?.id ?? null,
                                        n: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'name'),
                                        ph: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'phone'),
                                        st: role === 'owner' ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'status') : 'active',
                                        days: v.getAll('day').map(Number)
                                    });
                                    await reload();
                                    setChosen(id);
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        children: [
                                            "Name",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                name: "name",
                                                required: true,
                                                minLength: 2,
                                                maxLength: 100,
                                                defaultValue: member?.name
                                            }, void 0, false, {
                                                fileName: "[project]/src/Operations.tsx",
                                                lineNumber: 45,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 45,
                                        columnNumber: 8
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        children: [
                                            "Phone",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                name: "phone",
                                                type: "tel",
                                                maxLength: 30,
                                                defaultValue: member?.phone
                                            }, void 0, false, {
                                                fileName: "[project]/src/Operations.tsx",
                                                lineNumber: 45,
                                                columnNumber: 126
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 45,
                                        columnNumber: 114
                                    }, this),
                                    role === 'owner' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        children: [
                                            "Status",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                name: "status",
                                                defaultValue: member?.status ?? 'active',
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "active",
                                                        children: "Active"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/Operations.tsx",
                                                        lineNumber: 46,
                                                        columnNumber: 105
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "suspended",
                                                        children: "Suspended"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/Operations.tsx",
                                                        lineNumber: 46,
                                                        columnNumber: 143
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "archived",
                                                        children: "Archived"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/Operations.tsx",
                                                        lineNumber: 46,
                                                        columnNumber: 187
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/Operations.tsx",
                                                lineNumber: 46,
                                                columnNumber: 41
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 46,
                                        columnNumber: 28
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("fieldset", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("legend", {
                                                children: "Scheduled workout days"
                                            }, void 0, false, {
                                                fileName: "[project]/src/Operations.tsx",
                                                lineNumber: 47,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "weekday-options",
                                                children: weekdays.map((day, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "checkbox",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "checkbox",
                                                                name: "day",
                                                                value: i,
                                                                defaultChecked: (member?.schedule ?? [
                                                                    1,
                                                                    2,
                                                                    3,
                                                                    4,
                                                                    5,
                                                                    6
                                                                ]).includes(i)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/Operations.tsx",
                                                                lineNumber: 47,
                                                                columnNumber: 152
                                                            }, this),
                                                            day
                                                        ]
                                                    }, day, true, {
                                                        fileName: "[project]/src/Operations.tsx",
                                                        lineNumber: 47,
                                                        columnNumber: 114
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/Operations.tsx",
                                                lineNumber: 47,
                                                columnNumber: 56
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 47,
                                        columnNumber: 7
                                    }, this)
                                ]
                            }, chosen, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 42,
                                columnNumber: 78
                            }, this),
                            demo && role === 'owner' && member && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
                                label: "Delete demo member",
                                submit: async (v)=>{
                                    if (!v.has('confirm')) throw new Error('Confirm the demo deletion.');
                                    await rpc('delete_demo_member', {
                                        g: gym.id,
                                        m: member.id
                                    });
                                    await reload();
                                    setChosen(null);
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "checkbox",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            name: "confirm",
                                            type: "checkbox",
                                            required: true
                                        }, void 0, false, {
                                            fileName: "[project]/src/Operations.tsx",
                                            lineNumber: 52,
                                            columnNumber: 36
                                        }, this),
                                        " Remove this fictional member"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/Operations.tsx",
                                    lineNumber: 52,
                                    columnNumber: 8
                                }, this)
                            }, 'delete-' + member.id, false, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 49,
                                columnNumber: 42
                            }, this),
                            role === 'owner' && member && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
                                label: "Assign trainer",
                                submit: async (v)=>{
                                    await rpc('assign_trainer', {
                                        g: gym.id,
                                        m: member.id,
                                        t: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'trainer') || null
                                    });
                                    await reload();
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    children: [
                                        "Trainer account",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                            name: "trainer",
                                            defaultValue: member.trainer_id ?? '',
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: "",
                                                    children: "Unassigned"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/Operations.tsx",
                                                    lineNumber: 54,
                                                    columnNumber: 91
                                                }, this),
                                                data.gym_users.filter((u)=>u.role === 'trainer').map((u)=>{
                                                    const profile = staffProfiles.find((s)=>s.user_id === u.user_id);
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: u.user_id,
                                                        children: profile ? `${profile.name}${profile.specialty ? ' · ' + profile.specialty : ''}` : u.user_id
                                                    }, u.user_id, false, {
                                                        fileName: "[project]/src/Operations.tsx",
                                                        lineNumber: 56,
                                                        columnNumber: 16
                                                    }, this);
                                                })
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/Operations.tsx",
                                            lineNumber: 54,
                                            columnNumber: 29
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/Operations.tsx",
                                    lineNumber: 54,
                                    columnNumber: 7
                                }, this)
                            }, 'trainer-' + member.id, false, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 53,
                                columnNumber: 36
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 39,
                        columnNumber: 46
                    }, this),
                    member && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                        title: "Membership history",
                        children: [
                            data.memberships.filter((t)=>t.member_id === member.id).map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "listing",
                                    children: [
                                        data.plans.find((p)=>p.id === t.plan_id)?.name ?? 'Membership',
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                            children: [
                                                t.starts,
                                                " – ",
                                                t.ends
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/Operations.tsx",
                                            lineNumber: 59,
                                            columnNumber: 214
                                        }, this)
                                    ]
                                }, t.id, true, {
                                    fileName: "[project]/src/Operations.tsx",
                                    lineNumber: 59,
                                    columnNumber: 116
                                }, this)),
                            staff && member.status === 'active' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Renewal, {
                                gym: gym.id,
                                reload: reload,
                                plans: data.plans,
                                memberId: member.id,
                                demo: demo
                            }, void 0, false, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 60,
                                columnNumber: 47
                            }, this),
                            role === 'owner' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
                                label: "Schedule membership freeze",
                                submit: async (v)=>{
                                    const { error } = await db.from('membership_freezes').insert({
                                        gym_id: gym.id,
                                        member_id: member.id,
                                        starts: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'starts'),
                                        ends: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'ends'),
                                        protects_streak: v.has('protect')
                                    });
                                    if (error) throw error;
                                    await reload();
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        children: [
                                            "Freeze starts",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "date",
                                                name: "starts",
                                                required: true
                                            }, void 0, false, {
                                                fileName: "[project]/src/Operations.tsx",
                                                lineNumber: 65,
                                                columnNumber: 30
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 65,
                                        columnNumber: 10
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        children: [
                                            "Freeze ends",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "date",
                                                name: "ends",
                                                required: true
                                            }, void 0, false, {
                                                fileName: "[project]/src/Operations.tsx",
                                                lineNumber: 65,
                                                columnNumber: 99
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 65,
                                        columnNumber: 81
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "checkbox",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                name: "protect",
                                                type: "checkbox",
                                                defaultChecked: true
                                            }, void 0, false, {
                                                fileName: "[project]/src/Operations.tsx",
                                                lineNumber: 65,
                                                columnNumber: 176
                                            }, this),
                                            " Protect streak"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 65,
                                        columnNumber: 148
                                    }, this)
                                ]
                            }, 'freeze-' + member.id, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 61,
                                columnNumber: 28
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 59,
                        columnNumber: 16
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 39,
                columnNumber: 14
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Operations.tsx",
        lineNumber: 28,
        columnNumber: 10
    }, this);
}
_s(Members, "/pI7E2KsTm6ATMwbhCTVA9dmraM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$WorkspaceBackend$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWorkspaceBackend"]
    ];
});
_c1 = Members;
function Renewal({ gym, reload, plans, memberId, demo }) {
    _s1();
    const { rpc } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$WorkspaceBackend$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWorkspaceBackend"])();
    const [request, setRequest] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "Renewal.useState": ()=>crypto.randomUUID()
    }["Renewal.useState"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
        label: "Activate or renew membership",
        submit: async (v)=>{
            await rpc(demo && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'transition') === 'upgrade' ? 'upgrade_demo_plan' : 'renew_membership', {
                g: gym,
                m: memberId,
                p: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'plan'),
                request
            });
            await reload();
            setRequest(crypto.randomUUID());
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: [
                    "Membership plan",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                        name: "plan",
                        required: true,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "",
                                children: "Select plan"
                            }, void 0, false, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 74,
                                columnNumber: 57
                            }, this),
                            plans.filter((p)=>p.active).map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: p.id,
                                    children: [
                                        p.name,
                                        " · ",
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["money"])(p.price)
                                    ]
                                }, p.id, true, {
                                    fileName: "[project]/src/Operations.tsx",
                                    lineNumber: 74,
                                    columnNumber: 132
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 74,
                        columnNumber: 28
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 74,
                columnNumber: 6
            }, this),
            demo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: [
                    "Change type",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                        name: "transition",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "renew",
                                children: "Renew after current term"
                            }, void 0, false, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 75,
                                columnNumber: 56
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "upgrade",
                                children: "Upgrade and start today"
                            }, void 0, false, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 75,
                                columnNumber: 111
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 75,
                        columnNumber: 30
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 75,
                columnNumber: 12
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Operations.tsx",
        lineNumber: 71,
        columnNumber: 10
    }, this);
}
_s1(Renewal, "51mn3V3s4MOWpU1NZnPvcI8+mdA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$WorkspaceBackend$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWorkspaceBackend"]
    ];
});
_c2 = Renewal;
function Finance({ data, gym, role, demo, memberId, reload, view, logo }) {
    _s2();
    const { db, rpc } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$WorkspaceBackend$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWorkspaceBackend"])();
    const [refundRequest, setRefundRequest] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "Finance.useState": ()=>crypto.randomUUID()
    }["Finance.useState"]);
    const [edit, setEdit] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [receipt, setReceipt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [request, setRequest] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "Finance.useState": ()=>crypto.randomUUID()
    }["Finance.useState"]);
    const plan = data.plans.find((p)=>p.id === edit);
    if (view === 'plans') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "dashboard-grid",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Membership plans",
                children: data.plans.length ? data.plans.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "listing",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: p.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 85,
                                        columnNumber: 179
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: [
                                            p.days,
                                            " days · ",
                                            p.active ? 'Active' : 'Inactive'
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 85,
                                        columnNumber: 194
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 85,
                                columnNumber: 173
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["money"])(p.price),
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "button secondary",
                                        onClick: ()=>setEdit(p.id),
                                        children: "Edit"
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 85,
                                        columnNumber: 289
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 85,
                                columnNumber: 266
                            }, this)
                        ]
                    }, p.id, true, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 85,
                        columnNumber: 137
                    }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: "No membership plans yet."
                }, void 0, false, {
                    fileName: "[project]/src/Operations.tsx",
                    lineNumber: 85,
                    columnNumber: 386
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 85,
                columnNumber: 64
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: plan ? 'Edit plan' : 'Add plan',
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
                        label: "Save plan",
                        submit: async (v)=>{
                            const promo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'promo');
                            const values = {
                                gym_id: gym.id,
                                name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'name'),
                                days: Number((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'days')),
                                price: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["paise"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'price')),
                                active: v.has('active'),
                                public_visible: v.has('public'),
                                public_description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'description'),
                                participants: Number((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'participants')),
                                admission_fee: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["paise"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'admission')),
                                promotional_price: promo ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["paise"])(promo) : null,
                                offer_starts: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'offer_starts') || null,
                                offer_ends: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'offer_ends') || null
                            };
                            const table = db.from('membership_plans');
                            const { error } = await (plan ? table.update(values).eq('gym_id', gym.id).eq('id', plan.id) : table.insert(values));
                            if (error) throw error;
                            await reload();
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Name",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        name: "name",
                                        required: true,
                                        minLength: 2,
                                        maxLength: 100,
                                        defaultValue: plan?.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 94,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 94,
                                columnNumber: 8
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Duration (days)",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        name: "days",
                                        type: "number",
                                        min: 1,
                                        max: 3650,
                                        required: true,
                                        defaultValue: plan?.days
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 94,
                                        columnNumber: 134
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 94,
                                columnNumber: 112
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Regular price (₹)",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        name: "price",
                                        type: "number",
                                        min: 0,
                                        step: "0.01",
                                        required: true,
                                        defaultValue: plan ? plan.price / 100 : undefined
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 94,
                                        columnNumber: 254
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 94,
                                columnNumber: 230
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Admission fee (₹)",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        name: "admission",
                                        type: "number",
                                        min: 0,
                                        step: ".01",
                                        required: true,
                                        defaultValue: (plan?.admission_fee ?? 0) / 100
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 95,
                                        columnNumber: 29
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 95,
                                columnNumber: 5
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Participants",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        name: "participants",
                                        defaultValue: plan?.participants ?? 1,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "1",
                                                children: "One participant"
                                            }, void 0, false, {
                                                fileName: "[project]/src/Operations.tsx",
                                                lineNumber: 96,
                                                columnNumber: 89
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "2",
                                                children: "Two participants"
                                            }, void 0, false, {
                                                fileName: "[project]/src/Operations.tsx",
                                                lineNumber: 96,
                                                columnNumber: 131
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 96,
                                        columnNumber: 24
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 96,
                                columnNumber: 5
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Promotional price (₹)",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        name: "promo",
                                        type: "number",
                                        min: 0,
                                        step: ".01",
                                        defaultValue: plan?.promotional_price == null ? '' : plan.promotional_price / 100
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 97,
                                        columnNumber: 33
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 97,
                                columnNumber: 5
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "club-edit-fields",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        children: [
                                            "Promo starts",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                name: "offer_starts",
                                                type: "date",
                                                defaultValue: plan?.offer_starts ?? ''
                                            }, void 0, false, {
                                                fileName: "[project]/src/Operations.tsx",
                                                lineNumber: 98,
                                                columnNumber: 58
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 98,
                                        columnNumber: 39
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        children: [
                                            "Promo ends",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                name: "offer_ends",
                                                type: "date",
                                                defaultValue: plan?.offer_ends ?? ''
                                            }, void 0, false, {
                                                fileName: "[project]/src/Operations.tsx",
                                                lineNumber: 98,
                                                columnNumber: 161
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 98,
                                        columnNumber: 144
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 98,
                                columnNumber: 5
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Public description, facilities and benefits",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                        name: "description",
                                        maxLength: 1200,
                                        defaultValue: plan?.public_description
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 99,
                                        columnNumber: 55
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 99,
                                columnNumber: 5
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "checkbox",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "checkbox",
                                        name: "active",
                                        defaultChecked: plan?.active ?? true
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 99,
                                        columnNumber: 178
                                    }, this),
                                    " Active"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 99,
                                columnNumber: 150
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "checkbox",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "checkbox",
                                        name: "public",
                                        defaultChecked: plan?.public_visible
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 99,
                                        columnNumber: 297
                                    }, this),
                                    " Publish on the club website"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 99,
                                columnNumber: 269
                            }, this)
                        ]
                    }, edit, true, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 86,
                        columnNumber: 53
                    }, this),
                    plan && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "button secondary back-button",
                        onClick: ()=>setEdit(''),
                        children: "Add another plan"
                    }, void 0, false, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 99,
                        columnNumber: 431
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 86,
                columnNumber: 6
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Operations.tsx",
        lineNumber: 85,
        columnNumber: 32
    }, this);
    if (view === 'expenses') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "dashboard-grid",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Recorded expenses",
                children: data.expenses.length ? data.expenses.map((e)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "listing",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    e.description,
                                    e.category && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: e.category
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 100,
                                        columnNumber: 219
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 100,
                                columnNumber: 183
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "actions",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["money"])(e.amount ?? 0)
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 100,
                                        columnNumber: 280
                                    }, this),
                                    demo && role === 'owner' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "button secondary",
                                        "aria-label": `Delete expense ${e.description}`,
                                        onClick: async ()=>{
                                            const { error } = await db.from('expenses').delete().eq('gym_id', gym.id).eq('id', e.id);
                                            if (error) {
                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pushToast"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["message"])(error), 'error');
                                                return;
                                            }
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pushToast"])('Demo expense removed.', 'info');
                                            await reload();
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                            size: 15
                                        }, void 0, false, {
                                            fileName: "[project]/src/Operations.tsx",
                                            lineNumber: 104,
                                            columnNumber: 6
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 100,
                                        columnNumber: 336
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 100,
                                columnNumber: 254
                            }, this)
                        ]
                    }, e.id, true, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 100,
                        columnNumber: 147
                    }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: "No expenses recorded."
                }, void 0, false, {
                    fileName: "[project]/src/Operations.tsx",
                    lineNumber: 104,
                    columnNumber: 52
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 100,
                columnNumber: 67
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Record an expense",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
                    label: "Record expense",
                    submit: async (v)=>{
                        const { error } = await db.from('expenses').insert({
                            gym_id: gym.id,
                            description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'description'),
                            category: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'category'),
                            amount: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["paise"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'amount'))
                        });
                        if (error) throw error;
                        await reload();
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            children: [
                                "Description",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    name: "description",
                                    required: true,
                                    minLength: 2,
                                    maxLength: 200
                                }, void 0, false, {
                                    fileName: "[project]/src/Operations.tsx",
                                    lineNumber: 109,
                                    columnNumber: 26
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/Operations.tsx",
                            lineNumber: 109,
                            columnNumber: 8
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            children: [
                                "Category",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                    name: "category",
                                    defaultValue: "other",
                                    children: [
                                        'rent',
                                        'utilities',
                                        'equipment',
                                        'staff',
                                        'marketing',
                                        'maintenance',
                                        'other'
                                    ].map((category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            children: category
                                        }, category, false, {
                                            fileName: "[project]/src/Operations.tsx",
                                            lineNumber: 109,
                                            columnNumber: 250
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/Operations.tsx",
                                    lineNumber: 109,
                                    columnNumber: 115
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/Operations.tsx",
                            lineNumber: 109,
                            columnNumber: 100
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            children: [
                                "Amount (₹)",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    name: "amount",
                                    type: "number",
                                    min: ".01",
                                    step: ".01",
                                    required: true
                                }, void 0, false, {
                                    fileName: "[project]/src/Operations.tsx",
                                    lineNumber: 109,
                                    columnNumber: 328
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/Operations.tsx",
                            lineNumber: 109,
                            columnNumber: 311
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/Operations.tsx",
                    lineNumber: 105,
                    columnNumber: 39
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 105,
                columnNumber: 6
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Operations.tsx",
        lineNumber: 100,
        columnNumber: 35
    }, this);
    const terms = data.memberships.filter((t)=>(role !== 'member' || t.member_id === memberId) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["balance"])(t, data.payments, data.payment_refunds) > 0);
    const payments = data.payments.filter((p)=>role !== 'member' || p.member_id === memberId).sort((a, b)=>b.created_at.localeCompare(a.created_at));
    const picked = payments.find((p)=>p.id === receipt);
    const refunds = data.payment_refunds.filter((r)=>r.payment_id === picked?.id);
    const refundable = (picked?.amount ?? 0) - refunds.reduce((sum, r)=>sum + r.amount, 0);
    const paidTerm = data.memberships.find((t)=>t.id === picked?.membership_id);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "dashboard-grid",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                        title: "Outstanding balances",
                        children: terms.length ? terms.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "listing",
                                children: [
                                    data.members.find((m)=>m.id === t.member_id)?.name ?? 'Member',
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["money"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["balance"])(t, data.payments, data.payment_refunds))
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 116,
                                        columnNumber: 209
                                    }, this)
                                ]
                            }, t.id, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 116,
                                columnNumber: 111
                            }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: "No outstanding balances."
                        }, void 0, false, {
                            fileName: "[project]/src/Operations.tsx",
                            lineNumber: 116,
                            columnNumber: 278
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 116,
                        columnNumber: 44
                    }, this),
                    role !== 'member' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                        title: "Collect a fee",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
                            label: "Record payment",
                            success: demo ? 'Simulated payment recorded.' : 'Saved successfully.',
                            submit: async (v)=>{
                                const id = await rpc('collect_payment', {
                                    g: gym.id,
                                    subscription: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'term'),
                                    value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["paise"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'amount')),
                                    payment_method: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'method'),
                                    request
                                });
                                await reload();
                                setReceipt(id);
                                setRequest(crypto.randomUUID());
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    children: [
                                        "Membership balance",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                            name: "term",
                                            required: true,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: "",
                                                    children: "Select membership"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/Operations.tsx",
                                                    lineNumber: 120,
                                                    columnNumber: 60
                                                }, this),
                                                terms.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: t.id,
                                                        children: [
                                                            data.members.find((m)=>m.id === t.member_id)?.name,
                                                            " · ",
                                                            t.starts,
                                                            " · ",
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["money"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["balance"])(t, data.payments, data.payment_refunds))
                                                        ]
                                                    }, t.id, true, {
                                                        fileName: "[project]/src/Operations.tsx",
                                                        lineNumber: 120,
                                                        columnNumber: 119
                                                    }, this))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/Operations.tsx",
                                            lineNumber: 120,
                                            columnNumber: 31
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/Operations.tsx",
                                    lineNumber: 120,
                                    columnNumber: 6
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    children: [
                                        "Amount (₹)",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            name: "amount",
                                            type: "number",
                                            min: ".01",
                                            step: ".01",
                                            required: true
                                        }, void 0, false, {
                                            fileName: "[project]/src/Operations.tsx",
                                            lineNumber: 120,
                                            columnNumber: 318
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/Operations.tsx",
                                    lineNumber: 120,
                                    columnNumber: 301
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    children: [
                                        "Method",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                            name: "method",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: "cash",
                                                    children: "Cash"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/Operations.tsx",
                                                    lineNumber: 120,
                                                    columnNumber: 427
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: "upi",
                                                    children: "UPI"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/Operations.tsx",
                                                    lineNumber: 120,
                                                    columnNumber: 461
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/Operations.tsx",
                                            lineNumber: 120,
                                            columnNumber: 405
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/Operations.tsx",
                                    lineNumber: 120,
                                    columnNumber: 392
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/Operations.tsx",
                            lineNumber: 117,
                            columnNumber: 54
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 117,
                        columnNumber: 25
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 116,
                columnNumber: 12
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Payment history",
                children: payments.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Workspace$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Table"], {
                    headers: [
                        'Date',
                        'Member',
                        'Amount',
                        'Method',
                        'Receipt'
                    ],
                    children: payments.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localDay"])(gym.timezone, new Date(p.created_at))
                                }, void 0, false, {
                                    fileName: "[project]/src/Operations.tsx",
                                    lineNumber: 121,
                                    columnNumber: 150
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    children: data.members.find((m)=>m.id === p.member_id)?.name
                                }, void 0, false, {
                                    fileName: "[project]/src/Operations.tsx",
                                    lineNumber: 121,
                                    columnNumber: 206
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["money"])(p.amount)
                                }, void 0, false, {
                                    fileName: "[project]/src/Operations.tsx",
                                    lineNumber: 121,
                                    columnNumber: 267
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    children: p.method.toUpperCase()
                                }, void 0, false, {
                                    fileName: "[project]/src/Operations.tsx",
                                    lineNumber: 121,
                                    columnNumber: 293
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "button secondary",
                                        onClick: ()=>setReceipt(p.id),
                                        children: "View receipt"
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 121,
                                        columnNumber: 330
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/Operations.tsx",
                                    lineNumber: 121,
                                    columnNumber: 326
                                }, this)
                            ]
                        }, p.id, true, {
                            fileName: "[project]/src/Operations.tsx",
                            lineNumber: 121,
                            columnNumber: 135
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/Operations.tsx",
                    lineNumber: 121,
                    columnNumber: 53
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: "No payments recorded."
                }, void 0, false, {
                    fileName: "[project]/src/Operations.tsx",
                    lineNumber: 121,
                    columnNumber: 444
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 121,
                columnNumber: 3
            }, this),
            picked && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "panel receipt",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Club$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ClubMark"], {
                        name: gym.name,
                        logo: logo
                    }, void 0, false, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 122,
                        columnNumber: 49
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "Payment receipt"
                    }, void 0, false, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 122,
                        columnNumber: 88
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: gym.name
                    }, void 0, false, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 122,
                        columnNumber: 112
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Reference ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                children: picked.id
                            }, void 0, false, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 122,
                                columnNumber: 142
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 122,
                        columnNumber: 129
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: data.members.find((m)=>m.id === picked.member_id)?.name
                    }, void 0, false, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 122,
                        columnNumber: 170
                    }, this),
                    paidTerm && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Membership validity ",
                            paidTerm.starts,
                            " – ",
                            paidTerm.ends
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 123,
                        columnNumber: 16
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localDay"])(gym.timezone, new Date(picked.created_at)),
                            " · ",
                            picked.method.toUpperCase()
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 123,
                        columnNumber: 79
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["money"])(picked.amount)
                    }, void 0, false, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 123,
                        columnNumber: 170
                    }, this),
                    refunds.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Recorded refunds ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["money"])(picked.amount - refundable)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 124,
                        columnNumber: 26
                    }, this),
                    demo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Fictional demo receipt"
                    }, void 0, false, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 124,
                        columnNumber: 93
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "actions",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "button primary",
                                onClick: ()=>window.print(),
                                children: "Print or save as PDF"
                            }, void 0, false, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 124,
                                columnNumber: 148
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "button secondary",
                                onClick: ()=>setReceipt(''),
                                children: "Close"
                            }, void 0, false, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 124,
                                columnNumber: 243
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 124,
                        columnNumber: 123
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 122,
                columnNumber: 14
            }, this),
            picked && role === 'owner' && refundable > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: demo ? 'Simulate a refund' : 'Record an issued refund',
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
                    label: "Save refund record",
                    submit: async (v)=>{
                        await rpc('record_payment_refund', {
                            g: gym.id,
                            p: picked.id,
                            refund_amount: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["paise"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'amount')),
                            refund_reason: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'reason'),
                            request: refundRequest
                        });
                        await reload();
                        setRefundRequest(crypto.randomUUID());
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: [
                                "Use this after returning the money to the member. Refundable balance ",
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["money"])(refundable),
                                "."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/Operations.tsx",
                            lineNumber: 127,
                            columnNumber: 6
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            children: [
                                "Amount (₹)",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    name: "amount",
                                    type: "number",
                                    min: ".01",
                                    max: refundable / 100,
                                    step: ".01",
                                    required: true
                                }, void 0, false, {
                                    fileName: "[project]/src/Operations.tsx",
                                    lineNumber: 127,
                                    columnNumber: 119
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/Operations.tsx",
                            lineNumber: 127,
                            columnNumber: 102
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            children: [
                                "Reason",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    name: "reason",
                                    minLength: 4,
                                    maxLength: 300,
                                    required: true
                                }, void 0, false, {
                                    fileName: "[project]/src/Operations.tsx",
                                    lineNumber: 127,
                                    columnNumber: 227
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/Operations.tsx",
                            lineNumber: 127,
                            columnNumber: 214
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "checkbox",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "checkbox",
                                    required: true
                                }, void 0, false, {
                                    fileName: "[project]/src/Operations.tsx",
                                    lineNumber: 128,
                                    columnNumber: 33
                                }, this),
                                " Confirm money was returned to the member"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/Operations.tsx",
                            lineNumber: 128,
                            columnNumber: 5
                        }, this)
                    ]
                }, picked.id, true, {
                    fileName: "[project]/src/Operations.tsx",
                    lineNumber: 125,
                    columnNumber: 114
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 125,
                columnNumber: 48
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Operations.tsx",
        lineNumber: 116,
        columnNumber: 10
    }, this);
}
_s2(Finance, "i47JjEjub6uv7XPN4gkwdQCXTrQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$WorkspaceBackend$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWorkspaceBackend"]
    ];
});
_c3 = Finance;
function Renewals({ gym, data, role, memberId, demo, reload }) {
    _s3();
    const { rpc } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$WorkspaceBackend$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWorkspaceBackend"])();
    const onlyOwn = role === 'member';
    const rows = data.renewal_requests.filter((row)=>!onlyOwn || row.member_id === memberId);
    const pending = rows.some((row)=>row.status === 'pending');
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "dashboard-grid",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Membership renewal requests",
                children: rows.length ? rows.map((row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                        className: "nested",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: data.members.find((m)=>m.id === row.member_id)?.name ?? 'Member'
                            }, void 0, false, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 136,
                                columnNumber: 5
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    data.plans.find((p)=>p.id === row.plan_id)?.name ?? 'Membership',
                                    " · ",
                                    row.status
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 136,
                                columnNumber: 74
                            }, this),
                            !onlyOwn && row.status === 'pending' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
                                label: "Record decision",
                                submit: async (v)=>{
                                    await rpc('review_membership_renewal', {
                                        g: gym.id,
                                        r: row.id,
                                        approved: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'decision') === 'approve'
                                    });
                                    await reload();
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    children: [
                                        "Decision",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                            name: "decision",
                                            defaultValue: "",
                                            required: true,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: "",
                                                    children: "Select decision"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/Operations.tsx",
                                                    lineNumber: 138,
                                                    columnNumber: 71
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: "approve",
                                                    children: "Approve and create membership"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/Operations.tsx",
                                                    lineNumber: 138,
                                                    columnNumber: 112
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: "decline",
                                                    children: "Decline request"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/Operations.tsx",
                                                    lineNumber: 138,
                                                    columnNumber: 174
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/Operations.tsx",
                                            lineNumber: 138,
                                            columnNumber: 22
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/Operations.tsx",
                                    lineNumber: 138,
                                    columnNumber: 7
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 137,
                                columnNumber: 40
                            }, this)
                        ]
                    }, row.id, true, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 135,
                        columnNumber: 112
                    }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: "No renewal requests."
                }, void 0, false, {
                    fileName: "[project]/src/Operations.tsx",
                    lineNumber: 139,
                    columnNumber: 31
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 135,
                columnNumber: 42
            }, this),
            onlyOwn && !pending && memberId && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Request a renewal",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
                    label: "Request renewal",
                    success: demo ? 'Simulated renewal request sent.' : 'Saved successfully.',
                    submit: async (v)=>{
                        await rpc('request_membership_renewal', {
                            g: gym.id,
                            p: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'plan')
                        });
                        await reload();
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            children: [
                                "Plan",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                    name: "plan",
                                    required: true,
                                    defaultValue: "",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "",
                                            children: "Select plan"
                                        }, void 0, false, {
                                            fileName: "[project]/src/Operations.tsx",
                                            lineNumber: 141,
                                            columnNumber: 63
                                        }, this),
                                        data.plans.filter((p)=>p.active && (p.public_visible || data.memberships.some((t)=>t.member_id === memberId && t.plan_id === p.id))).map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: p.id,
                                                children: [
                                                    p.name,
                                                    " · ",
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["money"])(p.price)
                                                ]
                                            }, p.id, true, {
                                                fileName: "[project]/src/Operations.tsx",
                                                lineNumber: 141,
                                                columnNumber: 227
                                            }, this))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/Operations.tsx",
                                    lineNumber: 141,
                                    columnNumber: 18
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/Operations.tsx",
                            lineNumber: 141,
                            columnNumber: 7
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: "Reception confirms the renewal. Payment is handled separately."
                        }, void 0, false, {
                            fileName: "[project]/src/Operations.tsx",
                            lineNumber: 141,
                            columnNumber: 314
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/Operations.tsx",
                    lineNumber: 140,
                    columnNumber: 68
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 140,
                columnNumber: 35
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Operations.tsx",
        lineNumber: 135,
        columnNumber: 10
    }, this);
}
_s3(Renewals, "9r/NdrFg8j9KZJE5ZksV69tL7Wc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$WorkspaceBackend$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWorkspaceBackend"]
    ];
});
_c4 = Renewals;
function Attendance({ data, gym, role, demo, reload, memberId, view }) {
    _s4();
    const { rpc } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$WorkspaceBackend$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWorkspaceBackend"])();
    const { pathname } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$router$2f$dist$2f$development$2f$chunk$2d$Z7SQORRT$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocation"])();
    const [renewalNeeded, setRenewalNeeded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [result, setResult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [branch, setBranch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [filter, setFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [branchFilter, setBranchFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [deskMode, setDeskMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [scan, setScan] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [correction, setCorrection] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [code, setCode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(new URLSearchParams(location.search).get('token') ?? '');
    const scannerId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])().replace(/[^a-z0-9_-]/gi, '');
    const selectedBranch = branch || data.branches[0]?.id || '';
    const today = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localDay"])(gym.timezone);
    const visits = data.attendance.filter((a)=>role !== 'member' || a.member_id === memberId).sort((a, b)=>b.attendance_date.localeCompare(a.attendance_date));
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Attendance.useEffect": ()=>{
            if (!memberId || view !== 'progress' && view !== 'scan') return;
            let live = true;
            rpc('member_streak', {
                g: gym.id,
                m: memberId
            }).then({
                "Attendance.useEffect": (r)=>{
                    if (live) setStats(r[0]);
                }
            }["Attendance.useEffect"], {
                "Attendance.useEffect": (e)=>{
                    if (live) setError((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["message"])(e));
                }
            }["Attendance.useEffect"]);
            return ({
                "Attendance.useEffect": ()=>{
                    live = false;
                }
            })["Attendance.useEffect"];
        }
    }["Attendance.useEffect"], [
        rpc,
        memberId,
        gym.id,
        view,
        visits.length
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Attendance.useEffect": ()=>{
            if (!scan) return;
            let live = true;
            let dispose;
            __turbopack_context__.A("[project]/node_modules/html5-qrcode/esm/index.js [app-client] (ecmascript, async loader)").then({
                "Attendance.useEffect": async ({ Html5Qrcode })=>{
                    if (!live) return;
                    const camera = new Html5Qrcode(scannerId);
                    const started = camera.start({
                        facingMode: 'environment'
                    }, {
                        fps: 8,
                        qrbox: 180
                    }, {
                        "Attendance.useEffect.started": (text)=>{
                            if (live) {
                                setCode(text);
                                setScan(false);
                            }
                        }
                    }["Attendance.useEffect.started"], {
                        "Attendance.useEffect.started": ()=>{}
                    }["Attendance.useEffect.started"]);
                    dispose = ({
                        "Attendance.useEffect": async ()=>{
                            await started.catch({
                                "Attendance.useEffect": ()=>undefined
                            }["Attendance.useEffect"]);
                            if (camera.isScanning) await camera.stop();
                            camera.clear();
                        }
                    })["Attendance.useEffect"];
                    await started;
                }
            }["Attendance.useEffect"]).catch({
                "Attendance.useEffect": (e)=>{
                    if (live) {
                        setError('Camera unavailable. Enter the QR code or ask reception to verify your check-in. ' + (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["message"])(e));
                        setScan(false);
                    }
                }
            }["Attendance.useEffect"]);
            return ({
                "Attendance.useEffect": ()=>{
                    live = false;
                    void dispose?.().catch({
                        "Attendance.useEffect": ()=>undefined
                    }["Attendance.useEffect"]);
                }
            })["Attendance.useEffect"];
        }
    }["Attendance.useEffect"], [
        scan,
        scannerId
    ]);
    async function check(v) {
        const input = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'token');
        let token = input;
        if (input.startsWith('http')) token = new URL(input).searchParams.get('token') ?? '';
        const memberCard = view === 'attendance' && deskMode;
        if (memberCard) token = input.startsWith('gym-member:') ? input.slice('gym-member:'.length) : '';
        if ((view === 'scan' || memberCard) && !/^[a-f\d]{8}(-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(token)) throw new Error(memberCard ? 'Scan a valid member ID card.' : 'Enter a valid gym check-in code.');
        const overrideReason = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'override_reason');
        const response = memberCard ? await rpc('check_in_member_card', {
            g: gym.id,
            b: selectedBranch || null,
            card_token: token
        }) : overrideReason ? await rpc('override_membership_attendance', {
            g: gym.id,
            m: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'member'),
            b: selectedBranch || null,
            reason: overrideReason
        }) : await rpc('check_in', {
            g: gym.id,
            m: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'member') || null,
            b: selectedBranch || null,
            token: token || null
        });
        await showCheckIn(response);
    }
    async function showCheckIn(response) {
        setRenewalNeeded(Boolean(response.error && /membership has expired/i.test(response.error)));
        if (response.error) throw new Error(response.error);
        const msg = response.recorded ? `Attendance recorded! ${response.streak_increase === 1 ? 'Your streak just increased by +1. ' : ''}Current streak: ${response.current_streak}. Discipline today. Transform tomorrow.` : 'This member already checked in today.';
        setResult(msg);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pushToast"])(msg, response.recorded ? 'success' : 'info');
        setStats(response);
        await reload();
    }
    if (view === 'qr') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "dashboard-grid",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Reception QR display",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            "Branch",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                value: selectedBranch,
                                onChange: (e)=>setBranch(e.target.value),
                                children: data.branches.map((b)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: b.id,
                                        children: b.name
                                    }, b.id, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 208,
                                        columnNumber: 207
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 208,
                                columnNumber: 110
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 208,
                        columnNumber: 97
                    }, this),
                    selectedBranch && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(QRDisplay, {
                        gym: gym.id,
                        branch: selectedBranch,
                        demo: demo
                    }, selectedBranch, false, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 209,
                        columnNumber: 24
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 208,
                columnNumber: 61
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "How to check in",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: "Open Transformation Fitness & Gym on your phone."
                        }, void 0, false, {
                            fileName: "[project]/src/Operations.tsx",
                            lineNumber: 210,
                            columnNumber: 40
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: "Choose Scan in the member workspace."
                        }, void 0, false, {
                            fileName: "[project]/src/Operations.tsx",
                            lineNumber: 210,
                            columnNumber: 97
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: "Scan this code and confirm your visit."
                        }, void 0, false, {
                            fileName: "[project]/src/Operations.tsx",
                            lineNumber: 210,
                            columnNumber: 142
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/Operations.tsx",
                    lineNumber: 210,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 210,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Operations.tsx",
        lineNumber: 208,
        columnNumber: 29
    }, this);
    if (view === 'scan') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
        title: "Scan the reception QR",
        children: [
            renewalNeeded && role === 'member' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$router$2f$dist$2f$development$2f$chunk$2d$Z7SQORRT$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Link"], {
                className: "button secondary",
                to: pathname.startsWith('/demo/') ? '/demo/member/renewals?gym=' + gym.slug : demo ? '/member/dashboard/renewals?demo=1' : '/member/renewals',
                children: "Request Renewal"
            }, void 0, false, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 212,
                columnNumber: 38
            }, this),
            demo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
                label: "Simulate QR Check-in",
                success: "",
                submit: async ()=>{
                    await showCheckIn(await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$demoBackend$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["demoRequest"])('simulate-qr', {}));
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: "Generate a short-lived reception QR in your demo gym and submit it through the attendance validator."
                }, void 0, false, {
                    fileName: "[project]/src/Operations.tsx",
                    lineNumber: 215,
                    columnNumber: 8
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 213,
                columnNumber: 14
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "button secondary",
                        onClick: ()=>setScan(!scan),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$qr$2d$code$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__QrCode$3e$__["QrCode"], {
                                size: 18
                            }, void 0, false, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 217,
                                columnNumber: 75
                            }, this),
                            scan ? 'Close camera' : 'Open camera'
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 217,
                        columnNumber: 7
                    }, this),
                    scan && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "scanner",
                        id: scannerId
                    }, void 0, false, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 218,
                        columnNumber: 16
                    }, this),
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "notice error",
                        role: "alert",
                        children: error
                    }, void 0, false, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 219,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
                        label: "Confirm check-in",
                        success: "",
                        submit: check,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            children: [
                                "QR link or check-in code",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    name: "token",
                                    value: code,
                                    onChange: (e)=>setCode(e.target.value),
                                    required: true
                                }, void 0, false, {
                                    fileName: "[project]/src/Operations.tsx",
                                    lineNumber: 220,
                                    columnNumber: 101
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/Operations.tsx",
                            lineNumber: 220,
                            columnNumber: 70
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 220,
                        columnNumber: 7
                    }, this),
                    result && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "notice success",
                        role: "status",
                        children: result
                    }, void 0, false, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 221,
                        columnNumber: 18
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 216,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Operations.tsx",
        lineNumber: 211,
        columnNumber: 31
    }, this);
    if (view === 'progress') {
        const current = stats?.current_streak ?? 0;
        const longest = stats?.longest_streak ?? 0;
        const total = stats?.total ?? visits.length;
        const next = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["milestones"].find(([days])=>days > current);
        const currentMember = data.members.find((m)=>m.id === memberId);
        const calendar = Array.from({
            length: 28
        }, (_, i)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["shiftDay"])(today, i - 27));
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "metric-grid",
                    children: [
                        [
                            'Current streak',
                            current,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__["Flame"]
                        ],
                        [
                            'Longest streak',
                            longest,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__["Trophy"]
                        ],
                        [
                            'Total attendance',
                            total,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__["CalendarDays"]
                        ]
                    ].map(([label, value, Icon], index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                            className: "panel metric",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                    size: 24,
                                    className: !index && current > 0 ? 'streak-flame' : undefined
                                }, void 0, false, {
                                    fileName: "[project]/src/Operations.tsx",
                                    lineNumber: 230,
                                    columnNumber: 244
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: label
                                }, void 0, false, {
                                    fileName: "[project]/src/Operations.tsx",
                                    lineNumber: 230,
                                    columnNumber: 318
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: value
                                }, void 0, false, {
                                    fileName: "[project]/src/Operations.tsx",
                                    lineNumber: 230,
                                    columnNumber: 332
                                }, this)
                            ]
                        }, label, true, {
                            fileName: "[project]/src/Operations.tsx",
                            lineNumber: 230,
                            columnNumber: 198
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/Operations.tsx",
                    lineNumber: 230,
                    columnNumber: 14
                }, this),
                error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "notice error",
                    children: error
                }, void 0, false, {
                    fileName: "[project]/src/Operations.tsx",
                    lineNumber: 231,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "dashboard-grid",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                            title: "Attendance calendar",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: [
                                        visits.some((v)=>v.attendance_date === today) ? 'Checked in today' : 'No check-in today',
                                        " · Last 28 days"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/Operations.tsx",
                                    lineNumber: 232,
                                    columnNumber: 74
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "calendar",
                                    children: calendar.map((date)=>{
                                        const hit = visits.some((v)=>v.attendance_date === date);
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: hit ? 'hit' : '',
                                            title: date + (hit ? ' · Checked in' : ' · No check-in'),
                                            "aria-label": date + (hit ? ' checked in' : ' no check-in'),
                                            children: date.slice(8)
                                        }, date, false, {
                                            fileName: "[project]/src/Operations.tsx",
                                            lineNumber: 233,
                                            columnNumber: 116
                                        }, this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/src/Operations.tsx",
                                    lineNumber: 233,
                                    columnNumber: 9
                                }, this),
                                currentMember && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: [
                                        "Rest days: ",
                                        weekdays.filter((_, i)=>!currentMember.schedule.includes(i) || gym.rest_days?.includes(i)).join(', ') || 'None scheduled'
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/Operations.tsx",
                                    lineNumber: 234,
                                    columnNumber: 27
                                }, this),
                                data.gym_holidays.filter((h)=>h.ends && h.ends >= today).map((h)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "listing",
                                        children: [
                                            h.reason,
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                children: [
                                                    h.starts,
                                                    " – ",
                                                    h.ends
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/Operations.tsx",
                                                lineNumber: 235,
                                                columnNumber: 116
                                            }, this)
                                        ]
                                    }, h.id, true, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 235,
                                        columnNumber: 72
                                    }, this))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/Operations.tsx",
                            lineNumber: 232,
                            columnNumber: 39
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                            title: "Next achievement",
                            children: next ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: [
                                            next[1],
                                            " · ",
                                            current,
                                            " of ",
                                            next[0],
                                            " days"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 236,
                                        columnNumber: 57
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("progress", {
                                        "aria-label": "Achievement progress",
                                        value: current,
                                        max: next[0]
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 236,
                                        columnNumber: 103
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 236,
                                columnNumber: 55
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "All default milestones reached."
                            }, void 0, false, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 236,
                                columnNumber: 184
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/Operations.tsx",
                            lineNumber: 236,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/Operations.tsx",
                    lineNumber: 232,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                    title: "Achievements",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Workspace$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AchievementGrid"], {
                        unlocked: data.member_achievements.filter((a)=>a.member_id === memberId).map((a)=>a.milestone ?? 0)
                    }, void 0, false, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 237,
                        columnNumber: 35
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/Operations.tsx",
                    lineNumber: 237,
                    columnNumber: 7
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/Operations.tsx",
            lineNumber: 230,
            columnNumber: 12
        }, this);
    }
    const filtered = visits.filter((v)=>(!filter || v.attendance_date === filter) && (!branchFilter || v.branch_id === branchFilter));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            [
                'owner',
                'manager',
                'reception'
            ].includes(role) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Reception check-in",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "checkbox",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "checkbox",
                                checked: deskMode,
                                onChange: (e)=>{
                                    setDeskMode(e.target.checked);
                                    setScan(false);
                                    setCode('');
                                    setError('');
                                    setResult('');
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 241,
                                columnNumber: 33
                            }, this),
                            " Check in using a member ID QR"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 241,
                        columnNumber: 5
                    }, this),
                    deskMode && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "button secondary",
                                onClick: ()=>setScan(!scan),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$qr$2d$code$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__QrCode$3e$__["QrCode"], {
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 242,
                                        columnNumber: 86
                                    }, this),
                                    scan ? 'Close camera' : 'Open camera'
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 242,
                                columnNumber: 20
                            }, this),
                            scan && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "scanner",
                                id: scannerId
                            }, void 0, false, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 242,
                                columnNumber: 158
                            }, this),
                            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "notice error",
                                role: "alert",
                                children: error
                            }, void 0, false, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 243,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 242,
                        columnNumber: 18
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
                        label: "Record check-in",
                        submit: check,
                        success: "",
                        children: [
                            deskMode ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Member ID QR code",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        name: "token",
                                        value: code,
                                        onChange: (e)=>setCode(e.target.value),
                                        required: true
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 245,
                                        columnNumber: 39
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 245,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        children: [
                                            "Member",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                name: "member",
                                                required: true,
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MemberOptions, {
                                                    members: data.members.filter((m)=>m.status === 'active')
                                                }, void 0, false, {
                                                    fileName: "[project]/src/Operations.tsx",
                                                    lineNumber: 246,
                                                    columnNumber: 51
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/Operations.tsx",
                                                lineNumber: 246,
                                                columnNumber: 20
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 246,
                                        columnNumber: 7
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        children: [
                                            "Expiry override reason (only when authorizing an expired membership)",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                name: "override_reason",
                                                minLength: 4,
                                                maxLength: 300
                                            }, void 0, false, {
                                                fileName: "[project]/src/Operations.tsx",
                                                lineNumber: 247,
                                                columnNumber: 82
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 247,
                                        columnNumber: 7
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 245,
                                columnNumber: 129
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Branch",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        value: selectedBranch,
                                        onChange: (e)=>setBranch(e.target.value),
                                        children: data.branches.map((b)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: b.id,
                                                children: b.name
                                            }, b.id, false, {
                                                fileName: "[project]/src/Operations.tsx",
                                                lineNumber: 249,
                                                columnNumber: 115
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 249,
                                        columnNumber: 18
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 249,
                                columnNumber: 5
                            }, this)
                        ]
                    }, String(deskMode), true, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 244,
                        columnNumber: 5
                    }, this),
                    result && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "notice success",
                        role: "status",
                        children: result
                    }, void 0, false, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 250,
                        columnNumber: 29
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 240,
                columnNumber: 63
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Attendance history",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "club-edit-fields",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Filter by date",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "date",
                                        value: filter,
                                        onChange: (e)=>setFilter(e.target.value)
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 251,
                                        columnNumber: 94
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 251,
                                columnNumber: 73
                            }, this),
                            role !== 'member' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Branch",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        value: branchFilter,
                                        onChange: (e)=>setBranchFilter(e.target.value),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "",
                                                children: "All branches"
                                            }, void 0, false, {
                                                fileName: "[project]/src/Operations.tsx",
                                                lineNumber: 252,
                                                columnNumber: 115
                                            }, this),
                                            data.branches.map((branch)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: branch.id,
                                                    children: branch.name
                                                }, branch.id, false, {
                                                    fileName: "[project]/src/Operations.tsx",
                                                    lineNumber: 252,
                                                    columnNumber: 180
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 252,
                                        columnNumber: 40
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 252,
                                columnNumber: 27
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 251,
                        columnNumber: 39
                    }, this),
                    filtered.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Workspace$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Table"], {
                        headers: [
                            'Date',
                            'Member',
                            'Source',
                            ...role === 'owner' ? [
                                'Correction'
                            ] : []
                        ],
                        children: filtered.map((a)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                        children: a.attendance_date
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 253,
                                        columnNumber: 149
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                        children: data.members.find((m)=>m.id === a.member_id)?.name ?? 'Member'
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 253,
                                        columnNumber: 177
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                        children: a.source.toUpperCase()
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 253,
                                        columnNumber: 250
                                    }, this),
                                    role === 'owner' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            className: "button secondary",
                                            onClick: ()=>setCorrection(a.id),
                                            children: "Correct"
                                        }, void 0, false, {
                                            fileName: "[project]/src/Operations.tsx",
                                            lineNumber: 253,
                                            columnNumber: 308
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 253,
                                        columnNumber: 304
                                    }, this)
                                ]
                            }, a.id, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 253,
                                columnNumber: 134
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 253,
                        columnNumber: 26
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "No check-ins found."
                    }, void 0, false, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 253,
                        columnNumber: 421
                    }, this),
                    correction && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionForm"], {
                        label: "Remove incorrect check-in",
                        submit: async (v)=>{
                            await rpc('correct_attendance', {
                                g: gym.id,
                                visit: correction,
                                reason: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["field"])(v, 'reason')
                            });
                            await reload();
                            setCorrection('');
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "This correction removes the selected check-in and recalculates the member’s streak and achievements."
                            }, void 0, false, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 257,
                                columnNumber: 10
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Reason",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        name: "reason",
                                        required: true,
                                        minLength: 4,
                                        maxLength: 300
                                    }, void 0, false, {
                                        fileName: "[project]/src/Operations.tsx",
                                        lineNumber: 257,
                                        columnNumber: 130
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 257,
                                columnNumber: 117
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "button secondary",
                                onClick: ()=>setCorrection(''),
                                children: "Cancel"
                            }, void 0, false, {
                                fileName: "[project]/src/Operations.tsx",
                                lineNumber: 257,
                                columnNumber: 199
                            }, this)
                        ]
                    }, correction, true, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 254,
                        columnNumber: 22
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 251,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Operations.tsx",
        lineNumber: 240,
        columnNumber: 10
    }, this);
}
_s4(Attendance, "6woH/i8Q4WtlTvlBwEw4RrVU+Io=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$WorkspaceBackend$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWorkspaceBackend"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$router$2f$dist$2f$development$2f$chunk$2d$Z7SQORRT$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"]
    ];
});
_c5 = Attendance;
function MemberCard({ gym }) {
    _s5();
    const { rpc } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$WorkspaceBackend$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWorkspaceBackend"])();
    const [opened, setOpened] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [image, setImage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MemberCard.useEffect": ()=>{
            if (!opened) return;
            let live = true;
            let timer;
            async function refresh() {
                try {
                    const card = await rpc('issue_member_card', {
                        g: gym
                    });
                    const encoded = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$qrcode$2f$lib$2f$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].toDataURL('gym-member:' + card.token, {
                        margin: 2,
                        width: 192
                    });
                    if (live) {
                        setImage(encoded);
                        setError('');
                        timer = setTimeout(refresh, Math.max(1000, Date.parse(card.expires_at) - Date.now() - 8000));
                    }
                } catch (error) {
                    if (live) {
                        setError((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["message"])(error));
                        setImage('');
                    }
                }
            }
            void refresh();
            return ({
                "MemberCard.useEffect": ()=>{
                    live = false;
                    clearTimeout(timer);
                }
            })["MemberCard.useEffect"];
        }
    }["MemberCard.useEffect"], [
        opened,
        gym,
        rpc
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "back-button",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "button secondary",
                onClick: ()=>{
                    setOpened(!opened);
                    setImage('');
                    setError('');
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$qr$2d$code$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__QrCode$3e$__["QrCode"], {
                        size: 18
                    }, void 0, false, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 279,
                        columnNumber: 137
                    }, this),
                    opened ? 'Hide member ID QR' : 'Show member ID QR'
                ]
            }, void 0, true, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 279,
                columnNumber: 39
            }, this),
            opened && (error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "notice error",
                role: "alert",
                children: error
            }, void 0, false, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 280,
                columnNumber: 23
            }, this) : image ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "qr-card",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: image,
                        width: 192,
                        height: 192,
                        alt: "Member ID QR for reception"
                    }, void 0, false, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 280,
                        columnNumber: 107
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "Show this code at reception."
                    }, void 0, false, {
                        fileName: "[project]/src/Operations.tsx",
                        lineNumber: 280,
                        columnNumber: 183
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 280,
                columnNumber: 82
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                role: "status",
                children: "Generating member ID…"
            }, void 0, false, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 280,
                columnNumber: 233
            }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/src/Operations.tsx",
        lineNumber: 279,
        columnNumber: 10
    }, this);
}
_s5(MemberCard, "uuHd8PLMNE68GnGyCGYZLmamGCA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$WorkspaceBackend$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWorkspaceBackend"]
    ];
});
_c6 = MemberCard;
function QRDisplay({ gym, branch, demo }) {
    _s6();
    const { rpc } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$WorkspaceBackend$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWorkspaceBackend"])();
    const [image, setImage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [code, setCode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "QRDisplay.useEffect": ()=>{
            let live = true;
            let timer;
            async function refresh() {
                try {
                    const token = await rpc('issue_qr', {
                        g: gym,
                        b: branch
                    });
                    const url = new URL(demo ? '/demo/member/scan' : '/member/scan', location.origin);
                    if (demo) url.searchParams.set('gym', gym);
                    url.searchParams.set('token', token);
                    const qr = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$qrcode$2f$lib$2f$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].toDataURL(url.href, {
                        margin: 2,
                        width: 256
                    });
                    if (live) {
                        setImage(qr);
                        setCode(token);
                        setError('');
                        timer = setTimeout(refresh, 41000);
                    }
                } catch (e) {
                    if (live) {
                        setImage('');
                        setCode('');
                        setError((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["message"])(e));
                        timer = setTimeout(refresh, 15000);
                    }
                }
            }
            void refresh();
            return ({
                "QRDisplay.useEffect": ()=>{
                    live = false;
                    clearTimeout(timer);
                }
            })["QRDisplay.useEffect"];
        }
    }["QRDisplay.useEffect"], [
        gym,
        branch,
        demo,
        rpc
    ]);
    return error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        className: "notice error",
        role: "alert",
        children: error
    }, void 0, false, {
        fileName: "[project]/src/Operations.tsx",
        lineNumber: 305,
        columnNumber: 18
    }, this) : image ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "qr-card",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                alt: demo ? 'Example reception QR code' : 'Scan to check in',
                src: image,
                width: 256,
                height: 256
            }, void 0, false, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 305,
                columnNumber: 106
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                children: demo ? 'Example QR · Fictional gym' : 'This code refreshes automatically'
            }, void 0, false, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 305,
                columnNumber: 211
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                children: code
            }, void 0, false, {
                fileName: "[project]/src/Operations.tsx",
                lineNumber: 305,
                columnNumber: 301
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Operations.tsx",
        lineNumber: 305,
        columnNumber: 81
    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        role: "status",
        children: "Generating QR code…"
    }, void 0, false, {
        fileName: "[project]/src/Operations.tsx",
        lineNumber: 305,
        columnNumber: 329
    }, this);
}
_s6(QRDisplay, "ue2TDgMKne83F9w63wSplm7f7Dc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$WorkspaceBackend$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWorkspaceBackend"]
    ];
});
_c7 = QRDisplay;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7;
__turbopack_context__.k.register(_c, "MemberOptions");
__turbopack_context__.k.register(_c1, "Members");
__turbopack_context__.k.register(_c2, "Renewal");
__turbopack_context__.k.register(_c3, "Finance");
__turbopack_context__.k.register(_c4, "Renewals");
__turbopack_context__.k.register(_c5, "Attendance");
__turbopack_context__.k.register(_c6, "MemberCard");
__turbopack_context__.k.register(_c7, "QRDisplay");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);

//# sourceMappingURL=src_Operations_tsx_1dzg0pz02u_zw._.js.map