---
title: Tetragon Documentation
sidebar_position: 1
description: Explore Tetragon documentation by topic.
---

import DocCard from '@site/src/components/DocCard';
import DocCardGrid from '@site/src/components/DocCardGrid';

Tetragon uses eBPF to observe processes, file access and network activity and to enforce runtime policies in cloud-native environments.

:::note Independent documentation recreation
The technical material and examples come from the [official Tetragon documentation](https://tetragon.io/docs/). I adapted selected pages for Docusaurus, organised the sidebar and beginner journey, and built the topic cards and publishing workflow. This is an independent learning project, not an official site or an affiliation with the Tetragon team. Check upstream guidance for your installed version.
:::

[Read the project overview](/projects/#tetragon) · [View the implementation](https://github.com/Murali3007/MuraliKathirmani-Portfolio/tree/main/docs)

<DocCardGrid>
  <DocCard title="Getting Started" description="Install Tetragon and begin observing executions, files, networks, and enforcement." to="/docs/docs/getting-started" />
  <DocCard title="Installation" description="Configure and run Tetragon with Kubernetes, containers, packages, and runtime hooks." to="/docs/docs/installation" />
  <DocCard title="Concepts" description="Understand Tetragon events, tracing policies, enforcement, and runtime hooks." to="/docs/docs/concepts" />
  <DocCard title="Use Cases" description="Explore practical monitoring workflows for hosts, processes, files, and security profiles." to="/docs/docs/use-cases" />
  <DocCard title="Reference" description="Find daemon configuration, Helm values, gRPC APIs, metrics, and tracing policy details." to="/docs/docs/reference" />
  <DocCard title="Troubleshooting" description="Diagnose BPF program, gRPC, logging, and system dump issues." to="/docs/docs/troubleshooting" />
  <DocCard title="Contribution Guide" description="Set up a development environment and contribute code and documentation." to="/docs/docs/contribution-guide" />
  <DocCard title="Features" description="Explore runtime visibility and enforcement capabilities." to="/docs/features/" />
</DocCardGrid>
