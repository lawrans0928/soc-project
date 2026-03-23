import React from "react";
import { Globe, TrendingUp } from "lucide-react";

interface IPThreat {
  ip: string;
  attacks: number;
  threat_level: string;
  country: string;
  lastSeen: string;
}

interface IPTableProps {
  threats: IPThreat[];
  targetIP: string;
}

export function IPTable({ threats, targetIP }: IPTableProps) {
  const getThreatColor = (level: string) => {
    switch (level) {
      case "critical":
        return "#FF3B3B";
      case "high":
        return "#FFC857";
      default:
        return "#00F5D4";
    }
  };

  const getCountryFlag = (countryCode: string) => {
    const flags: { [key: string]: string } = {
      CN: "🇨🇳",
      RU: "🇷🇺",
      IR: "🇮🇷",
      KP: "🇰🇵",
      UA: "🇺🇦",
      VN: "🇻🇳",
    };
    return flags[countryCode] || "🌍";
  };

  return (
    <div
      className="p-6 rounded-2xl backdrop-blur-sm border h-full"
      style={{
        background:
          "linear-gradient(135deg, rgba(18, 26, 43, 0.6), rgba(18, 26, 43, 0.4))",
        borderColor: "rgba(0, 245, 212, 0.15)",
        boxShadow: "0 8px 32px rgba(0, 245, 212, 0.1)",
      }}
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Globe className="w-5 h-5" style={{ color: "#00F5D4" }} />
          <h2 className="text-xl font-semibold" style={{ color: "#E6EDF3" }}>
            Top Attack Sources
          </h2>
        </div>
        <TrendingUp className="w-5 h-5" style={{ color: "#FF3B3B" }} />
      </div>

      <div
        className="overflow-hidden rounded-lg border"
        style={{ borderColor: "rgba(0, 245, 212, 0.1)" }}
      >
        <table className="w-full">
          <thead>
            <tr style={{ backgroundColor: "rgba(18, 26, 43, 0.8)" }}>
              <th
                className="text-left p-3 text-xs font-semibold"
                style={{ color: "#8B92A8" }}
              >
                IP ADDRESS
              </th>
              <th
                className="text-center p-3 text-xs font-semibold"
                style={{ color: "#8B92A8" }}
              >
                ORIGIN
              </th>
              <th
                className="text-right p-3 text-xs font-semibold"
                style={{ color: "#8B92A8" }}
              >
                ATTACKS
              </th>
              <th
                className="text-center p-3 text-xs font-semibold"
                style={{ color: "#8B92A8" }}
              >
                THREAT
              </th>
              <th
                className="text-right p-3 text-xs font-semibold"
                style={{ color: "#8B92A8" }}
              >
                LAST SEEN
              </th>
            </tr>
          </thead>
          <tbody>
            {threats.map((threat, index) => (
              <tr
                key={threat.ip}
                style={{
                  backgroundColor:
                    threat.ip === targetIP ? "#3b0000" : "transparent",
                  color: threat.ip === targetIP ? "#ff4d4d" : "inherit",
                }}
              >
                <td className="p-3">
                  <span
                    className="font-mono text-sm font-semibold"
                    style={{ color: "#00F5D4" }}
                  >
                    {threat.ip}
                  </span>
                </td>
                <td className="p-3 text-center text-2xl">
                  {getCountryFlag(threat.country)}
                </td>
                <td className="p-3 text-right">
                  <span className="font-semibold" style={{ color: "#E6EDF3" }}>
                    {threat.attacks.toLocaleString()}
                  </span>
                </td>
                <td className="p-3 text-center">
                  <span
                    className="px-2 py-1 rounded text-xs font-semibold uppercase"
                    style={{
                      backgroundColor: `${getThreatColor(threat.threat_level)}20`,
                      color: getThreatColor(threat.threat_level),
                    }}
                  >
                    {threat.threat_level}
                  </span>
                </td>
                <td
                  className="p-3 text-right text-sm"
                  style={{ color: "#8B92A8" }}
                >
                  {threat.lastSeen}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div
        className="mt-4 p-3 rounded-lg flex items-center justify-between"
        style={{ backgroundColor: "rgba(255, 59, 59, 0.1)" }}
      >
        <span className="text-sm" style={{ color: "#8B92A8" }}>
          Total Malicious IPs Blocked:
        </span>
        <span className="text-xl font-semibold" style={{ color: "#FF3B3B" }}>
          {threats.reduce((sum, t) => sum + t.attacks, 0).toLocaleString()}
        </span>
      </div>
    </div>
  );
}
