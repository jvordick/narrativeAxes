<script>
    import Background from '#lib/Background.svelte'
    import Images from '#lib/Images.svelte';
	import Grid from '../lib/Grid.svelte';
    import ExplanationContainer from '../lib/ExplanationContainer.svelte';
    import { gridState, visibility } from '../state.svelte';

    let { data } = $props();
    const rows = $derived(data.rows)
    const tags = ['audio', 'video', 'interactive', 'data viz', 'illustration']
    const map  = {
        audio: 'violet',
        video: 'mediumpurple',
        interactive: 'deepskyblue',
        dataviz: 'yellowgreen',
        illustration: 'orange'
    }

    const determineVisibility = (tag) => {
        if (!visibility.on) {
            visibility.on = true;
            visibility.category = tag;
        } else if (visibility.on && visibility.category == tag) {
            visibility.on = false;
            visibility.category = ''
        } else if (visibility.on &&  visibility.category != tag) {
            visibility.on = true;
            visibility.category = tag;
        }
    }

    const deselect = () => {
        if (visibility.on) {
            visibility.on = false;
            visibility.category = ''
        }
    }


</script>

<div class="g-content-wrapper">
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div class="g-map-container" onclick={() => {deselect(); console.log('click')}}>
        <Background/>
        <Images {rows}/>
        <Grid {rows} {map}/>
        <ExplanationContainer />
    </div>

    <div class="g-tags">
        {#each tags as tag}
            <!-- svelte-ignore a11y_click_events_have_key_events -->
            <!-- svelte-ignore a11y_no_static_element_interactions -->
            <div 
                class="g-tag-menu" 
                class:selected={visibility.on && visibility.category == tag}
                class:notSelected={(visibility.on && visibility.category != tag)}
                class:selectable={!gridState.open}
                style="background-color:{map[tag.replaceAll(' ', '')] ?? '#ccc'}"
                onclick={() => !gridState.open ? determineVisibility(tag) : null}
            >
                {tag}
            </div>
        {/each}
        <span>{#if !visibility.on}filter by features{:else}click anywhere to remove the filter{/if}</span>
    </div>

</div>


<style>

    .g-content-wrapper {
        position: absolute;
        left: 0;
        top: 0;
        height: 100%;
        width: 100%;
        overflow: hidden;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
    }

    .g-map-container {
        /* position: absolute;
        'left': 0;
        'top': 0; */
        position: relative;
        height: 100%;
        width: 100%;
        overflow: hidden;
    }

    .g-tags {
        position: absolute;
        right: 5px;
        top: 10px;
        width: min-content;
        display: flex;
        justify-content: flex-end;
        flex-wrap: wrap;
        gap: 5px;
        @media (max-width: 600px) {
            gap: 2px;
            top: 5px;
            width: 90px;
        }
    }

    .g-tag-menu {
        color: white;
        font-size: 13px;
        padding-left: 5px; padding-right: 5px; padding-top: 1px; padding-bottom: 1px;
        border-radius: 0.75em;
        margin-left: 3px;
        border: solid black 1px;
        white-space: nowrap;
        width: min-content;
        user-select: none;
        @media (max-width: 600px) {
            font-size: 11px;
            margin-left: 0px;
        }
    }

    .g-tag-menu:not(:has(.selectable)) {
        filter: brightness(0.5) opacity(0.5);
    }

    .g-tag-menu.selectable:hover {
        border: solid white 1px;
        filter: brightness(1) opacity(1);
        cursor: pointer;
    }

    .g-tag-menu.notSelected:hover {
        border: solid white 1px;
        filter: brightness(1) opacity(1);
    }

    .g-tag-menu.selected {
        border: solid white 1px;
        filter: brightness(1) opacity(1);
    }

    .g-tag-menu.notSelected {
        filter: brightness(0.5) opacity(0.5);
    }

    .g-tags span {
        text-align: right;
        color: rgba(255, 255, 255, 0.586);
        font-size: 13px;
    }

</style>