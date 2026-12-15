<script lang="ts">
	import { LucideCalendar, LucideSearch } from "@lucide/svelte";
	import Button from "../ui/button/button.svelte";
	import Calendar from "../ui/calendar/calendar.svelte";
	import Input from "../ui/input/input.svelte";
	import { slideFade } from "$lib/utils/transition";
	import { fade } from "svelte/transition";
	import { Command, CommandEmpty, CommandGroup, CommandItem } from "../ui/command";
	import CommandInput from "../ui/command/command-input.svelte";
	import CommandList from "../ui/command/command-list.svelte";
	import { FormatDateStd } from "$lib/utils/formatting";
	import { GetNaturalDateResults } from "$lib/utils/date-picker";
	import { format } from "date-fns";
	import { fromDate, getLocalTimeZone, type DateValue } from "@internationalized/date";

	type Props = {
		maxValue?: DateValue;
		value?: Date | undefined;
		onValueChange: (val: Date | undefined) => void;
	};

	let { maxValue, value, onValueChange }: Props = $props();

	type CalendarMode = "standard" | "text-search";

	let mode = $state<CalendarMode>("standard");

	let date_query = $state("");

	let calendar_value = $derived(value ? fromDate(value, getLocalTimeZone()) : undefined);

	let date_results = $derived.by(() => {
		return GetNaturalDateResults(date_query);
	});
</script>

<div class="relative flex w-63 flex-col">
	<div class="relative">
		{#if mode === "standard"}
			<div
				in:slideFade={{ axis: "y", duration: 300 }}
				out:slideFade={{ axis: "y", duration: 300 }}
			>
				<Calendar
					type="single"
					{maxValue}
					value={calendar_value}
					onValueChange={(val) => {
						onValueChange(val ? val.toDate(getLocalTimeZone()) : undefined);
					}}
				/>
			</div>
		{:else if mode === "text-search"}
			<div
				in:slideFade={{ axis: "y", duration: 300 }}
				out:slideFade={{ axis: "y", duration: 300 }}
			>
				<Command shouldFilter={false} class="min-h-48 bg-transparent">
					<CommandInput autofocus placeholder="Start Typing Date" bind:value={date_query} />
					<CommandList>
						<CommandGroup>
							{#each date_results as date_result (date_result.id)}
								<CommandItem
									class="flex h-9 items-center justify-between rounded-full [&_svg]:stroke-muted-foreground"
									onSelect={() => {
										onValueChange(date_result.date);
										date_query = "";
									}}
								>
									{date_result.result_string}
									<span class="text-xs text-muted-foreground">
										{FormatDateStd(date_result.date, {
											include_time: date_result.includes_time,
										})}
									</span>
								</CommandItem>
							{/each}

							<CommandEmpty>No Results Found</CommandEmpty>
						</CommandGroup>
					</CommandList>
				</Command>
			</div>
		{/if}
	</div>

	<div class="flex flex-col px-3 pb-3">
		<Button
			onclick={() => {
				if (mode === "standard") {
					mode = "text-search";
					date_query = "";
				} else {
					mode = "standard";
				}
			}}
			size="sm"
			variant="outline"
		>
			{#if mode === "standard"}
				<LucideSearch /> Search Dates
			{:else}
				<LucideCalendar /> View Calendar
			{/if}
		</Button>
	</div>
</div>
