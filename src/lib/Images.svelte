<script>
// @ts-nocheck

    import { contourDensity } from 'd3-contour'
    import { geoPath } from 'd3-geo'
    import { mean } from 'd3-array'
    import { explanationState, gridState } from '../state.svelte';
    import { visibility } from '../state.svelte';
	import { onMount } from 'svelte';

    const {rows} = $props();

    let hovered = $state('');

    const imgMap = $derived(rows.map(d => {
        return {
            x: Number(d.left),
            y: Number(d.top)
        }
    }));

    const categoryMap = $derived(new Set(rows.filter(d => d.category != '').map(d => d.category)))

    const contours = $derived(contourDensity()
        // @ts-ignore
        .x(d => (d.x))
        // @ts-ignore
        .y(d => (d.y))
        .size([100, 100])
        .bandwidth(17)
        .thresholds(30)
        (imgMap));

    
    const centerPoint = (category) => {
        const avgLefts = mean(rows.filter(d => d.category == category).map(d => Number(d.left)))
        const avgTops = mean(rows.filter(d => d.category == category).map(d => Number(d.top)))
        return [avgLefts, avgTops]
    }

    const createCategoryMap = (category) => {
        return rows.filter(d => d.category == category).map(d => {
            return {
                x: Number(d.left),
                y: Number(d.top)
            }
        })
    }

    const contoursByCategory = (category) => {
        return contourDensity()
        .x(d => (d.x))
        .y(d => (d.y))
        .size([100, 100])
        .bandwidth(25)
        .thresholds(1)
        (createCategoryMap(category))
    }

    let loaded = $state(false);
    let container = $state();
    function waitForImages() {
        const images = Array.from(container.querySelectorAll('img'));

        const imagePromises = images.map((img) => {
            if (img.complete) {
                return Promise.resolve();
            }

            return new Promise((resolve) => {
                img.addEventListener('load', resolve, { once: true });
                img.addEventListener('error', resolve, { once: true }); 
            });
        });

        return Promise.all(imagePromises);
    }

    onMount(async() => {
        await waitForImages();
        loaded = true;

    });

    // $inspect(categoryMap)


</script>

<svg class="g-svg" viewBox="0 0 100 100">
    {#each contours as contour}
        <path d={geoPath()(contour)} class="g-contour"></path>
    {/each}
</svg>

<div class="g-images-container" bind:this={container}>

    {#if loaded}
        {#each rows as img}
        {@const left = img.left}
        {@const top = img.top}
            <!-- svelte-ignore a11y_no_static_element_interactions -->
            <!-- svelte-ignore a11y_mouse_events_have_key_events -->
            <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
            <div 
                class="g-img-container"
                style="left:{left}%; top:{top}%"
                class:hovered={
                    (visibility.on && img.tags.includes(visibility.category)) ||
                    ((hovered) && (!visibility.on) && img.category == (rows.find(d => d.fileName == hovered)?.category))
                }
                class:hoverable={!visibility.on}
                class:notHovered={
                    (gridState.open == true || explanationState.open == true) ||
                    (visibility.on && !img.tags.includes(visibility.category)) ||
                    ((hovered) && (rows.find(d => d.fileName == hovered)?.category != img.category))
                }
                onmouseover={() => (!visibility.on) ? hovered = img.fileName : hovered = ''}
                onmouseleave={() => hovered = ''}
            >
                <img 
                    src={img.fileName} 
                    alt={img.title} 
                />
                {#if img.title == 'Narrative Axes'}
                    <!-- svelte-ignore a11y_click_events_have_key_events -->
                    <div class="g-click-here" 
                        onclick={() => {!visibility.on ? explanationState.open = true : null}}
                        class:selectable={!visibility.on}
                    > 
                    ?
                    </div>
                {/if}
            </div>
        {/each}
    

        {#each categoryMap as category}
        {@const left = centerPoint(category)[0]}
        {@const top = centerPoint(category)[1]}
            <!-- svelte-ignore a11y_no_static_element_interactions -->
            <!-- svelte-ignore a11y_mouse_events_have_key_events -->
            <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
            <!-- svelte-ignore a11y_click_events_have_key_events -->
            <div class="g-category-label" 
                style="left:{left}%; top:{top}%" 
                class:notHovered={
                    (visibility.on && !((rows.filter(d => d.category == category).map(d => d.tags.split(',')).flat(Infinity)).includes(visibility.category))) || 
                    (gridState.open == true || explanationState.open == true) || ((hovered) && (rows.find(d => d.fileName == hovered)?.category != category))
                }
                onmouseover={() => hovered = (rows.find(d => d.category == category)?.fileName)}
                onmouseleave={() => hovered = ''}
                onclick={() => {gridState.open = !gridState.open; gridState.category = category; visibility.on = false; visibility.category = ''}}
            >
                {category}
            </div>
        {/each}
        <!-- <div class="g-instruction tags" style="right:{0}%; top:-7%" >click on a feature tag to see all related pieces</div>
        <div class="g-instruction click" style="left:{centerPoint('dashboard')[0]}%; top:-7%" >click on a category to explore selected works</div> -->

    {/if}

</div>

<style>

    .g-images-container {
        position: relative;
        width: 87%;
        left: 6.5%;
        top: 12%;
        height: 85%;
    }

    .g-img-container {
        position: absolute;
        width: 150px;
        height: auto;
        transform: translate(-50%, -50%);
    }

    .g-img-container img {
        width: 100%;
        height: auto;
        box-sizing: border-box;
        box-shadow: 0px 0px 2px black;
        display: block;
    }

    .g-img-container.hovered {
        z-index: 50;
        filter: brightness(1);
    }

    .g-img-container.hoverable:hover {
        transform: scale(1.6) translate(-30%, -30%);
        z-index: 55;
    }

    .g-img-container.notHovered {
        filter: saturate(0) opacity(0.9) brightness(0.2) ;
        mix-blend-mode: screen;
    }

    .g-svg {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
    }

    .g-contour {
        stroke-linecap: round;
        stroke-linejoin: round;
        stroke: #f4f4f435;
        stroke-width: 0.2; 
        fill: none;
        mix-blend-mode: multiply;
    }

    .g-category-label {
        position: absolute;
        transform: translate(-50%, -50%);
        color: black;
        font-size: 15px;
        cursor: pointer;
        white-space: nowrap;
        background-color: white;
        padding: 5px;
        border-radius: 0.5em;
        border: solid black 1px;
        z-index: 55;
        opacity: 1;
        @media (max-width: 600px) {
            font-size: 13px;
            padding: 3px 5px 3px 5px;
        }
    }

    .g-category-label.notHovered {
        opacity: 0;
    }

    .g-category-label:hover {
        background-color: aqua;
        border: solid black 2px;
    }

    .g-category-label:active {
        background-color: yellow;
        border: solid black 2px;
    }

    .g-click-here {
        position: absolute;
        inset: 0;
        background-color: #00000083;
        overflow: hidden;
        color: white;
        font-size: 28px;
        text-align: center;
        display: flex;
        align-items: center; 
        justify-content: center;
        user-select: none;
        /* border: solid rgb(158, 158, 8) 2px; */
        box-sizing: border-box;
    }

    .g-click-here.selectable {
        cursor: pointer;
    }

    /* .g-category-label.instructions {
        box-shadow: 0px 0px 5px aqua;
    } */

    /* .g-instruction.click {
        font-size: 15px;
        position: absolute;
        width: 160px;
        transform: translate(-50%, 0px);
    }

    .g-instruction.click::after {
        content: '';
        position: absolute;
        left: 50%;
        height: 96px;
        top: calc(100% + 5px);
        border-left: solid black 1px;
    }

    .g-instruction.tags {
        transform: translate(-100px, 0);
        width: 200px;
        font-size: 15px;
        position: absolute;
    }

    .g-instruction.tags::after {
        content: '';
        position: absolute;
        left: calc(100% + 3px);
        width: 75px;
        top: 13px;
        border-bottom: solid black 1px;
    } */

</style>