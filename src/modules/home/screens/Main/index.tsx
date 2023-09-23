import { formatToDate } from "brazilian-values";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import formatNumber from "@global-utils/formatNumber";
import { useCurrentUser } from "@services/auth";

export default function Home() {
  useCurrentUser();

  return (
    <div className="container mx-auto mt-10">
      <h2 className="text-3xl text-white">Dashboard</h2>
      <div className="w-auto px-4 mt-4 rounded-lg bg-card">
        <div className="flex">
          <div className="flex flex-col flex-grow py-8">
            <div className="flex items-center pb-10">
              <div className="flex px-6">
                <div className="flex flex-col">
                  <span className="text-lg text-white">Total D+0</span>
                  <span className="text-2xl text-white">
                    {formatNumber(10, true)}
                  </span>
                </div>
              </div>
              <div className="flex px-6">
                <div className="flex flex-col">
                  <span className="text-lg text-white">Total D-1</span>
                  <span className="text-2xl text-white opacity-80">
                    {formatNumber(10, true)}
                  </span>
                </div>
              </div>
              <div className="flex px-6">
                <div className="flex flex-col">
                  <span className="text-lg text-white">Total D-7</span>
                  <span className="text-2xl text-white opacity-80">
                    {formatNumber(10, true)}
                  </span>
                </div>
              </div>
              <div className="flex px-6">
                <div className="flex flex-col">
                  <span className="text-lg text-white">Total D-15</span>
                  <span className="text-2xl text-white opacity-80">
                    {formatNumber(10, true)}
                  </span>
                </div>
              </div>
              <div className="flex px-6">
                <div className="flex flex-col">
                  <span className="text-lg text-white">Total D-30</span>
                  <span className="text-2xl text-white opacity-80">
                    {formatNumber(10, true)}
                  </span>
                </div>
              </div>
            </div>
            <ResponsiveContainer height="100%" width="90%" aspect={4.3}>
              <LineChart
                data={[]}
                margin={{
                  top: 5,
                  right: 50,
                  left: 50,
                  bottom: 5,
                }}
              >
                <XAxis
                  stroke="#adbac7"
                  dataKey="created_at"
                  tickFormatter={(value) =>
                    formatToDate(new Date(value)).substring(0, 5)
                  }
                />
                <YAxis
                  type="number"
                  domain={[`dataMin`, `dataMax`]}
                  stroke="#adbac7"
                  tickFormatter={(value) =>
                    formatNumber(value, true).toString()
                  }
                />
                <Tooltip formatter={(value) => formatNumber(value, true)} />
                <Line
                  name="Total"
                  type="monotone"
                  dataKey="total"
                  stroke="#8884d8"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-col flex-none border-l-2 w-80 border-primary">
            <div className="flex flex-col px-6 border-b-2 border-primary py-7">
              <span className="text-xl text-white">ARR</span>
              <span className="mt-2 text-4xl text-white">
                {formatNumber(0, true)}
              </span>
            </div>
            <div className="flex flex-col px-6 border-b-2 border-primary py-7">
              <span className="text-xl text-white">MRA</span>
              <span className="mt-2 text-4xl text-white">{0}%</span>
            </div>
            <div className="flex flex-col px-6 pt-8">
              <span className="text-xl text-white">MRR</span>
              <span className="mt-2 text-4xl text-white">
                {formatNumber(0, true)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
