<script>
// @ts-nocheck

    import { gridState } from "../state.svelte";
    import { fly } from 'svelte/transition';
    const {rows} = $props();

    const map  = {
        video: 'deepskyblue',
        audio: 'orange',
        interactive: 'hotpink',
        dataviz: 'yellowgreen',
        illustration: 'mediumpurple'
    }

</script>

    {#if gridState.open}
        <div class="g-grid-wrapper" id="g-grid" transition:fly={{duration: 1000, y:1000, x:0, opacity: 1}}>
            <div class="g-title">
                {gridState.category}
                <button class="g-button" onclick={() => {gridState.open = false; gridState.category = ''}}>X</button>
            </div>
            <div class="g-scroll-container">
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
                                <span class="g-credit-text">{img.publication} | {img.date}</span>
                                {#each img.tags.split(',') as tag}
                                    {#if tag != ''}
                                        <span class="g-tag" style="background-color:{map[tag.replaceAll(' ', '')] ?? '#ccc'}">{tag}</span>
                                    {/if}
                                {/each}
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
        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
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
        background-color: aqua;
    }

    .g-button:active {
        background-color: yellow;
    }

    .g-scroll-container {
        position: relative;
        overflow-y: scroll;
        height: calc(100% - 50px);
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
        color: #ccc;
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

    .g-subtitle {
        margin-top: 5px;
        margin-bottom: 5px;
        line-height: 1.5;
    }

</style>