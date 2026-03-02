import { cdk8s } from 'projen';
import { javascript } from 'projen';

const project = new cdk8s.Cdk8sTypeScriptApp({
cdk8sVersion: '2.68.0',
constructsVersion: '10.1.42',
name: 'phase3-automation',
defaultReleaseBranch: 'main',
packageManager: javascript.NodePackageManager.NPM,
deps: [
'cdk8s-plus-26',
'cdk8s-pipelines',
],
});

project.synth();