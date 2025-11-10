<template>
  <div class="app-container">
    <div ref="graphContainer" class="graph-container">
      <div id="container"></div>
    </div>
  </div>
</template>

<script>
import { Graph } from '@antv/x6'
import { DagreLayout } from '@antv/layout'
import ComputerIcon from '@/assets/images/computer.png'
import SwitchIcon from '@/assets/images/switch.png'

export default {
  data() {
    return {
      data: [],
      nodes: [],
      edges: [],
      graph: null,
      iconMap: {
        router: ComputerIcon,
        switch: SwitchIcon
      }
    }
  },
  mounted() {
    this.fetchData()
  },
  methods: {
    fetchData() {
      this.data = {
        'stations': [
          {
            'id': '1',
            'station': '塔台',
            'nodes': [
              {
                'id': '1001',
                'label': '交换机',
                'type': 'switch',
                x: 100,
                y: 300,
                layer: 1 // 节点显示层级
              },
              {
                'id': '1002',
                'label': '终端',
                'type': 'router',
                layer: 2
              },
              {
                'id': '1003',
                'label': '终端',
                'type': 'router',
                layer: 2
              },
              {
                'id': '1004',
                'label': '交换机',
                'type': 'switch',
                layer: 3
              }
            ]
          },
          {
            'id': '2',
            'station': '北灯光站',
            'nodes': [
              {
                'id': '2001',
                'label': '交换机',
                'type': 'switch',
                layer: 4
              },
              {
                'id': '2003',
                'label': '终端',
                'type': 'router',
                layer: 5
              },
              {
                'id': '2004',
                'label': '终端',
                'type': 'router',
                layer: 5
              },
              {
                'id': '2005',
                'label': '终端',
                'type': 'router',
                layer: 5
              },
              {
                'id': '2002',
                'label': '交换机',
                'type': 'switch',
                layer: 6
              }
            ]
          },
          {
            'id': '3',
            'station': '南灯光站',
            'nodes': [
              {
                'id': '3001',
                'label': '交换机',
                'type': 'switch',
                layer: 4
              },
              {
                'id': '3003',
                'label': '终端',
                'type': 'router',
                layer: 5
              },
              {
                'id': '3004',
                'label': '终端',
                'type': 'router',
                layer: 5
              },
              {
                'id': '3005',
                'label': '终端',
                'type': 'router',
                layer: 5
              },
              {
                'id': '3002',
                'label': '交换机',
                'type': 'switch',
                layer: 6
              }
            ]
          }
        ],
        'links': [
          {
            'sourceNodeId': '1001',
            'targetNodeId': '1002'
          },
          {
            'sourceNodeId': '1001',
            'targetNodeId': '1003'
          },
          {
            'sourceNodeId': '1002',
            'targetNodeId': '1004'
          },
          {
            'sourceNodeId': '1003',
            'targetNodeId': '1004'
          },
          {
            'sourceNodeId': '1004',
            'targetNodeId': '2001'
          },
          {
            'sourceNodeId': '1004',
            'targetNodeId': '3001'
          },
          {
            'sourceNodeId': '2001',
            'targetNodeId': '3001'
          },
          {
            'sourceNodeId': '2001',
            'targetNodeId': '2003'
          },
          {
            'sourceNodeId': '2001',
            'targetNodeId': '2004'
          },
          {
            'sourceNodeId': '2001',
            'targetNodeId': '2005'
          },
          {
            'sourceNodeId': '2003',
            'targetNodeId': '2002'
          },
          {
            'sourceNodeId': '2004',
            'targetNodeId': '2002'
          },
          {
            'sourceNodeId': '2005',
            'targetNodeId': '2002'
          },
          {
            'sourceNodeId': '3001',
            'targetNodeId': '3003'
          },
          {
            'sourceNodeId': '3001',
            'targetNodeId': '3004'
          },
          {
            'sourceNodeId': '3001',
            'targetNodeId': '3005'
          },
          {
            'sourceNodeId': '3003',
            'targetNodeId': '3002'
          },
          {
            'sourceNodeId': '3004',
            'targetNodeId': '3002'
          },
          {
            'sourceNodeId': '3005',
            'targetNodeId': '3002'
          }
        ]
      }
      this.formatNodes()
      this.formatEdges()
      this.initGraph()
    },
    // 转换节点
    formatNodes() {
      const nodes = []
      this.data.stations.forEach(station => {
        station.nodes.forEach((node, nodeIndex) => {
          let label = ''
          if (nodeIndex === station.nodes.length - 1) {
            label = station.station
          }
          nodes.push({
            id: node.id,
            shape: 'image',
            width: 60,
            height: 40,
            imageUrl: this.iconMap[node.type],
            layer: node.layer,
            x: node.x,
            y: node.y,
            attrs: {
              text: {
                text: label,
                x: 100 // 文本偏移位置
              }
            }
          })
        })
      })
      this.nodes = [...nodes]
    },
    // 转换连接线
    formatEdges() {
      this.edges = this.data.links.map(it => {
        return {
          source: it.sourceNodeId,
          target: it.targetNodeId,
          attrs: {
            line: {
              targetMarker: null // 去掉箭头
            }
          }
        }
      })
    },
    initGraph() {
      const width = this.$refs.graphContainer.clientWidth
      const height = this.$refs.graphContainer.clientHeight
      this.graph = new Graph({
        container: document.getElementById('container'),
        width,
        height,
        background: {
          color: '#F2F7FA'
        }
      })
      const dagreLayout = new DagreLayout({
        type: 'dagre',
        rankdir: 'TB',
        ranksep: 20,
        nodesep: 20
      })
      const data = {
        nodes: this.nodes,
        edges: this.edges
      }
      const model = dagreLayout.layout(data)

      this.graph.fromJSON(model)
    }
  }
}
</script>

<style scoped lang="scss">
.app-container {
  width: 100%;
  height: calc(100vh - 60px);

  .graph-container {
    width: 100%;
    height: 100%;
  }
}
</style>
