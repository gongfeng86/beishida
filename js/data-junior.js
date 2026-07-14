/**
 * 初中数学题库 - 北师大版 7-9年级
 * 严格按照北师大版课程标准，不超纲
 * 
 * 难度等级：
 *   1（★）= 基础：直接考概念、公式直接应用
 *   2（★★）= 拔高：需综合运用
 *   3（★★★）= 真题：历年中考或模拟真题
 * 
 * 题型：
 *   choice = 选择题
 *   fill = 填空题
 *   calc = 计算题/解答题
 *   proof = 证明题（属于解答题）
 *   app = 应用题
 *   answer = 简答/问答
 */

const JUNIOR_DATA = (function() {

// ============================================================
// 七年级（北师大版 上+下）
// ============================================================
const g7 = [
  // ---- 七上 第一章 丰富的图形世界 ----
  {id:'j7-001',grade:7,semester:'上',chapter:'丰富的图形世界',difficulty:1,type:'choice',q:'下列哪个不是立体图形？',opts:['长方体','正方体','圆','圆柱'],a:'圆',tags:['立体图形']},
  {id:'j7-002',grade:7,semester:'上',chapter:'丰富的图形世界',difficulty:1,type:'choice',q:'正方体有几个面？',opts:['4','6','8','12'],a:'6',tags:['正方体','面']},
  {id:'j7-003',grade:7,semester:'上',chapter:'丰富的图形世界',difficulty:1,type:'fill',q:'棱柱中，__条棱相等',a:'侧棱',tags:['棱柱','侧棱']},
  {id:'j7-004',grade:7,semester:'上',chapter:'丰富的图形世界',difficulty:2,type:'calc',q:'一个正方体的棱长之和为48cm，求它的棱长和体积。',a:'棱长48÷12=4cm，体积=4³=64cm³',tags:['正方体','棱长','体积']},

  // ---- 七上 第二章 有理数及其运算 ----
  {id:'j7-005',grade:7,semester:'上',chapter:'有理数及其运算',difficulty:1,type:'choice',q:'-3的相反数是几？',opts:['-3','0','3','1/3'],a:'3',tags:['相反数']},
  {id:'j7-006',grade:7,semester:'上',chapter:'有理数及其运算',difficulty:1,type:'fill',q:'| -5 | = __',a:'5',tags:['绝对值']},
  {id:'j7-007',grade:7,semester:'上',chapter:'有理数及其运算',difficulty:1,type:'calc',q:'计算：(-5)+(-3)=',a:'-8',tags:['加法']},
  {id:'j7-008',grade:7,semester:'上',chapter:'有理数及其运算',difficulty:1,type:'calc',q:'计算：(-4)×(-3)=',a:'12',tags:['乘法','负负得正']},
  {id:'j7-009',grade:7,semester:'上',chapter:'有理数及其运算',difficulty:2,type:'calc',q:'计算：(-2)+3-5+7=',a:'3',tags:['加减混合']},
  {id:'j7-010',grade:7,semester:'上',chapter:'有理数及其运算',difficulty:2,type:'calc',q:'计算：-2²+(-3)²=',a:'5',tags:['乘方']},
  {id:'j7-011',grade:7,semester:'上',chapter:'有理数及其运算',difficulty:2,type:'calc',q:'计算：(-2)×(-3)×(-4)=',a:'-24',tags:['乘法']},
  {id:'j7-012',grade:7,semester:'上',chapter:'有理数及其运算',difficulty:3,type:'calc',q:'计算：(-1)²×( -2 )³÷(-4)=',a:'2',tags:['乘方','混合','真题']},
  {id:'j7-013',grade:7,semester:'上',chapter:'有理数及其运算',difficulty:1,type:'choice',q:'在数轴上，-3在-2的哪边？',opts:['左边','右边','重合','无法确定'],a:'左边',tags:['数轴']},
  {id:'j7-014',grade:7,semester:'上',chapter:'有理数及其运算',difficulty:2,type:'app',q:'温度从-3℃上升5℃，再下降2℃，最终温度是多少？',a:'(-3)+5-2=0℃',tags:['应用']},

  // ---- 七上 第三章 整式及其加减 ----
  {id:'j7-015',grade:7,semester:'上',chapter:'整式及其加减',difficulty:1,type:'choice',q:'下列哪个是单项式？',opts:['3x','x+y','a-b','m+1'],a:'3x',tags:['单项式']},
  {id:'j7-016',grade:7,semester:'上',chapter:'整式及其加减',difficulty:1,type:'fill',q:'合并同类项：3a+2b-a+4b=__',a:'2a+6b',tags:['合并同类项']},
  {id:'j7-017',grade:7,semester:'上',chapter:'整式及其加减',difficulty:2,type:'calc',q:'计算：2(x-3)-3(x+1)=',a:'2x-6-3x-3=-x-9',tags:['去括号','整式']},
  {id:'j7-018',grade:7,semester:'上',chapter:'整式及其加减',difficulty:2,type:'app',q:'长方形的长为a cm，宽为b cm。求周长和面积。',a:'周长=2(a+b)cm，面积=ab cm²',tags:['长方形','周长','面积']},

  // ---- 七上 第四章 基本平面图形 ----
  {id:'j7-019',grade:7,semester:'上',chapter:'基本平面图形',difficulty:1,type:'choice',q:'两点之间什么最短？',opts:['线段','射线','直线','曲线'],a:'线段',tags:['公理']},
  {id:'j7-020',grade:7,semester:'上',chapter:'基本平面图形',difficulty:1,type:'choice',q:'一个角是35°，它的余角是多少？',opts:['45°','55°','65°','145°'],a:'55°',tags:['余角']},
  {id:'j7-021',grade:7,semester:'上',chapter:'基本平面图形',difficulty:2,type:'calc',q:'已知∠A=42°，求它的补角。',a:'180°-42°=138°',tags:['补角']},
  {id:'j7-022',grade:7,semester:'上',chapter:'基本平面图形',difficulty:2,type:'choice',q:'从N边形的一个顶点出发，可以画多少条对角线？',opts:['N-3','N-2','N-1','N'],a:'N-3',tags:['多边形','对角线']},

  // ---- 七上 第五章 一元一次方程 ----
  {id:'j7-023',grade:7,semester:'上',chapter:'一元一次方程',difficulty:1,type:'choice',q:'解方程 2x+3=11，x=？',opts:['3','4','5','6'],a:'4',tags:['方程','求解']},
  {id:'j7-024',grade:7,semester:'上',chapter:'一元一次方程',difficulty:2,type:'calc',q:'解方程：3(x-2)=15',a:'3x-6=15，3x=21，x=7',tags:['方程','去括号']},
  {id:'j7-025',grade:7,semester:'上',chapter:'一元一次方程',difficulty:2,type:'app',q:'某数加上5，然后乘以2，结果是20，求这个数。',a:'设这个数为x，2(x+5)=20，x+5=10，x=5',tags:['方程','应用']},
  {id:'j7-026',grade:7,semester:'上',chapter:'一元一次方程',difficulty:2,type:'app',q:'小明买了8支铅笔和6本本子，每支铅笔x元，每本本子1.5元，共花了14元。求铅笔单价。',a:'8x+6×1.5=14，8x+9=14，8x=5，x=0.625元',tags:['方程','应用']},
  {id:'j7-027',grade:7,semester:'上',chapter:'一元一次方程',difficulty:3,type:'app',q:'某商场一件商品按标价的八折出售仍获利20元。已知进价为100元，求标价。',a:'0.8x-100=20，0.8x=120，x=150',tags:['方程','打折','真题']},

  // ---- 七上 第六章 数据的收集与整理 ----
  {id:'j7-028',grade:7,semester:'上',chapter:'数据的收集与整理',difficulty:1,type:'choice',q:'要了解全班同学的身高情况，用什么方式？',opts:['全面调查','抽样调查','估计','猜测'],a:'全面调查',tags:['数据','调查']},
  {id:'j7-029',grade:7,semester:'上',chapter:'数据的收集与整理',difficulty:1,type:'choice',q:'扇形统计图的特点是？',opts:['体现变化趋势','体现百分比','体现数量多少','体现分布'],a:'体现百分比',tags:['统计图']},

  // ---- 七下 第一章 整式的乘除 ----
  {id:'j7-030',grade:7,semester:'下',chapter:'整式的乘除',difficulty:1,type:'choice',q:'a³·a²=？',opts:['a⁵','a⁶','a⁹','a'],a:'a⁵',tags:['同底数幂乘法']},
  {id:'j7-031',grade:7,semester:'下',chapter:'整式的乘除',difficulty:1,type:'fill',q:'(a²)³=__（底数不变指数相乘）',a:'a⁶',tags:['幂的乘方']},
  {id:'j7-032',grade:7,semester:'下',chapter:'整式的乘除',difficulty:1,type:'calc',q:'计算：(2a)(3a²)=',a:'6a³',tags:['单项式乘单项式']},
  {id:'j7-033',grade:7,semester:'下',chapter:'整式的乘除',difficulty:2,type:'calc',q:'计算：(x+2)(x-3)=',a:'x²-x-6',tags:['多项式乘多项式']},
  {id:'j7-034',grade:7,semester:'下',chapter:'整式的乘除',difficulty:2,type:'calc',q:'计算：(a+b)(a-b)=',a:'a²-b²',tags:['平方差公式']},
  {id:'j7-035',grade:7,semester:'下',chapter:'整式的乘除',difficulty:3,type:'calc',q:'计算：99×101（利用平方差公式）',a:'(100-1)(100+1)=10000-1=9999',tags:['平方差','真题']},

  // ---- 七下 第二章 相交线与平行线 ----
  {id:'j7-036',grade:7,semester:'下',chapter:'相交线与平行线',difficulty:1,type:'choice',q:'对顶角有什么性质？',opts:['相等','互补','互余','和为90°'],a:'相等',tags:['对顶角']},
  {id:'j7-037',grade:7,semester:'下',chapter:'相交线与平行线',difficulty:1,type:'choice',q:'两直线平行，同位角有什么关系？',opts:['相等','互补','互余','和为180°'],a:'相等',tags:['平行线','同位角']},
  {id:'j7-038',grade:7,semester:'下',chapter:'相交线与平行线',difficulty:2,type:'fill',q:'∠1+∠2=180°，若∠1=120°，则∠2=__',a:'60°',tags:['邻补角']},
  {id:'j7-039',grade:7,semester:'下',chapter:'相交线与平行线',difficulty:2,type:'proof',q:'如图，直线a∥b，∠1=58°，求∠2的度数。',a:'a∥b，同位角相等→∠2=∠1=58°',tags:['平行线性质']},

  // ---- 七下 三角形初步 ----
  {id:'j7-040',grade:7,semester:'下',chapter:'三角形',difficulty:1,type:'fill',q:'三角形三个内角和等于__',a:'180°',tags:['内角和']},
  {id:'j7-041',grade:7,semester:'下',chapter:'三角形',difficulty:2,type:'calc',q:'三角形三边长为3、4、x，x的取值范围是？',a:'1<x<7',tags:['三边关系']},

  // ---- 七下 轴对称 ----
  {id:'j7-042',grade:7,semester:'下',chapter:'生活中的轴对称',difficulty:1,type:'choice',q:'下列图形中，不是轴对称图形的是？',opts:['圆','等边三角形','平行四边形','正方形'],a:'平行四边形',tags:['轴对称']},

  // ---- 七下 概率 ----
  {id:'j7-043',grade:7,semester:'下',chapter:'概率初步',difficulty:1,type:'calc',q:'一个骰子掷一次，点数为6的概率是多少？',a:'1/6',tags:['概率']},
  {id:'j7-044',grade:7,semester:'下',chapter:'概率初步',difficulty:2,type:'choice',q:'从1,2,3,4四个数中任取一个，是偶数的概率？',opts:['1/2','1/4','1/3','3/4'],a:'1/2',tags:['概率']},
];

// ============================================================
// 八年级（北师大版 上+下）
// ============================================================
const g8 = [
  // ---- 八上 第一章 勾股定理 ----
  {id:'j8-001',grade:8,semester:'上',chapter:'勾股定理',difficulty:1,type:'choice',q:'直角三角形的两条直角边分别是3和4，斜边是？',opts:['5','6','7','8'],a:'5',tags:['勾股定理']},
  {id:'j8-002',grade:8,semester:'上',chapter:'勾股定理',difficulty:1,type:'fill',q:'勾股定理公式：a²+b²=__（a、b为直角边）',a:'c²',tags:['勾股定理']},
  {id:'j8-003',grade:8,semester:'上',chapter:'勾股定理',difficulty:2,type:'calc',q:'一直角三角形的直角边长分别为6和8，求斜边长。',a:'√(6²+8²)=√(36+64)=√100=10',tags:['勾股定理','计算']},
  {id:'j8-004',grade:8,semester:'上',chapter:'勾股定理',difficulty:3,type:'app',q:'如图，一座梯子长5米，靠在一面墙上，梯子底部距离墙脚3米，求梯子顶端离地面多高？',a:'√(5²-3²)=√(25-9)=√16=4米',tags:['勾股定理','应用','真题']},
  {id:'j8-005',grade:8,semester:'上',chapter:'勾股定理',difficulty:2,type:'app',q:'旗杆的绳子垂在地上多出3米，将绳子拉开10米后绳子刚好拉直，求旗杆高度。',a:'设旗杆高h米，则(h+3)²=h²+10²，h²+6h+9=h²+100，6h=91，h=15.17',tags:['勾股定理','应用']},

  // ---- 八上 第二章 实数 ----
  {id:'j8-006',grade:8,semester:'上',chapter:'实数',difficulty:1,type:'choice',q:'下列哪个是无理数？',opts:['3.14','√2','1/2','0'],a:'√2',tags:['无理数']},
  {id:'j8-007',grade:8,semester:'上',chapter:'实数',difficulty:2,type:'calc',q:'计算：√9 + √16 =',a:'3+4=7',tags:['算术平方根']},
  {id:'j8-008',grade:8,semester:'上',chapter:'实数',difficulty:2,type:'calc',q:'求值：³√(-8)=',a:'-2',tags:['立方根']},
  {id:'j8-009',grade:8,semester:'上',chapter:'实数',difficulty:3,type:'calc',q:'√2在数轴上如何表示？（简述作法）',a:'以原点为圆心，边长为1的正方形对角线长度为半径画弧与数轴的交点',tags:['无理数','数轴','真题']},

  // ---- 八上 第三章 位置与坐标 ----
  {id:'j8-010',grade:8,semester:'上',chapter:'位置与坐标',difficulty:1,type:'choice',q:'点(0,-3)位于什么位置？',opts:['x轴上','y轴上','第一象限','第三象限'],a:'y轴上',tags:['坐标系']},
  {id:'j8-011',grade:8,semester:'上',chapter:'位置与坐标',difficulty:1,type:'fill',q:'点A(2,3)关于x轴对称的点B的坐标是__',a:'(2,-3)',tags:['对称']},

  // ---- 八上 第四章 一次函数 ----
  {id:'j8-012',grade:8,semester:'上',chapter:'一次函数',difficulty:1,type:'choice',q:'一次函数y=2x+3中，k=？',opts:['2','3','-2','-3'],a:'2',tags:['一次函数','斜率']},
  {id:'j8-013',grade:8,semester:'上',chapter:'一次函数',difficulty:2,type:'choice',q:'直线y=kx+b中，k>0表示什么？',opts:['直线上升','直线下降','水平线','竖直线'],a:'直线上升',tags:['一次函数','增减性']},
  {id:'j8-014',grade:8,semester:'上',chapter:'一次函数',difficulty:2,type:'calc',q:'已知一次函数过点(1,3)和(2,5)，求解析式。',a:'k=(5-3)/(2-1)=2，y-3=2(x-1)→y=2x+1',tags:['一次函数','待定系数']},
  {id:'j8-015',grade:8,semester:'上',chapter:'一次函数',difficulty:3,type:'app',q:'某水库蓄水量y(万m³)与时间x(天)的关系为y=5x+120，求30天后的蓄水量。',a:'y=5×30+120=150+120=270万m³',tags:['一次函数','应用','真题']},

  // ---- 八上 第五章 二元一次方程组 ----
  {id:'j8-016',grade:8,semester:'上',chapter:'二元一次方程组',difficulty:1,type:'choice',q:'满足方程组 x+y=5 且 x-y=1 的x=？',opts:['2','3','4','5'],a:'3',tags:['方程组']},
  {id:'j8-017',grade:8,semester:'上',chapter:'二元一次方程组',difficulty:2,type:'calc',q:'用代入法解：{ x+y=7, y=2x }',a:'x+2x=7，3x=7，x=7/3，y=14/3',tags:['代入法','方程组']},
  {id:'j8-018',grade:8,semester:'上',chapter:'二元一次方程组',difficulty:2,type:'app',q:'鸡兔同笼，共10只，32条腿，各有多少只？',a:'设鸡x兔y：x+y=10，2x+4y=32→2(10-y)+4y=32→20+2y=32→y=6→x=4',tags:['鸡兔同笼','方程组']},

  // ---- 八下 第一章 三角形的证明 ----
  {id:'j8-019',grade:8,semester:'下',chapter:'三角形的证明',difficulty:1,type:'choice',q:'等腰三角形两底角的关系是？',opts:['相等','互补','互余','和为180°'],a:'相等',tags:['等腰三角形']},
  {id:'j8-020',grade:8,semester:'下',chapter:'三角形的证明',difficulty:2,type:'proof',q:'已知△ABC中，AB=AC，求证：∠B=∠C。',a:'过A作AD⊥BC于D，则RT△ABD≌RT△ACD(HL)，所以∠B=∠C',tags:['等腰三角形','证明']},
  {id:'j8-021',grade:8,semester:'下',chapter:'三角形的证明',difficulty:2,type:'choice',q:'直角三角形斜边上的中线等于斜边的多少？',opts:['一半','一倍','两倍','三倍'],a:'一半',tags:['直角三角形','中线']},

  // ---- 八下 第二章 一元一次不等式 ----
  {id:'j8-022',grade:8,semester:'下',chapter:'一元一次不等式',difficulty:1,type:'choice',q:'不等式两边乘以同一个负数，不等号方向__',opts:['不变','改变','无法确定','都不对'],a:'改变',tags:['不等式性质']},
  {id:'j8-023',grade:8,semester:'下',chapter:'一元一次不等式',difficulty:2,type:'calc',q:'解不等式：3x-5≥7',a:'3x≥12，x≥4',tags:['不等式']},
  {id:'j8-024',grade:8,semester:'下',chapter:'一元一次不等式',difficulty:2,type:'app',q:'某学校组织春游，人数80人，每辆车能坐45人，至少需要多少辆车？',a:'45x≥80，x≥80/45，x≥17.78，至少需要18辆',tags:['不等式应用']},

  // ---- 八下 因式分解 ----
  {id:'j8-025',grade:8,semester:'下',chapter:'因式分解',difficulty:1,type:'choice',q:'x²-4因式分解的结果是？',opts:['(x+2)(x-2)','(x+4)(x-4)','(x+2)²','(x-2)²'],a:'(x+2)(x-2)',tags:['平方差','因式分解']},
  {id:'j8-026',grade:8,semester:'下',chapter:'因式分解',difficulty:2,type:'calc',q:'因式分解：x²+6x+9',a:'(x+3)²',tags:['完全平方','因式分解']},

  // ---- 八下 分式 ----
  {id:'j8-027',grade:8,semester:'下',chapter:'分式与分式方程',difficulty:1,type:'choice',q:'当x取何值时，分式1/(x-2)有意义？',opts:['x=2','x≠2','x>2','x<2'],a:'x≠2',tags:['分式条件']},
  {id:'j8-028',grade:8,semester:'下',chapter:'分式与分式方程',difficulty:2,type:'calc',q:'计算：1/a+1/b=',a:'(a+b)/ab',tags:['分式加减']},

  // ---- 八下 平行四边形 ----
  {id:'j8-029',grade:8,semester:'下',chapter:'平行四边形',difficulty:1,type:'choice',q:'平行四边形的对边的关系是？',opts:['平行且相等','只平行不相交','只相等不平行','不平行也不相等'],a:'平行且相等',tags:['平行四边形性质']},
  {id:'j8-030',grade:8,semester:'下',chapter:'平行四边形',difficulty:2,type:'calc',q:'平行四边形一组邻边分别为5和8，求周长。',a:'2(5+8)=26',tags:['平行四边形周长']},
];

// ============================================================
// 九年级（北师大版 上+下）
// ============================================================
const g9 = [
  // ---- 九上 第一章 特殊平行四边形 ----
  {id:'j9-001',grade:9,semester:'上',chapter:'特殊平行四边形',difficulty:1,type:'choice',q:'矩形的对角线有什么性质？',opts:['互相垂直','互相平分且相等','互相平分','相等'],a:'互相平分且相等',tags:['矩形性质']},
  {id:'j9-002',grade:9,semester:'上',chapter:'特殊平行四边形',difficulty:2,type:'proof',q:'求证：菱形的对角线互相垂直。',a:'已知菱形ABCD对角线交于O，在△AOB和△AOD中，AB=AD，BO=DO，AO=AO→△AOB≌△AOD→∠AOB=∠AOD=90°',tags:['菱形','证明']},
  {id:'j9-003',grade:9,semester:'上',chapter:'特殊平行四边形',difficulty:2,type:'calc',q:'正方形的对角线长4√2，求它的面积。',a:'设边长为a，则a√2=4√2→a=4，面积=16',tags:['正方形','面积']},

  // ---- 九上 第二章 一元二次方程 ----
  {id:'j9-004',grade:9,semester:'上',chapter:'一元二次方程',difficulty:1,type:'choice',q:'x²-5x+6=0的根是？',opts:['2,3','-2,-3','1,6','-1,-6'],a:'2,3',tags:['一元二次方程','因式分解']},
  {id:'j9-005',grade:9,semester:'上',chapter:'一元二次方程',difficulty:1,type:'fill',q:'一元二次方程ax²+bx+c=0的判别式Δ=__',a:'b²-4ac',tags:['判别式']},
  {id:'j9-006',grade:9,semester:'上',chapter:'一元二次方程',difficulty:2,type:'calc',q:'用配方法解：x²+6x-7=0',a:'x²+6x+9=16→(x+3)²=16→x+3=±4→x=1或x=-7',tags:['配方法']},
  {id:'j9-007',grade:9,semester:'上',chapter:'一元二次方程',difficulty:2,type:'calc',q:'用公式法解：2x²-5x+2=0',a:'Δ=25-16=9，x=(5±3)/4→x=2或x=1/2',tags:['公式法']},
  {id:'j9-008',grade:9,semester:'上',chapter:'一元二次方程',difficulty:2,type:'app',q:'长方形的长比宽多3cm，面积54cm²，求长和宽。',a:'设宽x，则x(x+3)=54→x²+3x-54=0→(x+9)(x-6)=0→x=6，长=9',tags:['面积','方程应用']},
  {id:'j9-009',grade:9,semester:'上',chapter:'一元二次方程',difficulty:3,type:'app',q:'某商品连续两次降价10%后售价为162元，求原价。',a:'原价x，x(1-10%)²=162→x×0.81=162→x=200',tags:['降价','应用','真题']},

  // ---- 九上 三角形的相似 ----
  {id:'j9-010',grade:9,semester:'上',chapter:'图形的相似',difficulty:1,type:'choice',q:'两个三角形相似的条件中，AA表示什么？',opts:['两角对应相等','两边成比例夹角相等','三边成比例','斜边一直角边成比例'],a:'两角对应相等',tags:['相似判定']},
  {id:'j9-011',grade:9,semester:'上',chapter:'图形的相似',difficulty:2,type:'calc',q:'△ABC∼△DEF，AB=6，DE=3，BC=8，求EF。',a:'相似比=6:3=2:1，EF=BC/2=4',tags:['相似比']},
  {id:'j9-012',grade:9,semester:'上',chapter:'图形的相似',difficulty:2,type:'app',q:'在同一时刻，1.8m高的人影长1.2m，树影长4m，求树高。',a:'相似三角形：人高/人影=树高/树影→1.8/1.2=树高/4→树高=6m',tags:['相似','应用']},

  // ---- 九下 解直角三角形 ----
  {id:'j9-013',grade:9,semester:'下',chapter:'直角三角形的边角关系',difficulty:1,type:'choice',q:'sin30°=？',opts:['0','1/2','√2/2','√3/2'],a:'1/2',tags:['三角函数','特殊角']},
  {id:'j9-014',grade:9,semester:'下',chapter:'直角三角形的边角关系',difficulty:1,type:'fill',q:'tan45°=__',a:'1',tags:['三角函数']},
  {id:'j9-015',grade:9,semester:'下',chapter:'直角三角形的边角关系',difficulty:2,type:'calc',q:'在Rt△ABC中，∠C=90°，∠A=30°，BC=5，求AB。',a:'sin30°=BC/AB→1/2=5/AB→AB=10',tags:['三角函数','计算']},
  {id:'j9-016',grade:9,semester:'下',chapter:'直角三角形的边角关系',difficulty:2,type:'app',q:'一栋楼高30米，从楼顶看地面物体的俯角为45°，求物体到楼底的距离。',a:'tan45°=30/距离→距离=30÷1=30米',tags:['俯角','应用']},

  // ---- 九下 二次函数 ----
  {id:'j9-017',grade:9,semester:'下',chapter:'二次函数',difficulty:1,type:'choice',q:'二次函数y=x²的图像开口方向是？',opts:['向上','向下','向左','向右'],a:'向上',tags:['二次函数','开口']},
  {id:'j9-018',grade:9,semester:'下',chapter:'二次函数',difficulty:2,type:'calc',q:'写出y=2(x-3)²+1的顶点坐标。',a:'(3,1)',tags:['顶点式','顶点']},
  {id:'j9-019',grade:9,semester:'下',chapter:'二次函数',difficulty:2,type:'calc',q:'求y=x²-6x+5的顶点坐标和对称轴。',a:'y=(x-3)²-4，顶点(3,-4)，对称轴x=3',tags:['配方法','顶点']},
  {id:'j9-020',grade:9,semester:'下',chapter:'二次函数',difficulty:3,type:'app',q:'某商品利润与销量关系为y=-x²+20x-75（x为销量），求最大利润。',a:'y=-(x²-20x)-75=-(x-10)²+25，最大利润25',tags:['二次函数应用','最值','真题']},

  // ---- 九下 圆 ----
  {id:'j9-021',grade:9,semester:'下',chapter:'圆',difficulty:1,type:'choice',q:'圆的周长公式是？',opts:['C=πr','C=πd','C=πr²','C=2πd'],a:'C=πd',tags:['圆','周长']},
  {id:'j9-022',grade:9,semester:'下',chapter:'圆',difficulty:1,type:'choice',q:'直径所对的圆周角是？',opts:['锐角','直角','钝角','平角'],a:'直角',tags:['圆周角定理']},
  {id:'j9-023',grade:9,semester:'下',chapter:'圆',difficulty:2,type:'calc',q:'圆的半径r=5，求圆的面积。（π=3.14）',a:'3.14×25=78.5',tags:['圆面积']},
  {id:'j9-024',grade:9,semester:'下',chapter:'圆',difficulty:3,type:'proof',q:'求证：圆内接四边形的对角互补。',a:'圆内接四边形ABCD，连接AC和BD，∠A+∠C=圆心角之和/2=360°/2=180°',tags:['圆内接四边形','证明','真题']},

  // ---- 九下 反比例函数 ----
  {id:'j9-025',grade:9,semester:'下',chapter:'反比例函数',difficulty:1,type:'choice',q:'y=6/x是什么函数？',opts:['一次函数','二次函数','反比例函数','正比例函数'],a:'反比例函数',tags:['反比例函数']},
  {id:'j9-026',grade:9,semester:'下',chapter:'反比例函数',difficulty:2,type:'calc',q:'反比例函数y=k/x经过点(2,3)，求k和解析式。',a:'代入：3=k/2→k=6→y=6/x',tags:['待定系数']},
  {id:'j9-027',grade:9,semester:'下',chapter:'反比例函数',difficulty:3,type:'app',q:'某工程队修路，每天修x米，需要的天数y与x成反比例。若每天修40米需要15天，求每天修50米需要多少天？',a:'y=k/x，15=k/40→k=600，y=600/50=12天',tags:['反比例','应用']},
  {id:'j9-028',grade:9,semester:'上',chapter:'投影与视图',difficulty:1,type:'choice',q:'太阳光下，物体的影子方向是？',opts:['与阳光方向相同','与阳光方向相反','垂直','不确定'],a:'与阳光方向相反'},

  // ---- 综合真题 ----
  {id:'j9-029',grade:9,semester:'下',chapter:'总复习',difficulty:3,type:'calc',q:'计算：sin60°+tan60°-cos30°',a:'√3/2+√3-√3/2=√3',tags:['三角函数','计算']},
  {id:'j9-030',grade:9,semester:'下',chapter:'总复习',difficulty:3,type:'calc',q:'解方程：2x²-4x+1=0（用公式法）',a:'Δ=16-8=8，x=(4±√8)/4=(4±2√2)/4=1±√2/2',tags:['一元二次方程','公式法']},
];

// ============================================================
// 合并
// ============================================================
const all = [...g7, ...g8, ...g9];

console.log(`[初中数学-北师大版] 已加载 ${all.length} 题`);

return all;

})();