const path = require('path')
const edge = require('electron-edge-js')

const myLibrary = edge.func({
  assemblyFile: path.resolve('resources/ClassLibrary.dll'), // 找到对应的dll文件
  typeName: 'ClassLibrary.MathFunctions', // C#中class的名字就是StartUp
  methodName: 'AddMethod' // 导出dll的方法名
})

export default myLibrary
