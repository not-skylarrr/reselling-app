<script lang="ts">
	import {
		Command,
		CommandEmpty,
		CommandGroup,
		CommandInput,
		CommandItem,
		CommandList,
	} from "$lib/components/ui/command";
	import { GetNaturalDateResults } from "$lib/utils/date-picker";
	import { LucideCalendar } from "@lucide/svelte";
	import type { FilterOperation } from "../../lib/filters/types";
	import { FormatDateStd } from "$lib/utils/formatting";

	type Props = {
		operations: FilterOperation[];
		onFilterAdd: (operation: string, date: Date) => void;
	};

	let { operations, onFilterAdd }: Props = $props();

	let selected_operation = $state<string | null>(null);
	let date_query = $state("");

	let date_results = $derived.by(() => {
		if (!selected_operation) return [];

		return GetNaturalDateResults(date_query);
	});
</script>

{#if selected_operation == null}
	<Command class="bg-transparent">
		<CommandInput autofocus rootClass="h-7" placeholder="Search Operations" />
		<CommandList>
			<CommandGroup>
				{#each operations as operation}
					<CommandItem
						class="rounded-full [&_svg]:stroke-muted-foreground"
						onSelect={() => (selected_operation = operation.id)}>{operation.label}</CommandItem
					>
				{/each}
			</CommandGroup>
		</CommandList>
	</Command>
{:else}
	<Command shouldFilter={false} class="bg-transparent">
		<CommandInput
			autofocus
			rootClass="h-7"
			placeholder="Start Typing Date"
			bind:value={date_query}
		/>
		<CommandList>
			<CommandGroup>
				{#each date_results as date_result (date_result.id)}
					<CommandItem
						class="flex items-center justify-between rounded-full [&_svg]:stroke-muted-foreground"
						onSelect={() => onFilterAdd(selected_operation!, date_result.date)}
						>{date_result.result_string}
						<span class="text-xs text-muted-foreground">{FormatDateStd(date_result.date)}</span
						></CommandItem
					>
				{/each}
			</CommandGroup>
		</CommandList>
	</Command>
{/if}
