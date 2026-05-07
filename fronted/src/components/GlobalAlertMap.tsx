import React, { useEffect, useMemo, useState } from 'react';
import { CircleMarker, MapContainer, Pane, Polygon, Polyline, Popup, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

type Incident = {
  id: number;
  name: string;
  region: string;
  lat: number;
  lng: number;
  severity: '高危' | '中度' | '普通';
  facilityType: '港口' | '制造' | '仓储' | '航道';
  transportMode: '海运' | '铁路' | '公路' | '空运';
  note: string;
};

const incidents: Incident[] = [
  { id: 1, name: '宁波港', region: '东亚', lat: 29.8683, lng: 121.5439, severity: '高危', facilityType: '港口', transportMode: '海运', note: '台风影响，港口临时封闭。' },
  { id: 2, name: '苏伊士运河', region: '中东', lat: 30.5852, lng: 32.2654, severity: '中度', facilityType: '航道', transportMode: '海运', note: '船舶排队长度增长，通行受限。' },
  { id: 3, name: '鹿特丹港', region: '欧洲', lat: 51.885, lng: 4.2867, severity: '普通', facilityType: '港口', transportMode: '海运', note: '外部工会通知，存在短时扰动。' },
  { id: 4, name: '洛杉矶港', region: '北美', lat: 33.7383, lng: -118.2711, severity: '高危', facilityType: '港口', transportMode: '海运', note: '码头拥堵，出货周期延长。' },
  { id: 5, name: '新加坡港', region: '东南亚', lat: 1.2644, lng: 103.82, severity: '中度', facilityType: '港口', transportMode: '海运', note: '航线调整，等待重新分配舱位。' },
  { id: 6, name: '深圳制造集群', region: '东亚', lat: 22.5431, lng: 114.0579, severity: '普通', facilityType: '制造', transportMode: '公路', note: '关键工厂集群与零部件转运中心。' },
  { id: 7, name: '孟买工业带', region: '南亚', lat: 19.076, lng: 72.8777, severity: '中度', facilityType: '制造', transportMode: '铁路', note: '原材料短缺导致排产波动。' },
  { id: 8, name: '芝加哥中转仓', region: '北美', lat: 41.8781, lng: -87.6298, severity: '普通', facilityType: '仓储', transportMode: '铁路', note: '北美中转仓与铁路换装节点。' },
];

const riskPoints = incidents.map((item) => ({
  ...item,
  radius: item.severity === '高危' ? 10 : item.severity === '中度' ? 8 : 6,
  fillOpacity: item.severity === '高危' ? 0.9 : item.severity === '中度' ? 0.86 : 0.82,
}));

const worldBounds: [[number, number], [number, number]] = [[-84, -180], [84, 180]];
const regionOptions = ['全部区域', ...Array.from(new Set(incidents.map((item) => item.region)))];
const facilityOptions = ['全部设施', '港口', '制造', '仓储', '航道'];
const transportOptions = ['全部方式', '海运', '铁路', '公路', '空运'];
const riskZones: Array<{ name: string; level: string; points: [number, number][] }> = [
  { name: '西太平洋台风影响区', level: '高危', points: [[8, 108], [30, 110], [35, 134], [10, 138]] },
  { name: '红海-苏伊士通行压力区', level: '中度', points: [[13, 30], [32, 30], [34, 44], [15, 45]] },
];
const routeLines: Array<{ name: string; mode: Incident['transportMode']; points: [number, number][] }> = [
  { name: '东亚-欧洲海运主线', mode: '海运', points: [[29.8683, 121.5439], [1.2644, 103.82], [30.5852, 32.2654], [51.885, 4.2867]] },
  { name: '亚太-北美跨太平洋航线', mode: '海运', points: [[29.8683, 121.5439], [33.7383, -118.2711]] },
  { name: '南亚-中欧陆运联络', mode: '铁路', points: [[19.076, 72.8777], [41.8781, -87.6298]] },
];

function MapBoundsSync() {
  const map = useMap();

  useEffect(() => {
    const sync = () => {
      map.invalidateSize();
      const { x } = map.getSize();
      const singleWorldMinZoom = Math.max(2, Math.ceil(Math.log2(Math.max(x, 512) / 256)));

      map.setMinZoom(singleWorldMinZoom);
      map.setMaxZoom(7);
      if (map.getZoom() < singleWorldMinZoom) {
        map.setZoom(singleWorldMinZoom, { animate: false });
      }
      map.setMaxBounds(worldBounds);
      map.panInsideBounds(worldBounds, { animate: false });
    };

    sync();
    const timer = window.setTimeout(sync, 120);
    window.addEventListener('resize', sync);
    map.on('resize', sync);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', sync);
      map.off('resize', sync);
    };
  }, [map]);

  return null;
}

function RiskLayer({ selected, points, transportMode, onSelect }: { selected: Incident | null; points: Incident[]; transportMode: string; onSelect: (item: Incident) => void }) {
  const map = useMap();

  useEffect(() => {
    if (!selected) return;
    map.flyTo([selected.lat, selected.lng], selected.severity === '高危' ? 5 : 5.5, { duration: 0.75, easeLinearity: 0.25 });
  }, [map, selected]);

  return (
    <Pane name="risk-network" style={{ zIndex: 320 }}>
      {riskZones.map((zone) => (
        <Polygon
          key={zone.name}
          positions={zone.points}
          pathOptions={{
            color: zone.level === '高危' ? '#ef4444' : '#f59e0b',
            fillColor: zone.level === '高危' ? '#ef4444' : '#f59e0b',
            fillOpacity: 0.12,
            opacity: 0.45,
            weight: 1,
          }}
        >
          <Popup>
            <div className="space-y-1">
              <div className="font-semibold">{zone.name}</div>
              <div className="text-xs text-slate-600">风险区域 · {zone.level}</div>
            </div>
          </Popup>
        </Polygon>
      ))}

      {routeLines
        .filter((route) => transportMode === '全部方式' || route.mode === transportMode)
        .map((route) => (
          <Polyline
            key={route.name}
            positions={route.points}
            pathOptions={{ color: route.mode === '海运' ? '#38bdf8' : '#a78bfa', opacity: 0.6, weight: 2, dashArray: '6 8' }}
          >
            <Popup>
              <div className="space-y-1">
                <div className="font-semibold">{route.name}</div>
                <div className="text-xs text-slate-600">运输方式 · {route.mode}</div>
              </div>
            </Popup>
          </Polyline>
        ))}

      {points.map((item) => {
        const isSelected = selected?.id === item.id;
        const strokeColor = item.severity === '高危' ? '#fb7185' : item.severity === '中度' ? '#fbbf24' : '#60a5fa';
        const fillColor = item.severity === '高危' ? '#ef4444' : item.severity === '中度' ? '#f59e0b' : '#3b82f6';
        const radius = item.severity === '高危' ? 10 : item.severity === '中度' ? 8 : 6;
        const fillOpacity = item.severity === '高危' ? 0.9 : item.severity === '中度' ? 0.86 : 0.82;

        return (
          <CircleMarker
            key={item.id}
            center={[item.lat, item.lng]}
            radius={isSelected ? radius + 6 : radius}
            pathOptions={{
              color: strokeColor,
              fillColor,
              fillOpacity: isSelected ? 0.95 : fillOpacity,
              opacity: 0.95,
              weight: isSelected ? 1.5 : 0.8,
            }}
            eventHandlers={{ click: () => onSelect(item) }}
          >
            <Popup>
              <div className="space-y-1">
                <div className="font-semibold">{item.name}</div>
                <div className="text-xs text-slate-600">{item.region} · {item.facilityType} · {item.transportMode}</div>
                <div className="text-sm">{item.note}</div>
              </div>
            </Popup>
          </CircleMarker>
        );
      })}
    </Pane>
  );
}

export default function GlobalAlertMap({ compact = false }: { compact?: boolean }) {
  const [selected, setSelected] = useState<Incident | null>(incidents[0]);
  const [region, setRegion] = useState('全部区域');
  const [facilityType, setFacilityType] = useState('全部设施');
  const [transportMode, setTransportMode] = useState('全部方式');

  const visiblePoints = useMemo(
    () =>
      riskPoints.filter((item) => (
        (region === '全部区域' || item.region === region) &&
        (facilityType === '全部设施' || item.facilityType === facilityType) &&
        (transportMode === '全部方式' || item.transportMode === transportMode)
      )),
    [facilityType, region, transportMode]
  );

  useEffect(() => {
    if (!visiblePoints.length) {
      setSelected(null);
      return;
    }
    if (!selected || !visiblePoints.some((item) => item.id === selected.id)) {
      setSelected(visiblePoints[0]);
    }
  }, [selected, visiblePoints]);

  const selectedLabel = useMemo(() => {
    if (!selected) return '全球设施点位';
    return `${selected.name} · ${selected.region} · ${selected.severity}`;
  }, [selected]);

  return (
    <div className={`relative overflow-hidden rounded-[24px] border border-[#26374f]/55 bg-[#06101f] ${compact ? 'h-full min-h-[420px]' : 'min-h-[640px]'}`}>
      <div className="absolute left-3 top-3 z-[500] rounded-full border border-[#2a4d77]/20 bg-[#08192d]/80 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-slate-300 backdrop-blur-xl">
        全球地图
      </div>

      <div className="absolute right-3 top-3 z-[500] flex flex-wrap justify-end gap-2 text-[10px] text-slate-300">
        {[regionOptions, facilityOptions, transportOptions].map((options, index) => (
          <select
            key={options[0]}
            value={index === 0 ? region : index === 1 ? facilityType : transportMode}
            onChange={(event) => {
              if (index === 0) setRegion(event.target.value);
              if (index === 1) setFacilityType(event.target.value);
              if (index === 2) setTransportMode(event.target.value);
            }}
            className="rounded-full border border-[#2a4d77]/20 bg-[#08192d]/90 px-2.5 py-1.5 text-slate-200 outline-none backdrop-blur-xl"
          >
            {options.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        ))}
        <button className="rounded-full border border-[#2a4d77]/20 bg-[#08192d]/90 px-2.5 py-1.5 text-sky-200 backdrop-blur-xl">
          导出地图
        </button>
      </div>

      <MapContainer
        center={[22, 18]}
        zoom={3}
        minZoom={3}
        maxZoom={7}
        zoomSnap={0.5}
        zoomDelta={0.5}
        scrollWheelZoom
        maxBounds={worldBounds}
        maxBoundsViscosity={1}
        worldCopyJump={false}
        zoomControl
        className="h-full w-full"
        style={{ background: '#06101f' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://carto.com/attributions">CARTO</a>'
          bounds={worldBounds}
          noWrap
          subdomains={['a', 'b', 'c', 'd']}
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        <MapBoundsSync />
        <RiskLayer selected={selected} points={visiblePoints} transportMode={transportMode} onSelect={setSelected} />
      </MapContainer>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[500] flex items-end justify-between gap-3 p-3">
        <div className="pointer-events-auto flex max-w-[68%] flex-wrap gap-1.5 rounded-xl border border-[#2a4d77]/20 bg-[#08192d]/82 p-2 text-[10px] text-slate-300 backdrop-blur-xl">
          {visiblePoints.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className={`rounded-full border px-2 py-1 transition-colors ${selected?.id === item.id ? 'border-sky-300/60 bg-sky-400/15 text-sky-100' : 'border-[#2a4d77]/30 bg-[#06101f]/60 text-slate-300 hover:border-sky-400/45'}`}
            >
              {item.name}
            </button>
          ))}
        </div>

        <div className="max-w-[32%] rounded-xl border border-[#2a4d77]/20 bg-[#08192d]/82 px-3 py-2 text-[10px] text-slate-300 backdrop-blur-xl">
          {visiblePoints.length ? selectedLabel : '当前筛选无匹配设施'}
        </div>
      </div>
    </div>
  );
}
