import { App, Chart, ChartProps } from 'cdk8s';
import * as kplus from 'cdk8s-plus-26';
import { TaskBuilder } from 'cdk8s-pipelines';
import { Construct } from 'constructs';

export class MyAutomationChart extends Chart {
constructor(scope: Construct, id: string, props: ChartProps = {}) {
super(scope, id, props);

}
}

const app = new App();
const chart = new MyAutomationChart(app, 'phase3-final-artifact');
console.log('Generating YAML for: ' + chart.node.id);
app.synth();