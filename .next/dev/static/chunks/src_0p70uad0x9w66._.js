(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/Public.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ActionForm",
    ()=>ActionForm,
    "Panel",
    ()=>Panel,
    "SkeletonGrid",
    ()=>SkeletonGrid,
    "ToastViewport",
    ()=>ToastViewport,
    "pushToast",
    ()=>pushToast
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.mjs [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/info.mjs [app-client] (ecmascript) <export default as Info>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$exclamation$2d$point$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs [app-client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/model.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
;
;
;
const toastListeners = new Set();
function pushToast(text, kind = 'success') {
    if (!text.trim()) return;
    const item = {
        id: crypto.randomUUID(),
        text,
        kind
    };
    toastListeners.forEach((fn)=>fn(item));
}
function ToastViewport() {
    _s();
    const [items, setItems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ToastViewport.useEffect": ()=>{
            const onToast = {
                "ToastViewport.useEffect.onToast": (item)=>{
                    setItems({
                        "ToastViewport.useEffect.onToast": (prev)=>[
                                ...prev.slice(-3),
                                item
                            ]
                    }["ToastViewport.useEffect.onToast"]);
                    window.setTimeout({
                        "ToastViewport.useEffect.onToast": ()=>{
                            setItems({
                                "ToastViewport.useEffect.onToast": (prev)=>prev.filter({
                                        "ToastViewport.useEffect.onToast": (entry)=>entry.id !== item.id
                                    }["ToastViewport.useEffect.onToast"])
                            }["ToastViewport.useEffect.onToast"]);
                        }
                    }["ToastViewport.useEffect.onToast"], 4200);
                }
            }["ToastViewport.useEffect.onToast"];
            toastListeners.add(onToast);
            return ({
                "ToastViewport.useEffect": ()=>{
                    toastListeners.delete(onToast);
                }
            })["ToastViewport.useEffect"];
        }
    }["ToastViewport.useEffect"], []);
    if (!items.length) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "toast-stack",
        role: "region",
        "aria-label": "Notifications",
        "aria-live": "polite",
        children: items.map((item)=>{
            const Icon = item.kind === 'error' ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$exclamation$2d$point$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"] : item.kind === 'info' ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__["Info"] : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"];
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `toast toast-${item.kind}`,
                role: "status",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                        size: 18,
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/Public.tsx",
                        lineNumber: 32,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: item.text
                    }, void 0, false, {
                        fileName: "[project]/src/Public.tsx",
                        lineNumber: 33,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "toast-close",
                        "aria-label": "Dismiss notification",
                        onClick: ()=>setItems((prev)=>prev.filter((entry)=>entry.id !== item.id)),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                            size: 15
                        }, void 0, false, {
                            fileName: "[project]/src/Public.tsx",
                            lineNumber: 34,
                            columnNumber: 166
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/Public.tsx",
                        lineNumber: 34,
                        columnNumber: 9
                    }, this)
                ]
            }, item.id, true, {
                fileName: "[project]/src/Public.tsx",
                lineNumber: 31,
                columnNumber: 14
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/src/Public.tsx",
        lineNumber: 28,
        columnNumber: 10
    }, this);
}
_s(ToastViewport, "E85yb7BhBnl3/OpymRdjFiQJ97s=");
_c = ToastViewport;
function SkeletonGrid() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "skeleton-wrap",
        role: "status",
        "aria-label": "Loading workspace",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "metric-grid",
                children: [
                    0,
                    1,
                    2,
                    3
                ].map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "panel skeleton-card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "skeleton-line short"
                            }, void 0, false, {
                                fileName: "[project]/src/Public.tsx",
                                lineNumber: 42,
                                columnNumber: 99
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "skeleton-line tall"
                            }, void 0, false, {
                                fileName: "[project]/src/Public.tsx",
                                lineNumber: 42,
                                columnNumber: 137
                            }, this)
                        ]
                    }, i, true, {
                        fileName: "[project]/src/Public.tsx",
                        lineNumber: 42,
                        columnNumber: 54
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/Public.tsx",
                lineNumber: 42,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "dashboard-grid",
                children: [
                    0,
                    1
                ].map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "panel skeleton-panel",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "skeleton-line short"
                            }, void 0, false, {
                                fileName: "[project]/src/Public.tsx",
                                lineNumber: 43,
                                columnNumber: 99
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "skeleton-line"
                            }, void 0, false, {
                                fileName: "[project]/src/Public.tsx",
                                lineNumber: 43,
                                columnNumber: 137
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "skeleton-line"
                            }, void 0, false, {
                                fileName: "[project]/src/Public.tsx",
                                lineNumber: 43,
                                columnNumber: 169
                            }, this)
                        ]
                    }, i, true, {
                        fileName: "[project]/src/Public.tsx",
                        lineNumber: 43,
                        columnNumber: 53
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/Public.tsx",
                lineNumber: 43,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Public.tsx",
        lineNumber: 41,
        columnNumber: 10
    }, this);
}
_c1 = SkeletonGrid;
function Panel({ title, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "panel",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: title
            }, void 0, false, {
                fileName: "[project]/src/Public.tsx",
                lineNumber: 48,
                columnNumber: 37
            }, this),
            children
        ]
    }, void 0, true, {
        fileName: "[project]/src/Public.tsx",
        lineNumber: 48,
        columnNumber: 10
    }, this);
}
_c2 = Panel;
function ActionForm({ children, submit, label = 'Save changes', success = 'Saved successfully.' }) {
    _s1();
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        pending: false,
        error: '',
        success: ''
    });
    async function handle(event) {
        event.preventDefault();
        const values = new FormData(event.currentTarget);
        setStatus({
            pending: true,
            error: '',
            success: ''
        });
        try {
            await submit(values);
            setStatus({
                pending: false,
                error: '',
                success
            });
            if (success) pushToast(success, 'success');
        } catch (error) {
            const errMsg = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["message"])(error);
            setStatus({
                pending: false,
                error: errMsg,
                success: ''
            });
            pushToast(errMsg, 'error');
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        className: "form",
        onSubmit: handle,
        children: [
            children,
            status.error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "notice error",
                role: "alert",
                children: status.error
            }, void 0, false, {
                fileName: "[project]/src/Public.tsx",
                lineNumber: 69,
                columnNumber: 22
            }, this),
            status.success && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "notice success",
                role: "status",
                children: status.success
            }, void 0, false, {
                fileName: "[project]/src/Public.tsx",
                lineNumber: 70,
                columnNumber: 24
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "button primary",
                disabled: status.pending,
                children: status.pending ? 'Working…' : label
            }, void 0, false, {
                fileName: "[project]/src/Public.tsx",
                lineNumber: 71,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Public.tsx",
        lineNumber: 68,
        columnNumber: 10
    }, this);
}
_s1(ActionForm, "R3S3CHcvu1GH8HfBUnNmDBWQ2iE=");
_c3 = ActionForm;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "ToastViewport");
__turbopack_context__.k.register(_c1, "SkeletonGrid");
__turbopack_context__.k.register(_c2, "Panel");
__turbopack_context__.k.register(_c3, "ActionForm");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/Reports.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Reports",
    ()=>Reports
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/Public.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/model.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
const ComparisonBarChart = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["lazy"])(()=>__turbopack_context__.A("[project]/src/AttendanceChart.tsx [app-client] (ecmascript, async loader)").then((module)=>({
            default: module.ComparisonBarChart
        })));
_c = ComparisonBarChart;
function Reports({ gym, data, demo, view }) {
    _s();
    const today = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localDay"])(gym.timezone);
    const [start, setStart] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(today.slice(0, 7) + '-01');
    const [end, setEnd] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(today);
    const [branch, setBranch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [auditQuery, setAuditQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const inside = (day)=>day >= start && day <= end;
    const events = data.audit_logs.filter((row)=>row.action.toLowerCase().includes(auditQuery.trim().toLowerCase())).sort((a, b)=>b.created_at.localeCompare(a.created_at));
    if (view === 'audit') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
        title: "Gym audit history",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: [
                    "Filter actions",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        value: auditQuery,
                        onChange: (e)=>setAuditQuery(e.target.value)
                    }, void 0, false, {
                        fileName: "[project]/src/Reports.tsx",
                        lineNumber: 15,
                        columnNumber: 83
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Reports.tsx",
                lineNumber: 15,
                columnNumber: 62
            }, this),
            events.length ? events.map((row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                            children: [
                                row.action,
                                " · ",
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localDay"])(gym.timezone, new Date(row.created_at))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/Reports.tsx",
                            lineNumber: 16,
                            columnNumber: 58
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: [
                                "Actor ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                    children: row.actor
                                }, void 0, false, {
                                    fileName: "[project]/src/Reports.tsx",
                                    lineNumber: 16,
                                    columnNumber: 150
                                }, this),
                                " · Record ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                    children: row.subject
                                }, void 0, false, {
                                    fileName: "[project]/src/Reports.tsx",
                                    lineNumber: 16,
                                    columnNumber: 184
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/Reports.tsx",
                            lineNumber: 16,
                            columnNumber: 141
                        }, this),
                        row.prior != null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: [
                                "Before ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                    children: JSON.stringify(row.prior)
                                }, void 0, false, {
                                    fileName: "[project]/src/Reports.tsx",
                                    lineNumber: 16,
                                    columnNumber: 244
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/Reports.tsx",
                            lineNumber: 16,
                            columnNumber: 234
                        }, this),
                        row.updated != null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: [
                                "After ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                    children: JSON.stringify(row.updated)
                                }, void 0, false, {
                                    fileName: "[project]/src/Reports.tsx",
                                    lineNumber: 16,
                                    columnNumber: 318
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/Reports.tsx",
                            lineNumber: 16,
                            columnNumber: 309
                        }, this)
                    ]
                }, row.id, true, {
                    fileName: "[project]/src/Reports.tsx",
                    lineNumber: 16,
                    columnNumber: 36
                }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: demo ? 'No audit events match this filter.' : 'No audit events match this filter.'
            }, void 0, false, {
                fileName: "[project]/src/Reports.tsx",
                lineNumber: 16,
                columnNumber: 377
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Reports.tsx",
        lineNumber: 15,
        columnNumber: 29
    }, this);
    const attendance = data.attendance.filter((row)=>inside(row.attendance_date) && (!branch || row.branch_id === branch));
    const transactions = data.payments.filter((row)=>inside((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localDay"])(gym.timezone, new Date(row.created_at))));
    const refunds = data.payment_refunds.filter((row)=>inside((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localDay"])(gym.timezone, new Date(row.created_at))));
    const expenses = data.expenses.filter((row)=>row.created_at && inside((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localDay"])(gym.timezone, new Date(row.created_at))));
    const revenue = transactions.reduce((sum, row)=>sum + row.amount, 0);
    const refunded = refunds.reduce((sum, row)=>sum + row.amount, 0);
    const outgoings = expenses.reduce((sum, row)=>sum + (row.amount ?? 0), 0);
    const netProfit = revenue - refunded - outgoings;
    const cashTotal = transactions.filter((p)=>p.method === 'cash').reduce((sum, p)=>sum + p.amount, 0);
    const upiTotal = transactions.filter((p)=>p.method === 'upi').reduce((sum, p)=>sum + p.amount, 0);
    const invalid = !start || !end || start > end;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Reporting period",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "club-edit-fields",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "From",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "date",
                                        value: start,
                                        max: end,
                                        onChange: (e)=>setStart(e.target.value)
                                    }, void 0, false, {
                                        fileName: "[project]/src/Reports.tsx",
                                        lineNumber: 28,
                                        columnNumber: 89
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Reports.tsx",
                                lineNumber: 28,
                                columnNumber: 78
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Through",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "date",
                                        value: end,
                                        min: start,
                                        onChange: (e)=>setEnd(e.target.value)
                                    }, void 0, false, {
                                        fileName: "[project]/src/Reports.tsx",
                                        lineNumber: 28,
                                        columnNumber: 194
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Reports.tsx",
                                lineNumber: 28,
                                columnNumber: 180
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Reports.tsx",
                        lineNumber: 28,
                        columnNumber: 44
                    }, this),
                    invalid && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        role: "alert",
                        className: "notice error",
                        children: "Enter a valid date range."
                    }, void 0, false, {
                        fileName: "[project]/src/Reports.tsx",
                        lineNumber: 29,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Reports.tsx",
                lineNumber: 28,
                columnNumber: 12
            }, this),
            !invalid && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "dashboard-grid receipt",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                                title: "Gym-wide financial summary",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: [
                                            gym.name,
                                            " · ",
                                            start,
                                            " – ",
                                            end
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Reports.tsx",
                                        lineNumber: 30,
                                        columnNumber: 102
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "listing",
                                        children: [
                                            "Collected payments ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["money"])(revenue)
                                            }, void 0, false, {
                                                fileName: "[project]/src/Reports.tsx",
                                                lineNumber: 30,
                                                columnNumber: 179
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Reports.tsx",
                                        lineNumber: 30,
                                        columnNumber: 137
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "listing",
                                        children: [
                                            "Recorded refunds ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["money"])(refunded)
                                            }, void 0, false, {
                                                fileName: "[project]/src/Reports.tsx",
                                                lineNumber: 30,
                                                columnNumber: 246
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Reports.tsx",
                                        lineNumber: 30,
                                        columnNumber: 206
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "listing",
                                        children: [
                                            "Expenses ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["money"])(outgoings)
                                            }, void 0, false, {
                                                fileName: "[project]/src/Reports.tsx",
                                                lineNumber: 30,
                                                columnNumber: 306
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Reports.tsx",
                                        lineNumber: 30,
                                        columnNumber: 274
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "listing",
                                        children: [
                                            "Net operating income (profit) ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["money"])(netProfit)
                                            }, void 0, false, {
                                                fileName: "[project]/src/Reports.tsx",
                                                lineNumber: 30,
                                                columnNumber: 388
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Reports.tsx",
                                        lineNumber: 30,
                                        columnNumber: 335
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "listing",
                                        children: [
                                            "Cash collections ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["money"])(cashTotal)
                                            }, void 0, false, {
                                                fileName: "[project]/src/Reports.tsx",
                                                lineNumber: 31,
                                                columnNumber: 47
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Reports.tsx",
                                        lineNumber: 31,
                                        columnNumber: 7
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "listing",
                                        children: [
                                            "UPI collections ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["money"])(upiTotal)
                                            }, void 0, false, {
                                                fileName: "[project]/src/Reports.tsx",
                                                lineNumber: 31,
                                                columnNumber: 115
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Reports.tsx",
                                        lineNumber: 31,
                                        columnNumber: 76
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "actions back-button",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "button secondary",
                                                onClick: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["downloadReport"])('financial-report.csv', [
                                                        [
                                                            'Date',
                                                            'Type',
                                                            'Reference',
                                                            'Amount (INR)'
                                                        ],
                                                        ...transactions.map((p)=>[
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localDay"])(gym.timezone, new Date(p.created_at)),
                                                                'Payment',
                                                                p.id,
                                                                p.amount / 100
                                                            ]),
                                                        ...refunds.map((r)=>[
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localDay"])(gym.timezone, new Date(r.created_at)),
                                                                'Refund',
                                                                r.payment_id,
                                                                -r.amount / 100
                                                            ]),
                                                        ...expenses.map((e)=>[
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localDay"])(gym.timezone, new Date(e.created_at)),
                                                                'Expense',
                                                                e.description ?? '',
                                                                (e.amount ?? 0) / 100
                                                            ])
                                                    ]),
                                                children: "Export finance CSV"
                                            }, void 0, false, {
                                                fileName: "[project]/src/Reports.tsx",
                                                lineNumber: 32,
                                                columnNumber: 44
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "button secondary",
                                                onClick: ()=>window.print(),
                                                children: "Print report"
                                            }, void 0, false, {
                                                fileName: "[project]/src/Reports.tsx",
                                                lineNumber: 37,
                                                columnNumber: 38
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Reports.tsx",
                                        lineNumber: 32,
                                        columnNumber: 7
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Reports.tsx",
                                lineNumber: 30,
                                columnNumber: 60
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                                title: "Verified attendance",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        children: [
                                            "Branch",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                value: branch,
                                                onChange: (e)=>setBranch(e.target.value),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "",
                                                        children: "All branches"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/Reports.tsx",
                                                        lineNumber: 38,
                                                        columnNumber: 118
                                                    }, this),
                                                    data.branches.map((b)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: b.id,
                                                            children: b.name
                                                        }, b.id, false, {
                                                            fileName: "[project]/src/Reports.tsx",
                                                            lineNumber: 38,
                                                            columnNumber: 178
                                                        }, this))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/Reports.tsx",
                                                lineNumber: 38,
                                                columnNumber: 55
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Reports.tsx",
                                        lineNumber: 38,
                                        columnNumber: 42
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "listing",
                                        children: [
                                            "Verified check-ins ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: attendance.length
                                            }, void 0, false, {
                                                fileName: "[project]/src/Reports.tsx",
                                                lineNumber: 39,
                                                columnNumber: 51
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Reports.tsx",
                                        lineNumber: 39,
                                        columnNumber: 9
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "listing",
                                        children: [
                                            "QR check-ins ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: attendance.filter((a)=>a.source === 'qr').length
                                            }, void 0, false, {
                                                fileName: "[project]/src/Reports.tsx",
                                                lineNumber: 40,
                                                columnNumber: 45
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Reports.tsx",
                                        lineNumber: 40,
                                        columnNumber: 9
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "listing",
                                        children: [
                                            "Manual check-ins ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: attendance.filter((a)=>a.source === 'manual').length
                                            }, void 0, false, {
                                                fileName: "[project]/src/Reports.tsx",
                                                lineNumber: 41,
                                                columnNumber: 49
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/Reports.tsx",
                                        lineNumber: 41,
                                        columnNumber: 9
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "actions back-button",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            className: "button secondary",
                                            onClick: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["downloadReport"])('attendance-report.csv', [
                                                    [
                                                        'Date',
                                                        'Member ID',
                                                        'Branch',
                                                        'Source'
                                                    ],
                                                    ...attendance.map((a)=>[
                                                            a.attendance_date,
                                                            a.member_id,
                                                            data.branches.find((b)=>b.id === a.branch_id)?.name ?? '',
                                                            a.source
                                                        ])
                                                ]),
                                            children: "Export attendance CSV"
                                        }, void 0, false, {
                                            fileName: "[project]/src/Reports.tsx",
                                            lineNumber: 42,
                                            columnNumber: 46
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/Reports.tsx",
                                        lineNumber: 42,
                                        columnNumber: 9
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Reports.tsx",
                                lineNumber: 38,
                                columnNumber: 7
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Reports.tsx",
                        lineNumber: 30,
                        columnNumber: 20
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Public$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                        title: "Revenue, expenses & profit analytics",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Financial comparison for the selected reporting period (INR)"
                            }, void 0, false, {
                                fileName: "[project]/src/Reports.tsx",
                                lineNumber: 46,
                                columnNumber: 59
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
                                fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "skeleton-panel",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "skeleton-line"
                                        }, void 0, false, {
                                            fileName: "[project]/src/Reports.tsx",
                                            lineNumber: 47,
                                            columnNumber: 61
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "skeleton-line"
                                        }, void 0, false, {
                                            fileName: "[project]/src/Reports.tsx",
                                            lineNumber: 47,
                                            columnNumber: 93
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/Reports.tsx",
                                    lineNumber: 47,
                                    columnNumber: 29
                                }, this),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ComparisonBarChart, {
                                    unit: "₹",
                                    items: [
                                        {
                                            label: 'Revenue',
                                            amount: Math.round(revenue / 100)
                                        },
                                        {
                                            label: 'Expenses',
                                            amount: Math.round(outgoings / 100)
                                        },
                                        {
                                            label: 'Net profit',
                                            amount: Math.round(Math.max(0, netProfit) / 100)
                                        }
                                    ]
                                }, void 0, false, {
                                    fileName: "[project]/src/Reports.tsx",
                                    lineNumber: 48,
                                    columnNumber: 11
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/Reports.tsx",
                                lineNumber: 47,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Reports.tsx",
                        lineNumber: 46,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Reports.tsx",
                lineNumber: 30,
                columnNumber: 18
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Reports.tsx",
        lineNumber: 28,
        columnNumber: 10
    }, this);
}
_s(Reports, "z0P0d9BVvtLe2uKFgZ7syL7uXZk=");
_c1 = Reports;
var _c, _c1;
__turbopack_context__.k.register(_c, "ComparisonBarChart");
__turbopack_context__.k.register(_c1, "Reports");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/supabase/client.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createClient",
    ()=>createClient,
    "isSupabaseConfigured",
    ()=>isSupabaseConfigured
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$createBrowserClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@supabase/ssr/dist/module/createBrowserClient.js [app-client] (ecmascript)");
;
const supabaseUrl = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);
function createClient() {
    if (!supabaseUrl || !supabaseAnonKey) {
        return null;
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$createBrowserClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createBrowserClient"])(supabaseUrl, supabaseAnonKey);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/model.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "balance",
    ()=>balance,
    "db",
    ()=>db,
    "demoGyms",
    ()=>demoGyms,
    "downloadReport",
    ()=>downloadReport,
    "empty",
    ()=>empty,
    "field",
    ()=>field,
    "initials",
    ()=>initials,
    "loadGym",
    ()=>loadGym,
    "localDay",
    ()=>localDay,
    "message",
    ()=>message,
    "milestones",
    ()=>milestones,
    "money",
    ()=>money,
    "paise",
    ()=>paise,
    "plans",
    ()=>plans,
    "roles",
    ()=>roles,
    "rpc",
    ()=>rpc,
    "shiftDay",
    ()=>shiftDay
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/supabase/client.ts [app-client] (ecmascript)");
;
const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createClient"])();
const empty = {
    members: [],
    plans: [],
    memberships: [],
    payments: [],
    attendance: [],
    branches: [],
    expenses: [],
    gym_holidays: [],
    coaching_plans: [],
    notifications: [],
    member_achievements: [],
    gym_users: [],
    rewards: [],
    reward_redemptions: [],
    training_sessions: [],
    workout_completions: [],
    audit_logs: [],
    payment_refunds: [],
    renewal_requests: [],
    notification_reads: [],
    membership_renewal_transactions: []
};
const roles = {
    owner: 'Gym Owner',
    manager: 'Gym Manager',
    reception: 'Receptionist',
    trainer: 'Trainer',
    member: 'Member',
    'super-admin': 'Super Admin'
};
const milestones = [
    [
        3,
        'Transformation Starter'
    ],
    [
        7,
        'Consistency Champion'
    ],
    [
        15,
        'Fitness Warrior'
    ],
    [
        30,
        'Unstoppable'
    ],
    [
        100,
        'Transformation Legend'
    ],
    [
        365,
        'Elite Athlete'
    ]
];
const plans = [
    {
        name: 'Starter',
        price: '499',
        description: 'The essentials for independent gyms.',
        features: [
            'Up to 100 members',
            'Memberships and fee collection',
            'Attendance and streaks',
            'Basic reporting'
        ]
    },
    {
        name: 'Pro',
        price: '999',
        description: 'More ways to run and grow your gym.',
        features: [
            'Up to 300 members',
            'Everything in Starter',
            'Dynamic QR check-in',
            'Trainer and member workspaces'
        ]
    },
    {
        name: 'Business',
        price: '1,999',
        description: 'For teams with more room to grow.',
        features: [
            'Everything in Pro',
            'Multi-branch plan',
            'Custom gym branding',
            'Advanced permissions'
        ]
    }
];
const money = (amount)=>new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: amount % 100 ? 2 : 0
    }).format(amount / 100);
const localDay = (zone, date = new Date())=>{
    const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: zone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    }).formatToParts(date);
    const value = Object.fromEntries(parts.map((part)=>[
            part.type,
            part.value
        ]));
    return `${value.year}-${value.month}-${value.day}`;
};
const shiftDay = (day, offset)=>new Date(Date.parse(day + 'T00:00:00Z') + offset * 86400000).toISOString().slice(0, 10);
const balance = (term, payments, refunds)=>term.amount - payments.filter((p)=>p.membership_id === term.id).reduce((sum, p)=>sum + p.amount, 0) + refunds.filter((r)=>r.membership_id === term.id).reduce((sum, r)=>sum + r.amount, 0);
const initials = (name)=>name.split(' ').slice(0, 2).map((part)=>part[0]).join('').toUpperCase();
const field = (values, name)=>String(values.get(name) ?? '').trim();
function paise(value) {
    if (!/^\d{1,7}(\.\d{1,2})?$/.test(value)) throw new Error('Enter a valid rupee amount with up to two decimal places.');
    const [whole, fraction = ''] = value.split('.');
    return Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
}
function message(error) {
    return typeof error === 'object' && error !== null && 'message' in error ? String(error.message) : 'Something went wrong. Please try again.';
}
async function rpc(name, args = {}) {
    if (!db) throw new Error('Connect a Supabase project to use the live workspace.');
    const result = await db.rpc(name, args);
    if (result.error) throw result.error;
    return result.data;
}
async function loadGym(gymId, client = db) {
    if (!client) return empty;
    const entries = await Promise.all(Object.keys(empty).map(async (table)=>{
        const rows = [];
        const source = table === 'plans' ? 'membership_plans' : table;
        const sortKey = table === 'gym_users' ? 'user_id' : 'id';
        const size = 200;
        for(let start = 0;; start += size){
            const { data, error } = await client.from(source).select('*').eq('gym_id', gymId).order(sortKey).range(start, start + size - 1);
            if (error) throw error;
            rows.push(...data);
            if (data.length < size) return [
                table,
                rows
            ];
        }
    }));
    return Object.fromEntries(entries);
}
const demoGyms = [
    {
        id: 'demo-iron',
        slug: 'iron-district',
        name: 'Iron District Fitness',
        timezone: 'Asia/Kolkata'
    },
    {
        id: 'demo-pulse',
        slug: 'pulse-club',
        name: 'Pulse Strength Club',
        timezone: 'Asia/Kolkata'
    }
];
function downloadReport(file, rows) {
    const csv = rows.map((row)=>row.map((value)=>{
            const raw = String(value);
            const safe = typeof value === 'string' && /^[\s]*[=+@-]|^[\t\r\n]/.test(raw) ? "'" + raw : raw;
            return '"' + safe.replaceAll('"', '""') + '"';
        }).join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob([
        '\ufeff' + csv
    ], {
        type: 'text/csv;charset=utf-8'
    }));
    const link = document.createElement('a');
    link.href = url;
    link.download = file;
    link.click();
    setTimeout(()=>URL.revokeObjectURL(url), 1000);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_0p70uad0x9w66._.js.map