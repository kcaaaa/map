Vue.use(ELEMENT);

const { Message } = ELEMENT;

new Vue({
  el: "#app",
  data() {
    return {
      showLogin: true,
      loginForm: {
        account: "admin",
        password: "123456",
      },
      loginLoading: false,
      activeModule: "采集点监控",
      profile: {
        nickname: "空间管控",
        phone: "021-88888888",
        password: "123456",
      },
      personalDrawer: false,
      metrics: [
        { label: "设备总数", value: "152", suffix: "台", description: "全部采集点设备" },
        { label: "在线率", value: "98%", suffix: "", description: "仪表盘模拟波动" },
        { label: "数据速率", value: "6.8", suffix: "MB/s", description: "实时接收" },
        { label: "故障设备", value: "2", suffix: "台", description: "自动监测" },
      ],
      tableData: [
        { id: "E-1001", name: "站厅温湿度", type: "环境", status: "在线", statusText: "运行", rate: "8.2 MB/s", cpu: "12% / 33%" },
        { id: "E-1021", name: "轨道振动", type: "结构", status: "在线", statusText: "运行", rate: "5.4 MB/s", cpu: "20% / 45%" },
        { id: "E-1132", name: "闸机功率", type: "电力", status: "离线", statusText: "断线", rate: "0 MB/s", cpu: "0 / 0" },
        { id: "E-1183", name: "列车定位", type: "车辆", status: "在线", statusText: "运行", rate: "10.1 MB/s", cpu: "28% / 50%" },
      ],
      realtimeRows: [
        { id: 1, time: "12:36:02", device: "E-1001", info: "速率 8.2MB/s" },
        { id: 2, time: "12:35:58", device: "E-1183", info: "速率 10.1MB/s" },
        { id: 3, time: "12:35:46", device: "E-1132", info: "状态 离线" },
      ],
      mapMode: "2D",
      mapFading: false,
      mapLayers: [
        { name: "设备图层", visible: true },
        { name: "围栏区域", visible: true },
        { name: "轨迹热力", visible: false },
      ],
      activeLayers: ["设备图层", "围栏区域"],
      layerDrawer: false,
      assets: [
        { id: 901, name: "车站照明地图", station: "虹桥站", version: "v3.2", state: "已发布" },
        { id: 902, name: "区段监控地图", station: "静安站", version: "v2.1", state: "草稿" },
        { id: 903, name: "线路巡检地图", station: "徐汇站", version: "v1.8", state: "草稿" },
      ],
      assetDialog: {
        visible: false,
        form: { id: null, name: "", station: "", version: "", state: "草稿" },
        isEdit: false,
      },
      deleteDialog: {
        visible: false,
        target: null,
      },
      publishDialog: {
        visible: false,
        target: null,
        progress: 0,
        timer: null,
      },
      analysisForm: {
        type: "拥堵趋势",
        range: [5, 21],
        area: ["南区", "北区"],
      },
      analysisAreas: ["南区", "北区", "东区", "西区", "枢纽区"],
      analysisBusy: false,
      analysisHighlights: [
        { label: "拥堵等级", value: "良好", change: "-4% 较昨日", type: "success" },
        { label: "疏散效率", value: "92%", change: "+8% 系统提效", type: "success" },
        { label: "关联列车", value: "6", change: "已完成调度", type: "info" },
      ],
      barChart: null,
      lineChart: null,
      coordinates: [
        { axis: "X", value: "1243.9", suffix: "米" },
        { axis: "Y", value: "688.3", suffix: "米" },
        { axis: "Z", value: "38.7", suffix: "米" },
      ],
      accuracy: 83,
      events: [
        { id: 1, time: "12:35:08", device: "E-1001", type: "进入区域" },
        { id: 2, time: "12:34:28", device: "E-1183", type: "脱离围栏" },
      ],
      flashingEventId: null,
      historyChart: null,
      mapStats: [
        { label: "可视图层", value: "5", detail: "涵盖 3D/2D 切换", accent: "#409eff" },
        { label: "围栏区域", value: "12", detail: "实时监控范围", accent: "#67c23a" },
        { label: "采集点", value: "42", detail: "分布全网", accent: "#f56c6c" },
      ],
      mapAssetList: [
        { name: "主线运行地图", status: "已发布", version: "v2.4", station: "虹桥枢纽" },
        { name: "检修巡检地图", status: "草稿", version: "v1.7", station: "徐汇园区" },
      ],
      mapLayerTimeline: [
        { time: "12:45", action: "打开轨迹热力图", detail: "3 秒渐显", status: "成功" },
        { time: "12:47", action: "关闭围栏区域", detail: "300ms 过渡", status: "完成" },
      ],
      analysisMetrics: [
        { label: "拥堵占比", value: "12%", desc: "低风险区域", status: "success" },
        { label: "疏散响应", value: "8.6 分钟", desc: "平均响应时长", status: "warning" },
        { label: "关联节点", value: "34", desc: "已计算关系链", status: "info" },
      ],
      regionSummary: [
        { name: "南区地铁枢纽", congestion: "12%", status: "低风险", detail: "较昨日 -3%" },
        { name: "北区线网", congestion: "18%", status: "警戒", detail: "趋势 +1.2%" },
        { name: "东区维度", congestion: "9%", status: "稳定", detail: "疏散响应 7.8 分钟" },
        { name: "西区通道", congestion: "22%", status: "缓解中", detail: "已发起调度" },
      ],
      movementLog: [
        { time: "15:14:32", device: "E-1007", status: "速率波动" },
        { time: "15:14:12", device: "E-1034", status: "状态稳定" },
        { time: "15:13:58", device: "E-1177", status: "故障恢复" },
      ],
      systemStats: [
        { label: "活跃用户", value: "128", extra: "本周实时登录" },
        { label: "角色模板", value: "6", extra: "含调度/运维/审计" },
        { label: "菜单项", value: "24", extra: "按层级分组" },
        { label: "日志总量", value: "8.4 万", extra: "近 30 天" },
      ],
      locationHistory: [
        { time: "15:10", x: 1243, y: 688, z: 39 },
        { time: "15:05", x: 1240, y: 695, z: 37 },
        { time: "15:00", x: 1238, y: 690, z: 36 },
      ],
      systemView: "用户管理",
      systemData: {
        users: [
          { id: "U100", name: "陈工", role: "管理员", phone: "13800000001", enabled: true },
          { id: "U101", name: "李工", role: "维护员", phone: "13800000002", enabled: true },
        ],
        roles: [
          { id: "R10", name: "调度管理员", desc: "全部权限", users: 12 },
          { id: "R11", name: "运维人员", desc: "数据权限", users: 54 },
        ],
        menus: [
          {
            id: 1,
            label: "采集可视化",
            children: [
              { id: 11, label: "采集点监控" },
              { id: 12, label: "地图构建" },
            ],
          },
          {
            id: 2,
            label: "管理平台",
            children: [
              { id: 21, label: "地图资产" },
              { id: 22, label: "空间分析" },
            ],
          },
        ],
        logs: [
          { id: "L-134", level: "INFO", operator: "系统", content: "模拟服务启动" },
          { id: "L-137", level: "WARN", operator: "陈工", content: "地图发布延迟" },
        ],
      },
      treeProps: {
        label: "label",
        children: "children",
      },
      systemDrawer: {
        visible: false,
        type: "",
        form: {},
      },
      metricTimer: null,
      flowTimer: null,
      coordinateTimer: null,
      eventTimer: null,
      lastRowId: 3,
      logSkeleton: false,
    };
  },
  computed: {
    systemTabs() {
      return ["用户管理", "角色管理", "菜单管理", "日志管理"];
    },
  },
  watch: {
    activeModule(val) {
      if (this.systemTabs.includes(val)) {
        this.systemView = val;
      }
      if (val === "空间分析") {
        this.$nextTick(() => {
          this.renderAnalysisCharts();
        });
      }
      if (val === "定位服务") {
        this.$nextTick(() => {
          this.renderHistoryChart();
        });
      }
    },
    activeLayers(val) {
      this.mapLayers = this.mapLayers.map((layer) => ({
        ...layer,
        visible: val.includes(layer.name),
      }));
    },
  },
  methods: {
    handleMenuSelect(index) {
      this.activeModule = index;
      if (this.systemTabs.includes(index)) {
        this.systemView = index;
      }
    },
    handleLogin() {
      this.loginLoading = true;
      return new Promise((resolve) => {
        setTimeout(() => {
          this.loginLoading = false;
          if (this.loginForm.account === "admin" && this.loginForm.password === "123456") {
            this.showLogin = false;
            Message.success({ message: "登录成功", duration: 3000 });
            resolve();
          } else {
            Message.error({ message: "账号或密码错误", duration: 3000 });
            resolve();
          }
        }, 900);
      });
    },
    togglePersonal(command) {
      if (command === "profile") {
        this.personalDrawer = true;
      }
      if (command === "logout") {
        this.showLogin = true;
        Message.info({ message: "已退出登录", duration: 2000 });
      }
    },
    saveProfile() {
      this.personalDrawer = false;
      Message.success({ message: "个人信息已保存", duration: 3000 });
    },
    updateMetrics() {
      this.metrics[0].value = `${152 + Math.floor(Math.random() * 8)}`;
      this.metrics[1].value = `${(97 + Math.random()).toFixed(2)}%`;
      this.metrics[2].value = `${(6 + Math.random() * 1.5).toFixed(1)}`;
      this.metrics[3].value = `${1 + Math.floor(Math.random() * 4)}`;
    },
    updateFlow() {
      this.lastRowId += 1;
      const statuses = ["状态稳定", "速率波动", "故障恢复中"];
      const info = statuses[Math.floor(Math.random() * statuses.length)];
      const row = {
        id: this.lastRowId,
        time: new Date().toLocaleTimeString(),
        device: `E-${1000 + Math.floor(Math.random() * 200)}`,
        info,
      };
      this.realtimeRows.unshift(row);
      if (this.realtimeRows.length > 6) {
        this.realtimeRows.pop();
      }
    },
    changeMapMode(mode) {
      if (this.mapMode === mode) return;
      this.mapFading = true;
      setTimeout(() => {
        this.mapMode = mode;
        this.mapFading = false;
      }, 500);
    },
    toggleLayerDrawer() {
      this.layerDrawer = !this.layerDrawer;
    },
    toggleLayer(layer) {
      layer.visible = !layer.visible;
      if (layer.visible && !this.activeLayers.includes(layer.name)) {
        this.activeLayers.push(layer.name);
      } else if (!layer.visible) {
        this.activeLayers = this.activeLayers.filter((name) => name !== layer.name);
      }
    },
    toggleFilter() {
      Message.info({ message: "筛选面板暂未开放，仅为演示", duration: 2500 });
    },
    openAssetDialog(asset) {
      if (asset) {
        this.assetDialog.form = { ...asset };
        this.assetDialog.isEdit = true;
      } else {
        this.assetDialog.form = { id: Date.now(), name: "", station: "", version: "", state: "草稿" };
        this.assetDialog.isEdit = false;
      }
      this.assetDialog.visible = true;
    },
    saveAsset() {
      const form = { ...this.assetDialog.form };
      if (this.assetDialog.isEdit) {
        const index = this.assets.findIndex((item) => item.id === form.id);
        this.$set(this.assets, index, form);
        Message.success({ message: "更新成功", duration: 2500 });
      } else {
        this.assets.push(form);
        Message.success({ message: "新增成功", duration: 2500 });
      }
      this.assetDialog.visible = false;
    },
    confirmDelete(asset) {
      this.deleteDialog.target = asset;
      this.deleteDialog.visible = true;
    },
    deleteAsset() {
      this.assets = this.assets.filter((item) => item.id !== this.deleteDialog.target.id);
      this.deleteDialog.visible = false;
      Message.success({ message: "已删除", duration: 2500 });
    },
    startPublish(asset) {
      this.publishDialog.target = asset;
      this.publishDialog.progress = 0;
      this.publishDialog.visible = true;
      if (this.publishDialog.timer) {
        clearInterval(this.publishDialog.timer);
      }
      this.publishDialog.timer = setInterval(() => {
        this.publishDialog.progress += 5;
        if (this.publishDialog.progress >= 100) {
          clearInterval(this.publishDialog.timer);
          setTimeout(() => {
            this.publishDialog.visible = false;
            Message.success({ message: "地图发布成功", duration: 3000 });
          }, 500);
        }
      }, 150);
    },
    simulatePublish() {
      Message.info({ message: "模拟发布已启动（仅演示）", duration: 3000 });
    },
    runAnalysis() {
      this.analysisBusy = true;
      setTimeout(() => {
        this.analysisBusy = false;
        this.renderAnalysisCharts();
        this.updateRegionSummary();
        Message.success({ message: "分析完成，图表已更新", duration: 2500 });
      }, 2500);
    },
    renderAnalysisCharts() {
      if (!this.$refs.barChart || !this.$refs.lineChart) return;
      if (!this.barChart) this.barChart = echarts.init(this.$refs.barChart);
      if (!this.lineChart) this.lineChart = echarts.init(this.$refs.lineChart);
      const barOption = {
        tooltip: {
          show: true,
          backgroundColor: "rgba(0,0,0,0.75)",
        },
        grid: { left: "3%", right: "3%", bottom: "8%", top: "16%" },
        xAxis: {
          type: "category",
          data: ["南区", "北区", "东区", "西区", "枢纽"],
          axisLine: { lineStyle: { color: "#7f91c0" } },
          axisLabel: { color: "#dde3ff" },
          axisTick: { show: false },
        },
        yAxis: {
          type: "value",
          axisLine: { lineStyle: { color: "#7f91c0" } },
          splitLine: { lineStyle: { color: "rgba(255,255,255,0.1)" } },
          axisLabel: { color: "#9fb2d6" },
        },
        series: [
          {
            type: "bar",
            barWidth: 30,
            data: [82, 73, 91, 64, 78],
            itemStyle: {
              borderRadius: [6, 6, 0, 0],
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: "#6bb0ff" },
                { offset: 1, color: "#2d69ff" },
              ]),
              shadowColor: "rgba(48, 109, 249, 0.6)",
              shadowBlur: 20,
            },
            emphasis: {
              itemStyle: {
                color: "#7cd0ff",
              },
            },
          },
        ],
      };
      const lineOption = {
        tooltip: {
          show: true,
          backgroundColor: "rgba(0,0,0,0.75)",
        },
        grid: { left: "3%", right: "3%", bottom: "8%", top: "16%" },
        xAxis: {
          type: "category",
          boundaryGap: false,
          data: ["00:00", "06:00", "12:00", "18:00", "24:00"],
          axisLine: { lineStyle: { color: "#7f91c0" } },
          axisLabel: { color: "#dde3ff" },
          axisTick: { show: false },
        },
        yAxis: {
          type: "value",
          axisLine: { lineStyle: { color: "#7f91c0" } },
          splitLine: { lineStyle: { color: "rgba(255,255,255,0.1)" } },
          axisLabel: { color: "#9fb2d6" },
        },
        series: [
          {
            type: "line",
            data: [60, 70, 75, 65, 80],
            smooth: true,
            symbol: "circle",
            symbolSize: 6,
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: "rgba(102, 177, 255, 0.6)" },
                { offset: 1, color: "rgba(102, 177, 255, 0)" },
              ]),
            },
            lineStyle: {
              color: "#8cc1ff",
              width: 3,
            },
            itemStyle: {
              color: "#ffffff",
              borderColor: "#8cc1ff",
              borderWidth: 2,
            },
            emphasis: {
              lineStyle: { width: 4 },
            },
          },
        ],
      };
      this.barChart.setOption(barOption);
      this.lineChart.setOption(lineOption);
    },
    exportReport() {
      Message.info({ message: "正在生成报告...", duration: 1000, showClose: false });
      setTimeout(() => {
        Message.success({ message: "报告已成功导出到本地（模拟）", duration: 3000 });
      }, 1000);
    },
    updateCoordinates() {
      const delta = () => (Math.random() * 2 - 1).toFixed(2);
      this.coordinates = this.coordinates.map((coord) => ({
        ...coord,
        value: `${(parseFloat(coord.value) + parseFloat(delta())).toFixed(2)}`,
      }));
      this.accuracy = Math.min(100, Math.max(68, this.accuracy + (Math.random() * 6 - 3)));
    },
    pushEvent() {
      const now = new Date().toLocaleTimeString("zh-CN", { hour12: false });
      const types = ["进入区域", "离开围栏", "精度下降"];
      const newEvent = {
        id: Date.now(),
        time: now,
        device: `E-${1000 + Math.floor(Math.random() * 180)}`,
        type: types[Math.floor(Math.random() * types.length)],
      };
      this.events.unshift(newEvent);
      if (this.events.length > 6) this.events.pop();
      this.flashingEventId = newEvent.id;
      setTimeout(() => {
        this.flashingEventId = null;
      }, 1200);
    },
    renderHistoryChart() {
      if (!this.$refs.historyChart) return;
      if (!this.historyChart) {
        this.historyChart = echarts.init(this.$refs.historyChart);
      }
      const historyOption = {
        tooltip: { trigger: "axis" },
        legend: { textStyle: { color: "#fff" } },
        xAxis: {
          type: "category",
          boundaryGap: false,
          data: ["00:00", "06:00", "12:00", "18:00", "24:00"],
          axisLine: { lineStyle: { color: "#4d6dff" } },
        },
        yAxis: { type: "value", axisLine: { lineStyle: { color: "#4d6dff" } } },
        series: [
          { name: "X 轨迹", type: "line", data: [1020, 1045, 1033, 1028, 1037], smooth: true },
          { name: "Y 轨迹", type: "line", data: [680, 692, 687, 700, 695], smooth: true },
          { name: "Z 轨迹", type: "line", data: [35, 38, 41, 39, 40], smooth: true },
        ],
      };
      this.historyChart.setOption(historyOption);
    },
    updateRegionSummary() {
      this.regionSummary = this.regionSummary.map((region) => {
        const delta = (Math.random() * 2 - 1).toFixed(1);
        const congValue = Math.min(30, Math.max(5, parseFloat(region.congestion) + Number(delta)));
        const prefix = delta > 0 ? "+" : "";
        return {
          ...region,
          congestion: `${congValue.toFixed(1)}%`,
          detail: `趋势 ${prefix}${delta}%`,
          status: congValue > 18 ? "警戒" : congValue > 12 ? "关注" : "低风险",
        };
      });
    },
    openDrawer(type) {
      this.systemDrawer.type = type;
      this.systemDrawer.form = {};
      this.systemDrawer.visible = true;
    },
    saveSystemData() {
      const form = { ...this.systemDrawer.form };
      if (this.systemDrawer.type === "user") {
        this.systemData.users.push({
          id: `U${Math.floor(Math.random() * 1000)}`,
          name: form.name || "新用户",
          role: form.role || "维护员",
          phone: "13800000000",
          enabled: true,
        });
      } else if (this.systemDrawer.type === "role") {
        this.systemData.roles.push({
          id: `R${Math.floor(Math.random() * 100)}`,
          name: form.name || "新角色",
          desc: form.desc || "模拟描述",
          users: 0,
        });
      } else if (this.systemDrawer.type === "menu") {
        this.systemData.menus.push({
          id: Date.now(),
          label: form.name || "新菜单",
          children: [],
        });
      }
      this.systemDrawer.visible = false;
      Message.success({ message: "保存成功", duration: 2500 });
    },
    toggleUser(row) {
      Message.info({ message: `${row.name} 已${row.enabled ? "启用" : "禁用"}`, duration: 2000 });
    },
    resetPassword(row) {
      Message.success({ message: `${row.name} 密码已重置为默认值`, duration: 2500 });
    },
    queryLogs() {
      this.logSkeleton = true;
      setTimeout(() => {
        this.logSkeleton = false;
        this.systemData.logs = [
          { id: "L-200", level: "INFO", operator: "系统", content: "查询日志完成" },
          { id: "L-201", level: "ERROR", operator: "张工", content: "地图发布失败" },
        ];
        Message.success({ message: "日志查询完成", duration: 2500 });
      }, 2000);
    },
  },
  mounted() {
    this.metricTimer = setInterval(() => this.updateMetrics(), 1800);
    this.flowTimer = setInterval(() => this.updateFlow(), 2200);
    this.coordinateTimer = setInterval(() => this.updateCoordinates(), 1000);
    this.eventTimer = setInterval(() => this.pushEvent(), 10000);
    this.renderAnalysisCharts();
    this.renderHistoryChart();
  },
  beforeDestroy() {
    clearInterval(this.metricTimer);
    clearInterval(this.flowTimer);
    clearInterval(this.coordinateTimer);
    clearInterval(this.eventTimer);
    if (this.publishDialog.timer) clearInterval(this.publishDialog.timer);
  },
});

