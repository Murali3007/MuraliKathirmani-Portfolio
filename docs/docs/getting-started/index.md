---
title: Getting Started
sidebar_position: 2
description: Install Tetragon and begin exploring runtime events.
---

import DocCard from '@site/src/components/DocCard';
import DocCardGrid from '@site/src/components/DocCardGrid';

Choose **one** installation path. For Docker, use a Linux host with Docker installed. For Kubernetes, use a cluster with kubectl and Helm. Check the [kernel requirements](/docs/docs/installation/faq#what-is-the-minimum-linux-kernel-version-to-run-tetragon) before you begin.

<DocCardGrid>
  <DocCard title="Install Tetragon using Docker" description="Run Tetragon on a Linux host." to="/docs/docs/getting-started/install-docker" />
  <DocCard title="Install Tetragon using Kubernetes" description="Deploy to a cluster with Helm." to="/docs/docs/getting-started/install-k8s" />
  <DocCard title="Verify the installation" description="Check that events are visible." to="/docs/docs/getting-started/verification" />
  <DocCard title="Execution Monitoring" description="Trace process launches." to="/docs/docs/getting-started/execution" />
  <DocCard title="File Access Monitoring" description="Inspect file operations." to="/docs/docs/getting-started/file-events" />
  <DocCard title="Network Monitoring" description="Observe connections." to="/docs/docs/getting-started/network" />
  <DocCard title="Policy Enforcement" description="Apply restrictions after reviewing events." to="/docs/docs/getting-started/enforcement" />
  <DocCard title="Troubleshoot common issues" description="Diagnose missing events and collect logs." to="/docs/docs/getting-started/help" />
</DocCardGrid>
