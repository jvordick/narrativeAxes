<script>
// @ts-nocheck

    import { contourDensity } from 'd3-contour'
    import { geoPath } from 'd3-geo'
    import { mean } from 'd3-array'

    import { gridState } from '../state.svelte';
    const {images} = $props();

    let hovered = $state('');

    const imgMap = $derived(images.map(d => {
        return {
            x: Number(d.left),
            y: Number(d.top)
        }
    }));

    const categoryMap = $derived(images.map(d => d.category))

    const contours = $derived(contourDensity()
        // @ts-ignore
        .x(d => (d.x))
        // @ts-ignore
        .y(d => (d.y))
        .size([100, 100])
        .bandwidth(15)
        .thresholds(30)
        (imgMap));

    
    const centerPoint = (category) => {
        const avgLefts = mean(images.filter(d => d.category == category).map(d => Number(d.left)))
        const avgTops = mean(images.filter(d => d.category == category).map(d => Number(d.top)))
        return [avgLefts, avgTops]
    }

    const createCategoryMap = (category) => {
        return images.filter(d => d.category == category).map(d => {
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

    // $inspect(contoursByCategory('game'))


</script>

<div class="g-images-container">

    <svg class="g-svg" viewBox="0 0 100 100">
        {#each contours as contour}
            <path d={geoPath()(contour)} class="g-contour"></path>
        {/each}
    </svg>

    <!-- <svg class="g-svg-categories" viewBox="0 0 100 100">
        {#each categoryMap as category}
            {#each (contoursByCategory(category)) as contour}
                <path d={geoPath()(contour)} class="g-contour-category"></path>
            {/each}
        {/each}
    </svg> -->

    {#each images as img}
    {@const left = img.left}
    {@const top = img.top}
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <!-- svelte-ignore a11y_mouse_events_have_key_events -->
        <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
        <div 
            class="g-img-container"
            class:hovered={(hovered) && img.category == (images.find(d => d.fileName == hovered)?.category)}
            class:notHovered={(gridState.open == true) || ((hovered) && (images.find(d => d.fileName == hovered)?.category != img.category))}
            onmouseover={() => hovered = img.fileName}
            onmouseleave={() => hovered = ''}
        >
            <img 
                src={img.fileName} 
                alt={img.title} 
                style="left:{left}%; top:{top}%"
            />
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
            class:notHovered={gridState.open == true || ((hovered) && (images.find(d => d.fileName == hovered)?.category != category))}
            onmouseover={() => hovered = (images.find(d => d.category == category)?.fileName)}
            onmouseleave={() => hovered = ''}
            onclick={() => {gridState.open = !gridState.open; gridState.category = category}}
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

    .g-img-container img {
        position: absolute;
        width: 200px;
        height: auto;
        transform: translate(-50%, -50%);
        transition: filter 0.2s ease;
        cursor: pointer;
        border: solid rgb(158, 158, 8) 2px;
        /* filter: brightness(0.9); */
        @media (max-width: 600px) {
            width: 110px;
        }
    }

    .g-img-container.hovered img {
        z-index: 50;
        filter: brightness(1);
    }

    .g-img-container:hover img {
        transform: scale(1.3) translate(-30%, -30%);
        z-index: 55;
    }

    .g-img-container.notHovered img {
        filter: brightness(0.4) saturate(0) opacity(0.9);
        mix-blend-mode: screen;
    }

    .g-svg {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
    }

    .g-svg-categories {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
    }

    .g-contour {
        stroke-linecap: round;
        stroke-linejoin: round;
        stroke: #dddddd21;
        stroke-width: 0.5; 
        fill: none;
        mix-blend-mode: multiply;
    }

    .g-contour-category {
        stroke-linecap: round;
        stroke-linejoin: round;
        stroke: #dddddd07;
        stroke-width: 0.5; 
        fill: none;
    }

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
        @media (max-width: 600px) {
            font-size: 13px;
            padding: 3px 5px 3px 5px;
        }
    }

    .g-category-label.notHovered {
        visibility: hidden;
    }

    .g-category-label:hover {
        background-color: aqua;
        border: solid black 2px;
    }

    .g-category-label:active {
        background-color: yellow;
        border: solid black 2px;
    }

</style>