<script lang="ts">
	import { goto } from "$app/navigation";
	import { auth_client } from "$lib/auth-client.js";
	import { Avatar } from "$lib/components/ui/avatar";
	import AvatarFallback from "$lib/components/ui/avatar/avatar-fallback.svelte";
	import { Button } from "$lib/components/ui/button/index.js";
	import {
		Item,
		ItemActions,
		ItemContent,
		ItemDescription,
		ItemMedia,
		ItemTitle,
	} from "$lib/components/ui/item/index";
	import { GetWorkspaceInitials } from "$lib/utils/workspace.js";
	import { LucideLogOut, LucidePlus } from "@lucide/svelte";

	const { data } = $props();

	let status = $state<"idle" | "pending">();

	async function HandleOrgSelect(org_id: string) {
		await auth_client.organization.setActive(
			{
				organizationId: org_id,
			},
			{
				onRequest: () => {
					status = "pending";
				},
				onSuccess: () => {
					status = "idle";
				},
				onError: () => {
					status = "idle";
				},
			},
		);

		goto("/dashboard");
	}

	function HandleSignOut() {
		auth_client.signOut({
			fetchOptions: {
				onSuccess: () => {
					goto("/auth/login");
				},
			},
		});
	}
</script>

<div class="flex h-svh w-svw flex-col items-center justify-center gap-16 p-6">
	<div class="grid gap-2">
		<h1 class="text-center text-3xl font-semibold">Select Workspace</h1>
		<p class="text-center text-pretty text-muted-foreground">
			Select a workspace to start managing your reselling business
		</p>
	</div>

	<div class="grid w-full max-w-xl grid-cols-2 gap-2 lg:grid-cols-3 xl:grid-cols-4">
		{#each data.organizations.slice(0, 4) as org (org.id)}
			<button
				class="flex size-32 flex-col items-center justify-center gap-4 overflow-hidden rounded-lg p-2 hover:bg-accent"
				onclick={() => HandleOrgSelect(org.id)}
			>
				<Avatar class="size-18 rounded-sm after:border-none">
					<AvatarFallback class="rounded-sm border text-lg">
						<p>{GetWorkspaceInitials(org.name)}</p>
					</AvatarFallback>
				</Avatar>

				<p class="line-clamp-1 text-center text-sm font-medium text-ellipsis">{org.name}</p>
			</button>
		{/each}

		{#if data.organizations.length < 4}
			{#each new Array(4 - data.organizations.length - 1) as _}
				<div></div>
			{/each}

			<a
				class="flex size-32 flex-col items-center justify-center gap-4 rounded-lg p-2 text-muted-foreground hover:bg-accent"
				href="/auth/workspace/create"
			>
				<div class="flex size-18 items-center justify-center">
					<LucidePlus />
				</div>

				<div class="flex flex-col">
					<p class="text-center text-sm">New Workspace</p>
				</div>
			</a>
		{/if}
	</div>

	<div class="flex w-full max-w-xl flex-col-reverse items-center gap-3 md:flex-row">
		<Button class="h-10 w-full md:flex-1" onclick={HandleSignOut} variant="destructive"
			><LucideLogOut /> Sign Out</Button
		>
	</div>
</div>
