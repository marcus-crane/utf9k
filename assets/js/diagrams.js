import { mount, register } from 'pele/core';
import flowchart from 'pele/diagrams/flowchart';
import sequence from 'pele/diagrams/sequence';
import mindmap from 'pele/diagrams/mindmap'
import pie from 'pele/diagrams/pie';


register(flowchart, sequence, mindmap, pie)

document.querySelectorAll('pre.mermaid').forEach((source) => {
  const figure = document.createElement('figure')
  figure.className = 'diagram'
  source.before(figure)
  let error
  try {
    error = mount(figure, source.textContent, { zoom: false }).error
  } catch (e) {
    error = e
  }
  if (error) {
    console.error('Failed to draw this diagram so its Mermaid source is rendered instead', error)
    figure.remove()
  } else {
    source.remove()
  }
})
