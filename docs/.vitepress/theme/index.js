import Layout from './Layout.vue'
import ReportFigure from './ReportFigure.vue'
import './report.css'

export default {
  Layout,
  enhanceApp({ app }) {
    app.component('ReportFigure', ReportFigure)
  }
}
