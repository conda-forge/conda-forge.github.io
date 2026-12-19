# Maintenance teams

Feedstocks list their maintainers in `extra.recipe-maintainers`. Besides GitHub usernames,
this list accepts GitHub teams of the conda-forge organization, written as
`conda-forge/<team>`. Every member of the team gets the same permissions on the feedstock
as an individual maintainer.

Any feedstock team can be used this way: for example, some feedstocks list
`conda-forge/cuda`, the team of `cuda-feedstock`. When a group of people maintains many
feedstocks that don't belong to a single project (for example, all the Perl modules), the
group can instead request a **maintenance team**.

## What is a maintenance team

- A GitHub team named `conda-forge/<scope>-packagers`, e.g. `conda-forge/perl-packagers`.
- It is backed by a placeholder feedstock, `<scope>-packagers-feedstock`, whose
  `extra.recipe-maintainers` are the members of the team.
- The placeholder feedstock **is not a package**: its recipe is skipped on every platform,
  it has no CI, it can't upload anything, and the bot ignores it. No package named
  `<scope>-packagers` exists on conda-forge.

Names ending in `-packagers` are reserved for maintenance teams: staged-recipes will reject them.

## Request a maintenance team

1. Open a PR in [conda-forge/admin-requests](https://github.com/conda-forge/admin-requests)
   with a `create_team_feedstock` request (see `examples/example-create-team-feedstock.yml`
   in that repository). `conda-forge/core` reviews it. Explain why this team is needed,
   the intended purpose and link any prior discussion. The initial list of members
   need to give their explicit consent in the PR with a comment.
2. After the PR is merged, the placeholder feedstock is created and the team is set up
   with the requested members.
3. At this point, you can list the maintenance team in other feedstocks:
    ```yaml
    extra:
    recipe-maintainers:
        - some-user
        - conda-forge/perl-packagers
    ```

## Joining or leaving a maintenance team

Membership works like in any other feedstock, but in the placeholder feedstock:

- open a PR in `<scope>-packagers-feedstock` editing `extra.recipe-maintainers`, to be
  merged by a current member; or
- ask a member to open an issue titled `@conda-forge-admin, please add user @username` in
  that feedstock (see [Updating the maintainer list](updating_pkgs.md#updating-the-maintainer-list)).

As with any feedstock, it's best to start by contributing to some of the feedstocks the
team maintains, and then ask the team to add you.

The issue tracker in this feedstock can also be used as a discussion board. Custom CI usage is disallowed, as in any feedstock.