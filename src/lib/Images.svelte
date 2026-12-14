<script>
// @ts-nocheck

    import { contourDensity } from 'd3-contour'
    import { geoPath } from 'd3-geo'
    import { mean } from 'd3-array'
    import { explanationState, gridState } from '../state.svelte';
    import { visibility } from '../state.svelte';

    const {rows} = $props();

    let hovered = $state('');

    const imgMap = $derived(rows.map(d => {
        return {
            x: Number(d.left),
            y: Number(d.top)
        }
    }));

    const categoryMap = $derived(rows.filter(d => d.category != '').map(d => d.category))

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

    // $inspect()


</script>

<svg class="g-svg" viewBox="0 0 100 100">
    {#each contours as contour}
        <path d={geoPath()(contour)} class="g-contour"></path>
    {/each}
</svg>

<div class="g-images-container">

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
            onmouseover={() => !visibility.on ? hovered = img.fileName : hovered = ''}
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
        /* transition: filter 0.5s ease; */
    }

    .g-img-container img {
        width: 100%;
        height: auto;
        /* cursor: ; */
        border: solid rgb(158, 158, 8) 2px;
        box-sizing: border-box;
        /* filter: brightness(0.9); */
        @media (max-width: 600px) {
            width: 110px;
        }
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

    /* .g-hovered-info {
        position: absolute;
        width: 100%;
        left: 0px;
        top: 0px;
        padding: 3px;
        box-sizing: border-box;
        background-color: rgb(158, 158, 8);
        transform: translate(0%, -100%);
        border: solid rgb(158, 158, 8) 2px;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
        font-size: 13px;
        cursor: pointer;
    } */

    .g-svg {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
    }

    /* .g-svg-categories {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
    } */

    .g-contour {
        stroke-linecap: round;
        stroke-linejoin: round;
        stroke: #f4f4f435;
        stroke-width: 0.2; 
        fill: none;
        mix-blend-mode: multiply;
    }

    /* .g-contour-category {
        stroke-linecap: round;
        stroke-linejoin: round;
        stroke: #dddddd07;
        stroke-width: 0.5; 
        fill: none;
    } */

    .g-category-label {
        position: absolute;
        transform: translate(-50%, -50%);
        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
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
        /* transition: opacity 0.2s ease; */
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
        left: 0;
        top: 0;
        background-color: #0000008a;
        width: 100%;
        height: calc(100% - 6px);
        border: solid rgb(158, 158, 8) 2px;
        box-sizing: border-box;
        color: white;
        font-size: 28px;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
        text-align: center;
        display: flex;
        align-items: center; 
        justify-content: center;
        user-select: none;
    }

    .g-click-here.selectable {
        cursor: pointer;
    }

</style>