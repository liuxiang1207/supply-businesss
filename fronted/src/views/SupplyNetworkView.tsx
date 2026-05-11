import React from 'react';
import {
  Boxes,
  Building2,
  Factory,
  Filter,
  MapPinned,
  Network,
  PackageCheck,
  Route,
  Search,
  Ship,
  Truck,
} from 'lucide-react';
import { cn } from '../lib/utils';

type NodeLevel = 'core' | 'normal' | 'watch';
type ViewMode = '事件概览' | '商品' | '公司' | '原材料' | '运输路线';

type NetworkNode = {
  id: string;
  layer: string;
  name: string;
  meta: string;
  x: number;
  y: number;
  icon: React.ComponentType<{ className?: string }>;
  level: NodeLevel;
};

type RouteRow = {
  name: string;
  mode: string;
  from: string;
  via: string;
  to: string;
  carrier: string;
  eta: string;
  frequency: string;
  status: string;
  impact: string;
  action: string;
  level: 'watch' | 'normal';
};

type RelationRow = {
  from: string;
  relation: string;
  to: string;
  effect: string;
  level: 'watch' | 'normal';
};

type NetworkDataset = {
  key: string;
  eventKey: string;
  mode: ViewMode;
  title: string;
  subtitle: string;
  nodes: NetworkNode[];
  routes: RouteRow[];
  relations: RelationRow[];
  focus: Array<{ label: string; value: string; note: string; icon: React.ComponentType<{ className?: string }>; tone: string }>;
};

const eventOptions = [
  { key: 'port-congestion', title: '宁波港拥堵升级', note: '港口等待与海运交付风险' },
  { key: 'supplier-capacity', title: '越南供应商产能波动', note: '供应商产能与跨境调拨风险' },
];

const networkLayers = [
  { label: '上游', x: 18, left: 4, width: 28, note: '供应商 / 外部资源', surface: 'from-sky-50/90 to-blue-50/55 border-sky-100' },
  { label: '本企业', x: 50, left: 36, width: 28, note: '工厂 / 物料 / 仓配', surface: 'from-emerald-50/90 to-teal-50/55 border-emerald-100' },
  { label: '下游', x: 82, left: 68, width: 28, note: '分拨 / 客户方向', surface: 'from-amber-50/90 to-orange-50/55 border-amber-100' },
];

const datasets: NetworkDataset[] = [
  {
    key: 'event-port',
    eventKey: 'port-congestion',
    mode: '事件概览',
    title: '宁波港拥堵升级',
    subtitle: '从外部港口事件出发，查看哪些供应商、工厂、物料和下游交付节点被连带影响。',
    nodes: [
      { id: 'S1', layer: '上游', name: '宁波港股份', meta: '港口作业与集货', x: 18, y: 25, icon: Building2, level: 'watch' },
      { id: 'S2', layer: '上游', name: '华东仓配车队', meta: '集港短驳资源', x: 18, y: 68, icon: Truck, level: 'watch' },
      { id: 'F1', layer: '本企业', name: '华东总装工厂', meta: '18 单欧洲订单', x: 50, y: 44, icon: Factory, level: 'core' },
      { id: 'M1', layer: '本企业', name: '电池模组', meta: '优先出货物料', x: 50, y: 72, icon: PackageCheck, level: 'watch' },
      { id: 'D1', layer: '下游', name: '欧洲分拨中心', meta: '客户交付前置节点', x: 82, y: 36, icon: Route, level: 'watch' },
      { id: 'D2', layer: '下游', name: '西欧经销客户', meta: '承诺交期敏感', x: 82, y: 68, icon: Building2, level: 'watch' },
    ],
    routes: [
      route('华东集港短驳线', '陆运短驳', '华东总装工厂', '宁波港作业区', '宁波港出口闸口', '华东仓配车队', '8h', '每日 6 班', '等待 +6h', '装船窗口被压缩，欧洲客户订单存在滚船风险。', '提前放行已备货批次，预留夜间短驳车辆。', 'watch'),
      route('华东至欧洲海运线', '海运主线', '宁波港', '鹿特丹港', '欧洲分拨中心', 'Maersk / COSCO', '22天', '每周 3 船', '交付窗口 36h', '主干航线延误会直接影响欧洲客户承诺交付日。', '评估改走上海港或拆分高优先级订单空运。', 'watch'),
    ],
    relations: [
      relation('宁波港股份', '作业拥堵', '华东总装工厂', '港口等待时间上升，使已完工订单无法按计划装船。', 'watch'),
      relation('电池模组', '走货依赖', '欧洲分拨中心', '电池模组对应欧洲客户订单，线路延迟会造成承诺交期风险。', 'watch'),
      relation('华东仓配车队', '短驳承接', '宁波港出口闸口', '短驳车辆排队会进一步放大港口拥堵对客户交付的影响。', 'watch'),
    ],
    focus: focus('外部事件', '1', '港口拥堵', '客户订单', '18', '欧洲交付单', '受影响物料', '3', '电池模组等', '运输路线', '2', '短驳 + 海运'),
  },
  {
    key: 'product-battery',
    eventKey: 'port-congestion',
    mode: '商品',
    title: '电池模组',
    subtitle: '从商品出发，查看它依赖哪些上游、在哪些工厂加工、通过哪些下游节点交付。',
    nodes: [
      { id: 'S1', layer: '上游', name: '锂盐供应商', meta: '正极材料来源', x: 18, y: 24, icon: Building2, level: 'watch' },
      { id: 'S2', layer: '上游', name: '车规芯片供应商', meta: 'BMS 控制芯片', x: 18, y: 68, icon: Boxes, level: 'normal' },
      { id: 'F1', layer: '本企业', name: '华东电池工厂', meta: '模组装配', x: 50, y: 42, icon: Factory, level: 'core' },
      { id: 'M1', layer: '本企业', name: '电池模组', meta: '客户关键商品', x: 50, y: 72, icon: PackageCheck, level: 'core' },
      { id: 'D1', layer: '下游', name: '欧洲新能源客户', meta: '整车装配计划', x: 82, y: 34, icon: Building2, level: 'watch' },
      { id: 'D2', layer: '下游', name: '西欧备件仓', meta: '售后备件需求', x: 82, y: 68, icon: Route, level: 'normal' },
    ],
    routes: [
      route('华东电池工厂至欧洲客户线', '海运 + 陆运', '华东电池工厂', '宁波港 / 鹿特丹港', '欧洲新能源客户', 'Maersk / DHL', '24天', '每周 2 船', '关注', '商品主交付链路较长，港口拥堵会影响客户装配计划。', '为高优先级客户准备拆单空运或欧洲仓调拨。', 'watch'),
      route('华东至西欧备件仓', '海运主线', '华东电池工厂', '鹿特丹港', '西欧备件仓', 'COSCO', '23天', '每周 1 船', '正常', '备件仓有缓冲库存，短期风险低于直发客户。', '维持安全库存下限，观察港口 ETA。', 'normal'),
    ],
    relations: [
      relation('锂盐供应商', '供应原料', '电池模组', '锂盐延迟会影响模组投料节奏。', 'watch'),
      relation('华东电池工厂', '装配商品', '欧洲新能源客户', '商品对应客户装配计划，延期会影响客户产线。', 'watch'),
      relation('车规芯片供应商', '供应芯片', '华东电池工厂', 'BMS 芯片短缺会限制模组出货。', 'normal'),
    ],
    focus: focus('商品', '电池模组', '客户关键商品', '上游依赖', '2', '锂盐 / 芯片', '关联客户', '4', '欧洲客户', '运输路线', '2', '直发 + 备件'),
  },
  {
    key: 'company-vietnam',
    eventKey: 'supplier-capacity',
    mode: '公司',
    title: '越南组装厂 A',
    subtitle: '从公司出发，查看它在上下游网络中的位置，以及哪些物料、工厂和路线会受它影响。',
    nodes: [
      { id: 'S1', layer: '上游', name: '越南组装厂 A', meta: '控制器组件供应', x: 18, y: 36, icon: Building2, level: 'watch' },
      { id: 'S2', layer: '上游', name: '本地线束供应商', meta: '二级供应商', x: 18, y: 70, icon: Boxes, level: 'normal' },
      { id: 'F1', layer: '本企业', name: '华南装配区', meta: '接收控制器组件', x: 50, y: 42, icon: Factory, level: 'core' },
      { id: 'M1', layer: '本企业', name: '控制器组件', meta: '6 单装配订单', x: 50, y: 72, icon: PackageCheck, level: 'watch' },
      { id: 'D1', layer: '下游', name: '华东总装工厂', meta: '最终装配', x: 82, y: 38, icon: Factory, level: 'watch' },
      { id: 'D2', layer: '下游', name: '国内客户交付区', meta: '短周期订单', x: 82, y: 68, icon: Building2, level: 'normal' },
    ],
    routes: [
      route('越南至华南调拨线', '跨境陆运', '越南组装厂 A', '友谊关口岸', '华南装配区', '跨境干线承运商', '48h', '隔日 1 班', '排产待确认', '供应商产能波动会通过跨境调拨影响华南装配节奏。', '要求供应商每日回传 7 天产能，并准备深圳替代产能。', 'watch'),
      route('华南至华东短驳线', '国内陆运', '华南装配区', '江西中转仓', '华东总装工厂', '国内干线车队', '36h', '每日 2 班', '正常', '下游短驳稳定，主要风险仍在越南供应商侧。', '保持预约车位，不提前扩大安全库存。', 'normal'),
    ],
    relations: [
      relation('越南组装厂 A', '供应组件', '控制器组件', '产能低于计划会直接造成控制器组件缺口。', 'watch'),
      relation('控制器组件', '投入装配', '华东总装工厂', '组件缺口会让最终装配订单顺延。', 'watch'),
      relation('本地线束供应商', '二级供给', '越南组装厂 A', '二级供给正常，可暂不作为主要风险源。', 'normal'),
    ],
    focus: focus('公司', '越南组装厂 A', '上游供应商', '影响物料', '1', '控制器组件', '影响订单', '6', '装配订单', '运输路线', '2', '跨境 + 国内'),
  },
  {
    key: 'raw-lithium',
    eventKey: 'port-congestion',
    mode: '原材料',
    title: '锂盐原料',
    subtitle: '从原材料出发，查看源头、库存、投料工厂和下游商品之间的传导关系。',
    nodes: [
      { id: 'S1', layer: '上游', name: '南美盐湖供应商', meta: '锂盐原料源头', x: 18, y: 30, icon: Building2, level: 'watch' },
      { id: 'S2', layer: '上游', name: '清关代理公司', meta: '进口清关节点', x: 18, y: 66, icon: Route, level: 'watch' },
      { id: 'F1', layer: '本企业', name: '华东材料仓', meta: '库存覆盖 5 天', x: 50, y: 42, icon: Boxes, level: 'watch' },
      { id: 'M1', layer: '本企业', name: '电芯材料投料线', meta: '1 条产线暴露', x: 50, y: 72, icon: Factory, level: 'core' },
      { id: 'D1', layer: '下游', name: '电池模组', meta: '受原料节奏影响', x: 82, y: 38, icon: PackageCheck, level: 'watch' },
      { id: 'D2', layer: '下游', name: '欧洲客户订单', meta: '9 单需观察', x: 82, y: 70, icon: Building2, level: 'watch' },
    ],
    routes: [
      route('南美至华东原料线', '海运 + 清关', '南美盐湖供应商', '跨境清关口', '华东材料仓', '原料承运商 / 清关代理', '31天', '每月 2 批', '清关 +18h', '清关延迟会降低材料仓库存覆盖，影响电芯投料计划。', '释放备用库存，并确认下一批到厂时间。', 'watch'),
      route('材料仓至电芯工厂短驳', '园区短驳', '华东材料仓', '厂内质检点', '电芯材料投料线', '园区物流', '4h', '每日 4 班', '正常', '厂内短驳正常，风险集中在进口到仓。', '保持质检优先级，避免到仓后排队。', 'normal'),
    ],
    relations: [
      relation('南美盐湖供应商', '供应原料', '华东材料仓', '到厂延迟会压低库存覆盖天数。', 'watch'),
      relation('华东材料仓', '释放库存', '电芯材料投料线', '库存不足会造成投料计划重排。', 'watch'),
      relation('电芯材料投料线', '产出商品', '电池模组', '原料延迟最终会传导到模组客户订单。', 'watch'),
    ],
    focus: focus('原材料', '锂盐', '上游源头', '库存覆盖', '5天', '接近安全线', '暴露产线', '1', '电芯材料', '运输路线', '2', '进口 + 短驳'),
  },
  {
    key: 'route-europe',
    eventKey: 'port-congestion',
    mode: '运输路线',
    title: '华东至欧洲海运线',
    subtitle: '从运输路线出发，查看这条线路连接哪些上游节点、本企业节点和下游交付节点。',
    nodes: [
      { id: 'S1', layer: '上游', name: '宁波港作业区', meta: '港口装船节点', x: 18, y: 34, icon: Ship, level: 'watch' },
      { id: 'S2', layer: '上游', name: '华东仓配车队', meta: '入港短驳资源', x: 18, y: 70, icon: Truck, level: 'watch' },
      { id: 'F1', layer: '本企业', name: '华东总装工厂', meta: '待发欧洲订单', x: 50, y: 42, icon: Factory, level: 'core' },
      { id: 'M1', layer: '本企业', name: '电池模组', meta: '装船优先物料', x: 50, y: 72, icon: PackageCheck, level: 'watch' },
      { id: 'D1', layer: '下游', name: '鹿特丹港', meta: '欧洲入境港', x: 82, y: 34, icon: MapPinned, level: 'watch' },
      { id: 'D2', layer: '下游', name: '欧洲分拨中心', meta: '客户交付前置仓', x: 82, y: 68, icon: Route, level: 'watch' },
    ],
    routes: [
      route('华东集港短驳线', '陆运短驳', '华东总装工厂', '宁波港作业区', '宁波港出口闸口', '华东仓配车队', '8h', '每日 6 班', '等待 +6h', '短驳排队会压缩主航线装船时间。', '提前预约港区窗口，拆分高优先级批次。', 'watch'),
      route('华东至欧洲海运线', '海运主线', '宁波港', '鹿特丹港', '欧洲分拨中心', 'Maersk / COSCO', '22天', '每周 3 船', '交付窗口 36h', '主航线延迟直接影响欧洲客户承诺交付。', '评估改港、改船或高优先级空运。', 'watch'),
    ],
    relations: [
      relation('华东总装工厂', '发运依赖', '华东至欧洲海运线', '已完工订单需要通过该线路交付欧洲客户。', 'watch'),
      relation('宁波港作业区', '装船瓶颈', '鹿特丹港', '港口拥堵会造成船期错过和到港延迟。', 'watch'),
      relation('欧洲分拨中心', '承接交付', '客户订单', '到仓延迟会影响后续分拨与签收。', 'watch'),
    ],
    focus: focus('运输路线', '海运线', '华东至欧洲', '关联商品', '3', '电池模组等', '关联公司', '4', '港口/仓配', '客户订单', '18', '欧洲交付单'),
  },
  {
    key: 'product-controller',
    eventKey: 'supplier-capacity',
    mode: '商品',
    title: '控制器组件',
    subtitle: '在越南供应商产能事件下，查看控制器组件的上下游依赖和调拨路线。',
    nodes: [
      { id: 'S1', layer: '上游', name: '越南组装厂 A', meta: '控制器组件供应', x: 18, y: 36, icon: Building2, level: 'watch' },
      { id: 'S2', layer: '上游', name: '本地线束供应商', meta: '二级供应商', x: 18, y: 70, icon: Boxes, level: 'normal' },
      { id: 'F1', layer: '本企业', name: '华南装配区', meta: '接收并检测组件', x: 50, y: 42, icon: Factory, level: 'core' },
      { id: 'M1', layer: '本企业', name: '控制器组件', meta: '6 单装配订单', x: 50, y: 72, icon: PackageCheck, level: 'watch' },
      { id: 'D1', layer: '下游', name: '华东总装工厂', meta: '最终装配', x: 82, y: 38, icon: Factory, level: 'watch' },
      { id: 'D2', layer: '下游', name: '国内客户交付区', meta: '短周期订单', x: 82, y: 68, icon: Building2, level: 'normal' },
    ],
    routes: [
      route('越南至华南调拨线', '跨境陆运', '越南组装厂 A', '友谊关口岸', '华南装配区', '跨境干线承运商', '48h', '隔日 1 班', '排产待确认', '产能波动通过跨境调拨影响华南装配。', '要求供应商每日回传 7 天产能。', 'watch'),
      route('华南至华东短驳线', '国内陆运', '华南装配区', '江西中转仓', '华东总装工厂', '国内干线车队', '36h', '每日 2 班', '正常', '下游短驳稳定，主要风险在供应商侧。', '保持预约车位，不提前扩大库存。', 'normal'),
    ],
    relations: [
      relation('越南组装厂 A', '供应组件', '控制器组件', '产能低于计划会造成控制器组件缺口。', 'watch'),
      relation('控制器组件', '投入装配', '华东总装工厂', '组件缺口会让最终装配订单顺延。', 'watch'),
    ],
    focus: focus('商品', '控制器组件', '事件内商品', '上游公司', '1', '越南组装厂', '影响订单', '6', '装配订单', '运输路线', '2', '跨境 + 国内'),
  },
];

function route(name: string, mode: string, from: string, via: string, to: string, carrier: string, eta: string, frequency: string, status: string, impact: string, action: string, level: 'watch' | 'normal'): RouteRow {
  return { name, mode, from, via, to, carrier, eta, frequency, status, impact, action, level };
}

function relation(from: string, relationText: string, to: string, effect: string, level: 'watch' | 'normal'): RelationRow {
  return { from, relation: relationText, to, effect, level };
}

function focus(label1: string, value1: string, note1: string, label2: string, value2: string, note2: string, label3: string, value3: string, note3: string, label4: string, value4: string, note4: string): NetworkDataset['focus'] {
  return [
    { label: label1, value: value1, note: note1, icon: Building2, tone: 'from-sky-50 to-blue-50 text-sky-700 border-sky-200' },
    { label: label2, value: value2, note: note2, icon: Factory, tone: 'from-emerald-50 to-teal-50 text-emerald-700 border-emerald-200' },
    { label: label3, value: value3, note: note3, icon: PackageCheck, tone: 'from-amber-50 to-yellow-50 text-amber-700 border-amber-200' },
    { label: label4, value: value4, note: note4, icon: Route, tone: 'from-rose-50 to-red-50 text-rose-700 border-rose-200' },
  ];
}

const toneMap: Record<NodeLevel, string> = {
  core: 'border-blue-300 bg-blue-50 text-blue-800 shadow-blue-100',
  normal: 'border-emerald-200 bg-emerald-50 text-emerald-800 shadow-emerald-100',
  watch: 'border-amber-300 bg-amber-50 text-amber-800 shadow-amber-100',
};

export const SupplyNetworkView: React.FC = () => {
  const [activeEventKey, setActiveEventKey] = React.useState(eventOptions[0].key);
  const eventDatasets = datasets.filter((item) => item.eventKey === activeEventKey);
  const [activeKey, setActiveKey] = React.useState(eventDatasets[0]?.key ?? datasets[0].key);
  const active = datasets.find((item) => item.key === activeKey && item.eventKey === activeEventKey) ?? eventDatasets[0] ?? datasets[0];

  const handleEventChange = (eventKey: string) => {
    const next = datasets.find((item) => item.eventKey === eventKey);
    setActiveEventKey(eventKey);
    if (next) {
      setActiveKey(next.key);
    }
  };

  return (
    <div className="min-h-full bg-[#f4f6f9] px-4 py-5 text-slate-900 lg:px-6 lg:py-6">
      <div className="mx-auto max-w-[1480px] space-y-5">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Supply Network</div>
            <h1 className="mt-1 text-2xl font-semibold text-slate-950">供应网络</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              按事件、商品、公司或原材料切换，查看对应的上下游关系、运输路线和客户影响解释。
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50">
              <Search className="h-4 w-4" />
              搜索节点
            </button>
            <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50">
              <Filter className="h-4 w-4" />
              筛选关系
            </button>
          </div>
        </header>

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold text-slate-950">外部风险事件</div>
              <div className="mt-1 text-xs text-slate-500">先选择事件，再查看事件内关联对象</div>
            </div>
            <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">{active.mode}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {eventOptions.map((event) => (
              <button
                key={event.key}
                type="button"
                onClick={() => handleEventChange(event.key)}
                className={cn(
                  'rounded-lg border px-3 py-2 text-left text-xs font-semibold transition',
                  activeEventKey === event.key
                    ? 'border-blue-300 bg-blue-50 text-blue-700 shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-white',
                )}
              >
                <div>{event.title}</div>
                <div className="mt-0.5 font-normal text-slate-500">{event.note}</div>
              </button>
            ))}
          </div>
          <div className="mt-4 border-t border-slate-100 pt-4">
            <div className="mb-2 text-xs font-semibold text-slate-500">事件内对象</div>
            <div className="flex flex-wrap gap-2">
              {eventDatasets.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveKey(item.key)}
                  className={cn(
                    'rounded-lg border px-3 py-2 text-xs font-semibold transition',
                    active.key === item.key
                      ? 'border-amber-300 bg-amber-50 text-amber-700 shadow-sm'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50',
                  )}
                >
                  <span className="mr-2 text-slate-400">{item.mode}</span>
                  {item.title}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {active.focus.map((item) => (
            <div key={item.label} className={cn('rounded-xl border bg-gradient-to-br p-4 shadow-sm', item.tone)}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-slate-950">{item.label}</div>
                  <div className="mt-2 text-3xl font-semibold">{item.value}</div>
                  <div className="mt-1 text-xs text-slate-500">{item.note}</div>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/80 shadow-sm">
                  <item.icon className="h-5 w-5" />
                </div>
              </div>
            </div>
          ))}
        </section>

        <section className="grid grid-cols-1 gap-5 xl:grid-cols-[1fr_420px]">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm xl:order-1">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div>
                <div className="text-base font-semibold text-slate-950">上下游分层图谱 · {active.title}</div>
                <div className="mt-1 text-xs text-slate-500">{active.subtitle}</div>
              </div>
              <Network className="h-5 w-5 text-slate-400" />
            </div>

            <div className="relative h-[560px] bg-gradient-to-br from-slate-50 via-white to-blue-50">
              {networkLayers.map((layer) => (
                <div key={layer.label}>
                  <div
                    className={cn('absolute top-3 bottom-3 rounded-2xl border bg-gradient-to-b', layer.surface)}
                    style={{ left: `${layer.left}%`, width: `${layer.width}%` }}
                  />
                  <div
                    className="absolute top-0 h-full -translate-x-1/2 border-l border-dashed border-slate-300/70 px-2"
                    style={{ left: `${layer.x}%` }}
                  >
                    <div className="mt-4 min-w-[112px] rounded-lg border border-slate-200 bg-white/90 px-3 py-2 text-center shadow-sm backdrop-blur">
                      <div className="text-xs font-semibold text-slate-950">{layer.label}</div>
                      <div className="mt-0.5 text-[10px] text-slate-500">{layer.note}</div>
                    </div>
                  </div>
                </div>
              ))}

              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <marker id="arrowWatch" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                    <path d="M0,0 L6,3 L0,6 Z" fill="#f59e0b" />
                  </marker>
                  <marker id="arrowNormal" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                    <path d="M0,0 L6,3 L0,6 Z" fill="#10b981" />
                  </marker>
                  <marker id="arrowCore" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                    <path d="M0,0 L6,3 L0,6 Z" fill="#3b82f6" />
                  </marker>
                </defs>
                <path d="M18 28 C30 30, 40 38, 50 44" stroke="#f59e0b" strokeWidth="0.75" fill="none" strokeDasharray="2 2" markerEnd="url(#arrowWatch)" />
                <path d="M18 68 C30 64, 40 54, 50 44" stroke="#10b981" strokeWidth="0.75" fill="none" markerEnd="url(#arrowNormal)" />
                <path d="M50 44 C61 38, 72 36, 82 36" stroke="#f59e0b" strokeWidth="0.75" fill="none" markerEnd="url(#arrowWatch)" />
                <path d="M50 72 C62 72, 72 70, 82 68" stroke="#10b981" strokeWidth="0.7" fill="none" markerEnd="url(#arrowNormal)" />
                <path d="M50 44 C53 53, 53 62, 50 72" stroke="#3b82f6" strokeWidth="0.55" fill="none" markerEnd="url(#arrowCore)" />
              </svg>

              {active.nodes.map((node) => {
                const Icon = node.icon;
                return (
                  <div
                    key={node.id}
                    className={cn('absolute z-10 w-[170px] -translate-x-1/2 -translate-y-1/2 rounded-xl border p-3 shadow-sm', toneMap[node.level])}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  >
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/75">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[10px] font-semibold text-slate-500">{node.layer}</div>
                        <div className="truncate text-sm font-semibold text-slate-950">{node.name}</div>
                      </div>
                    </div>
                    <div className="mt-2 text-xs leading-5 text-slate-600">{node.meta}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <RouteLedger routes={active.routes} />
          <RelationPanel relations={active.relations} />
        </section>
      </div>
    </div>
  );
};

function RouteLedger({ routes }: { routes: RouteRow[] }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:order-3 xl:col-span-2">
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="text-base font-semibold text-slate-950">运输路线</div>
          <div className="mt-1 text-xs text-slate-500">随当前对象切换，单独看路线、方式、路径和状态</div>
        </div>
        <Ship className="h-5 w-5 text-slate-400" />
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3">
        {routes.map((routeItem) => (
          <div key={routeItem.name} className={cn('rounded-xl border bg-white p-4 shadow-sm', routeItem.level === 'watch' ? 'border-amber-200' : 'border-emerald-200')}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-slate-950">{routeItem.name}</div>
                <div className="mt-1 text-xs text-slate-500">{routeItem.mode}</div>
              </div>
              <span className={cn('rounded-full px-2 py-1 text-[10px] font-semibold', routeItem.level === 'watch' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800')}>{routeItem.status}</span>
            </div>

            <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3">
              <RoutePoint icon={Route} text={routeItem.from} />
              <div className="ml-2.5 h-5 border-l border-dashed border-slate-300" />
              <RoutePoint icon={MapPinned} text={routeItem.via} />
              <div className="ml-2.5 h-5 border-l border-dashed border-slate-300" />
              <RoutePoint icon={PackageCheck} text={routeItem.to} />
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <MiniMetric label="ETA" value={routeItem.eta} />
              <MiniMetric label="频次" value={routeItem.frequency} />
            </div>

            <div className="mt-3 rounded-lg bg-blue-50 px-3 py-2">
              <div className="text-[10px] font-semibold text-blue-500">承运 / 口岸</div>
              <div className="mt-1 text-xs leading-5 text-blue-900">{routeItem.carrier}</div>
            </div>

            <div className={cn('mt-3 rounded-lg px-3 py-2 text-xs leading-5', routeItem.level === 'watch' ? 'bg-amber-50 text-amber-800' : 'bg-emerald-50 text-emerald-800')}>
              {routeItem.impact}
            </div>

            <div className="mt-3 rounded-lg bg-white px-3 py-2 text-xs leading-5 text-slate-600 ring-1 ring-slate-200">
              {routeItem.action}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RoutePoint({ icon: Icon, text }: { icon: React.ComponentType<{ className?: string }>; text: string }) {
  return (
    <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
      <Icon className="h-4 w-4 text-slate-400" />
      {text}
    </div>
  );
}

function MiniMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-slate-50 px-3 py-2">
      <div className="text-[10px] font-semibold text-slate-400">{label}</div>
      <div className="mt-0.5 text-sm font-semibold text-slate-900">{value}</div>
    </div>
  );
}

function RelationPanel({ relations }: { relations: RelationRow[] }) {
  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:order-2">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-base font-semibold text-slate-950">客户影响解释</div>
          <div className="mt-1 text-xs text-slate-500">把网络关系翻译成客户影响原因</div>
        </div>
        <MapPinned className="h-5 w-5 text-slate-400" />
      </div>

      <div className="mt-5 space-y-3">
        {relations.map((row) => (
          <div key={`${row.from}-${row.to}`} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-md bg-white px-2 py-1 font-semibold text-slate-700 shadow-sm">{row.from}</span>
              <span className="text-slate-400">{row.relation}</span>
              <span className="rounded-md bg-white px-2 py-1 font-semibold text-slate-700 shadow-sm">{row.to}</span>
            </div>
            <div className={cn('mt-3 rounded-lg px-3 py-2 text-xs leading-5', row.level === 'watch' ? 'bg-amber-50 text-amber-800' : 'bg-emerald-50 text-emerald-800')}>
              {row.effect}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-xl border border-blue-200 bg-blue-50 p-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-blue-800">
          <Route className="h-4 w-4" />
          解释重点
        </div>
        <p className="mt-2 text-xs leading-6 text-blue-900/75">
          主图只展示上下游网络。客户订单、订单金额、承诺交期等信息进入节点详情或右侧解释，用来说明某个上游、商品、公司或原材料为什么会影响客户。
        </p>
      </div>
    </aside>
  );
}
