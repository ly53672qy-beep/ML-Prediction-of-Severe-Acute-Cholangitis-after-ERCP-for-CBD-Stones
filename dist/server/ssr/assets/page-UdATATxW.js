import { a as require_react, o as __toESM, t as require_jsx_runtime } from "../index.js";
//#region app/page.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var INTERCEPT = -62.67499466010779;
var THRESHOLD = .0718;
var fields = [
	{
		key: "tbil",
		label: "总胆红素 TBIL",
		unit: "umol/L",
		min: 3,
		max: 389,
		step: 1,
		coefficient: .00275333056895658,
		defaultValue: 45,
		help: "入院后检测的总胆红素水平。"
	},
	{
		key: "plr",
		label: "血小板/淋巴细胞比值 PLR",
		unit: "",
		min: 49,
		max: 1217,
		step: 1,
		coefficient: .001387855577038936,
		defaultValue: 180,
		help: "由血小板计数除以淋巴细胞计数得到。"
	},
	{
		key: "d_dimer",
		label: "D-二聚体",
		unit: "mg/L",
		min: .05,
		max: 5.46,
		step: .01,
		coefficient: .291887009481671,
		defaultValue: .8,
		help: "按原始模型量纲输入检测值。"
	},
	{
		key: "albumin",
		label: "白蛋白 Albumin",
		unit: "g/L",
		min: 26.2,
		max: 48.3,
		step: .1,
		coefficient: -.08209730343503112,
		defaultValue: 38,
		help: "白蛋白降低会提高模型估计风险。"
	},
	{
		key: "sex",
		label: "性别",
		unit: "",
		min: 0,
		max: 1,
		step: 1,
		coefficient: .6082250652928243,
		defaultValue: 1,
		help: "女 = 0，男 = 1。"
	},
	{
		key: "pt_inr",
		label: "凝血酶原时间国际标准化比值 PT-INR",
		unit: "",
		min: .85,
		max: 1.35,
		step: .01,
		coefficient: 3.139447340494087,
		defaultValue: 1.05,
		help: "凝血功能指标，按 PT-INR 输入。"
	},
	{
		key: "temperature",
		label: "体温",
		unit: "deg C",
		min: 36.4,
		max: 37.9,
		step: .1,
		coefficient: 1.564964744908773,
		defaultValue: 37.1,
		help: "入院或就诊时体温。"
	},
	{
		key: "cbd_diameter",
		label: "胆总管直径 CBD",
		unit: "mm",
		min: 2,
		max: 24,
		step: .1,
		coefficient: .1054700811378159,
		defaultValue: 10,
		help: "影像学测得的胆总管直径。"
	}
];
function clamp(value, field) {
	return Math.min(field.max, Math.max(field.min, value));
}
function sigmoid(value) {
	return 1 / (1 + Math.exp(-value));
}
function formatNumber(value, digits = 2) {
	return new Intl.NumberFormat("en-US", {
		maximumFractionDigits: digits,
		minimumFractionDigits: digits
	}).format(value);
}
function formatPercent(value) {
	return new Intl.NumberFormat("en-US", {
		style: "percent",
		maximumFractionDigits: 1,
		minimumFractionDigits: 1
	}).format(value);
}
function Home() {
	const [values, setValues] = (0, import_react.useState)(() => Object.fromEntries(fields.map((field) => [field.key, field.defaultValue])));
	const result = (0, import_react.useMemo)(() => {
		const contributions = fields.map((field) => {
			const value = values[field.key];
			return {
				...field,
				value,
				contribution: value * field.coefficient
			};
		});
		const linearPredictor = INTERCEPT + contributions.reduce((sum, item) => sum + item.contribution, 0);
		const probability = sigmoid(linearPredictor);
		return {
			contributions,
			linearPredictor,
			probability,
			highRisk: probability >= THRESHOLD
		};
	}, [values]);
	const leadingDrivers = [...result.contributions].sort((a, b) => Math.abs(b.contribution) - Math.abs(a.contribution)).slice(0, 4);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "min-h-screen bg-[#f7f7f2] text-[#202322]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-b border-[#d7d8cf] bg-[#fdfdf9]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-7xl gap-8 px-5 py-8 md:grid-cols-[1.1fr_0.9fr] md:px-8 lg:px-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col justify-between gap-7",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold uppercase text-[#68766a]",
							children: "Choledocholithiasis severity calculator"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-3 max-w-3xl text-3xl font-semibold leading-tight md:text-5xl",
							children: "胆总管结石患者重症急性胆管炎风险计算器"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-3xl text-base leading-7 text-[#4d5550]",
							children: "输入 8 项临床和实验室变量，基于本研究的 nomogram/logistic 回归模型估计患者进展为重症急性胆管炎的概率。"
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 text-sm text-[#4d5550] sm:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border-l-4 border-[#2f6f73] bg-[#eef5f2] px-4 py-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-lg font-semibold text-[#203735]",
									children: "8"
								}), "个预测变量"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border-l-4 border-[#bd6b2f] bg-[#fbf0e7] px-4 py-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-lg font-semibold text-[#3f2a1e]",
									children: formatPercent(THRESHOLD)
								}), "Youden 截断值"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border-l-4 border-[#6750a4] bg-[#f1eef8] px-4 py-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-lg font-semibold text-[#30264c]",
									children: "0.715"
								}), "内部验证 AUC"]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "result-panel",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium text-[#5c655e]",
							children: "估计发生概率"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex items-end gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-6xl font-semibold leading-none",
								children: formatPercent(result.probability)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `mb-2 rounded-full px-3 py-1 text-sm font-semibold ${result.highRisk ? "bg-[#7d2f2b] text-white" : "bg-[#2f6f50] text-white"}`,
								children: result.highRisk ? "高风险" : "较低风险"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-6 h-3 overflow-hidden rounded-full bg-[#dedfd6]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `h-full rounded-full ${result.highRisk ? "bg-[#b34b3d]" : "bg-[#2f7c68]"}`,
								style: { width: `${Math.min(100, Math.max(2, result.probability * 100))}%` }
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex justify-between text-xs text-[#626b65]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "0%" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["截断值 ", formatPercent(THRESHOLD)] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "100%" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-6 text-sm leading-6 text-[#4f5852]",
							children: [
								"Logistic 线性预测值 = ",
								formatNumber(result.linearPredictor, 3),
								"。 当估计概率达到或超过 ",
								formatPercent(THRESHOLD),
								"时，模型判定为高风险。"
							]
						})
					]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-7xl gap-6 px-5 py-6 md:grid-cols-[minmax(0,1fr)_360px] md:px-8 lg:px-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "tool-surface",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 border-b border-[#d8dbd1] px-5 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-semibold",
						children: "患者变量"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "command-button",
						type: "button",
						onClick: () => setValues(Object.fromEntries(fields.map((field) => [field.key, field.defaultValue]))),
						children: "重置"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4 p-5 lg:grid-cols-2",
					children: fields.map((field) => {
						const value = values[field.key];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "input-row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-start justify-between gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block font-semibold",
									children: field.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block text-xs text-[#667069]",
									children: field.help
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "value-badge",
									children: field.key === "sex" ? value === 1 ? "男" : "女" : `${formatNumber(value, field.step < 1 ? 2 : 0)} ${field.unit}`
								})]
							}), field.key === "sex" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "segmented-control",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: value === 0 ? "active" : "",
									type: "button",
									onClick: () => setValues((current) => ({
										...current,
										sex: 0
									})),
									children: "女"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: value === 1 ? "active" : "",
									type: "button",
									onClick: () => setValues((current) => ({
										...current,
										sex: 1
									})),
									children: "男"
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "mt-4 grid grid-cols-[1fr_96px] gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									"aria-label": field.label,
									max: field.max,
									min: field.min,
									onChange: (event) => setValues((current) => ({
										...current,
										[field.key]: clamp(Number(event.target.value), field)
									})),
									step: field.step,
									type: "range",
									value
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									"aria-label": `${field.label} numeric value`,
									className: "numeric-input",
									max: field.max,
									min: field.min,
									onChange: (event) => setValues((current) => ({
										...current,
										[field.key]: clamp(Number(event.target.value), field)
									})),
									step: field.step,
									type: "number",
									value
								})]
							})]
						}, field.key);
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "tool-surface",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-b border-[#d8dbd1] px-5 py-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-semibold",
							children: "主要贡献项"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-4 p-5",
						children: leadingDrivers.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-2 flex justify-between gap-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: item.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: item.contribution >= 0 ? "text-[#8a402d]" : "text-[#2f6f50]",
								children: [item.contribution >= 0 ? "+" : "", formatNumber(item.contribution, 2)]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-2 overflow-hidden rounded-full bg-[#e1e2d9]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: item.contribution >= 0 ? "h-full bg-[#bd6b2f]" : "h-full bg-[#2f7c68]",
								style: { width: `${Math.min(100, Math.abs(item.contribution) * 16)}%` }
							})
						})] }, item.key))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "tool-surface p-5 text-sm leading-6 text-[#4c554f]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mb-3 text-lg font-semibold text-[#202322]",
							children: "模型说明"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "计算公式：probability = 1 / (1 + exp(-LP))，LP 为截距加上各变量输入值与 nomogram 系数乘积之和。" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3",
							children: "本工具用于研究展示和论文支持，不能替代临床判断、当地诊疗规范或前瞻性验证。"
						})
					]
				})]
			})]
		})]
	});
}
//#endregion
export { Home as default };
