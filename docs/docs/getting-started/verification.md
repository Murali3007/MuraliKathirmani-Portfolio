---
title: Verify the installation
sidebar_position: 4
description: Check your deployment before monitoring events.
---

Use the check for the installation path you chose. You do not need both installations.

- **Kubernetes:** Check the [deployment rollout](./install-k8s.md) and confirm the demo pods show `Running`.
- **Docker:** Confirm that the privileged container started on the [Linux host](./install-docker.md).

Follow [Observe Tetragon execution events](./execution.md#observe-tetragon-execution-events) for your environment. Look for a process event with the expected binary name. If nothing appears, [check the environment and logs](./help.md) before applying a policy.
