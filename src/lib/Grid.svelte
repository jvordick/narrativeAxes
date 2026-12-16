<script>
// @ts-nocheck

    import { gridState, visibility } from "../state.svelte";
    import { fly } from 'svelte/transition';
    const { rows, map } = $props();

    const descriptions = {
        'multimedia investigation': 'These pieces incorporate a wide range of media (literally multi-media) to tell a strong, often linear story. They tend to make use of temporal qualities, such as through video and audio elements, to reinforce an experience.',
        'dashboard': 'These pieces are data-rich and allow readers to access whatever information is most relevant to them. Dashboards are often used to report on entities within a certain category, such as schools in XYZ district or businesses registered as XYZ.',
        'one big chart': 'These pieces are literally one big chart. They are light on written text, and the minimal text that is included is often within the chart itself. They are not scrolly, but rather are static and simply extend longer than the height of the browser. They are sometimes zoomable.',
        'charticle': 'These pieces are more traditional journalistic articles with the inclusion of lots of charts. The charts (or other visuals) emphasize key points also expressed in the text and do not always make up the core narrative material.',
        'scrolly': 'These pieces are step-wise articles broken down into smaller bits separated by the scroll action. This form is often used for complex charts and diagrams that need to be slowly introduced to the reader. The form can also be used to emphasize scale differences, change over time, and other comparisons.',
        'explore for yourself': 'These pieces allow readers to explore raw data. They are less structured than a dashboard and usually take a full-page, immersive visual form. Though they can tell a story, the freeform exploration allowed by their lack of structure also means that each reader will likely derive a different takeaway.',
        'game': 'These pieces gamify data-driven reporting and allow readers to experience decision-making that often mimics real challenges. Some are more open-ended than others, and some are more narrative than others. Games have a ton of room for future experimentation, although they require significant buy-in from readers and should be reserved for topics that will garner appropriate attention.',
        'where do you fit in?': 'These pieces offer personalizable visuals and takeaways for readers depending on input characteristics, such as age, income, place of residence, etc. These pieces often contain larger narratives and then reserve space to allow the reader to understand their place within the broader story.'
    }

    let topperHeight = $state(0);

</script>

    {#if gridState.open}
        <div class="g-grid-wrapper" id="g-grid" transition:fly={{duration: 1000, y:1000, x:0, opacity: 1}}>
        <div bind:clientHeight={topperHeight}>
            <div class="g-title">
                {gridState.category}
                <button class="g-button" onclick={() => {gridState.open = false; gridState.category = ''; visibility.on = false; visibility.category = ''}}>X</button>
            </div>
            <div class="g-description">{descriptions[gridState.category]}</div>
        </div>
            <div class="g-scroll-container" style="height: calc(100% - {topperHeight}px);">
                <div class="g-grid">
                    {#each rows.filter(d => d.category == gridState.category) as img}
                        <div class="g-image-container">
                            <img 
                                src={img.fileName} 
                                alt={img.title} 
                            />
                            <a href="{img.link}">{img.title}</a>
                            <br/>
                            <div class="g-subtitle">
                                <span class="g-credit-text">{img.publication} {#if img.publication}|{/if} {img.date} | {img.creditLine} {img.graphics}</span>
                                <div class="g-tag-group">
                                    {#each img.tags.split(',') as tag}
                                        {#if tag != ''}
                                            <span class="g-tag" style="background-color:{map[tag.replaceAll(' ', '')] ?? '#ccc'}">{tag}</span>
                                        {/if}
                                    {/each}
                                </div>
                            </div>
                        </div>
                    {/each}
                </div>
            </div>
        </div>
    {/if}

<style>

    .g-grid-wrapper {
        position: absolute;
        top: 15%;
        left: 17.25%;
        width: 65%;
        height: 70%;
        background-color: #ffffffeb;
        border: solid black 1px;
        z-index: 65;
        overflow: hidden;
        box-sizing: border-box;
        @media (max-width: 600px) {
            width: 80%;
            left: 10%;
            height: 80%;
            top: 10%;
        }
    }

    .g-title {
        text-transform: uppercase;
        margin-bottom: 5px;
        font-size: 22px;
        text-align: left;
        position: sticky;
        background-color: black;
        color: white;
        padding: 5px;
        top: 0px;
        @media (max-width: 600px) {
            font-size: 18px;
        }
    }

    .g-button {
        position: absolute;
        top: 5px;
        right: 5px;
        background-color: white;
        box-shadow: none;
        border: solid black 1px;
        cursor: pointer;
    }

    .g-button:hover {
        background-color: #eaeaeabc;
    }

    .g-button:active {
        background-color: white;
    }

    .g-description {
        padding: 5px;
        font-size: 13px;
        color: #a1a1a1;
        border-bottom: solid black 1px;
    }

    .g-scroll-container {
        position: relative;
        overflow-y: scroll;
    }

    .g-grid {
        columns: 3 300px;
        column-gap: 5px;
        padding: 5px;
        overflow-y: scroll;
        overflow-x: hidden;
    }

    .g-image-container {
        max-width: 100%;
        height: auto;
        break-inside: avoid; 
        margin-bottom: 5px;
        color: black;
        border: solid black 1px;
        padding: 5px;
    }

    .g-image-container img {
        width: 100%;
    }

    .g-image-container a {
        color: black;
        font-weight: bold;
    }

    .g-credit-text {
        color: #a1a1a1;
        font-size: 13px;
    }

    .g-tag {
        color: white;
        font-size: 13px;
        padding-left: 5px; padding-right: 5px; padding-top: 1px; padding-bottom: 1px;
        border-radius: 0.75em;
        margin-left: 3px;
        border: solid black 1px;
        white-space: nowrap;
    }

    .g-tag-group {
        margin-top: 8px;
        white-space: nowrap;
    }

    .g-subtitle {
        margin-top: 3px;
        margin-bottom: 5px;
        line-height: 1.1;
    }

</style>