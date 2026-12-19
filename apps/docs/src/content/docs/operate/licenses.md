---
title: Licenses
description: Find Espalier's license and the third-party notices for each part of Espalier.
---

Espalier is licensed under the [GNU Affero General Public License v3.0](https://github.com/espalier-sys/espalier/blob/main/LICENSE) (AGPL). The exception is the graft SDK, `packages/graft-sdk`, which is licensed under the MIT License.

## Modified versions

If you run a modified version of Espalier that other people use over a network, you must offer those people the source code of your version. A link in your instance's interface or documentation is one way to do this. If you run a modified version, point the **Source** link in the account menu at your source with `PUBLIC_SOURCE_URL` on the frontend, or `frontend.sourceUrl` in the Helm chart.

The AGPL adds no further requirement if you run an unmodified version.

## Names and logos

The AGPL covers Espalier's code, not the Espalier and Hack Club names and logos. If you distribute a modified version, rebrand it first. You can run unmodified copies, and you can state factually what your software works with. For the full policy, refer to [TRADEMARK.md](https://github.com/espalier-sys/espalier/blob/main/TRADEMARK.md).

## Third-party notices

Each part of Espalier includes the copyright notices and license texts of the open-source software built into it.

| Part                                     | Location                                                                                      |
| ---------------------------------------- | --------------------------------------------------------------------------------------------- |
| Dashboard                                | `/third-party-notices.txt` on your instance, and **Open source licenses** in the account menu |
| API server and MCP images                | `/app/THIRD_PARTY_NOTICES.txt`                                                                |
| R2 proxy image                           | `/THIRD_PARTY_NOTICES.txt`                                                                    |
| [CLI](/cli/)                             | `espalier licenses`, and `THIRD_PARTY_NOTICES.txt` in each release archive                    |
| [Terraform provider](/run/terraform/)    | `THIRD_PARTY_NOTICES.txt` in each release archive                                             |
| [Host commands](/operate/host-commands/) | `espalierctl licenses`                                                                        |
| This documentation                       | [third-party-notices.txt](/third-party-notices.txt)                                           |

For all notices in one place, refer to [espalier.cret.uk/credits](https://espalier.cret.uk/credits).

## Related resources

- [What is Espalier](/start/what-is-espalier/) - Learn what Espalier is and what it runs.
