<script>
    import { fly } from 'svelte/transition';
    let open = $state(false);
</script>

<div class="g-open">
    what am i looking at
    <button onclick={() => open = !open}>?</button>
</div>

{#if open}
    <div class="g-explanation-container" id="open-container" transition:fly={{duration: 500, y: 0, x: 400, opacity: 1}}>
        Last year, I became obsessed with two ideas: archiving, and defining my own work.
        <br/><br/>
        <strong>On archiving:</strong>
        <br/><br/>
        I used to keep a list in my notes app of projects that inspired me. The list has also lived in a sticky note on my computer and in various google docs, but never somewhere that I could systematically add to. 
        <br/><br/>
        After experiencing and making regular use of the internal graphics archives during my time at The New York Times, I realized there would be significant value to formalizing my list. 
        At The Times, graphics are archived by graphic type, allowing for easy navigation when searching for a reference. 
        <br/><br/>
        While this is undoubtedly valuable, I had a different idea in mind. Last spring I was exploring various ideas for my masters thesis at Carnegie Mellon. 
        One of those ideas was to formulate a new paradigm for understanding journalistic graphics based on the form, rather than the content. I made a sketch of what this could look like (pictured below) and moved on with my semester.
        But the idea has stuck with me for the better part of a year now.
        <br/><br/>
        This is my attempt at bringing that idea to life.
        <br/><br/>
        <strong>On defining my own work:</strong>
        <br/><br/>
    </div>
{/if}

<style>

    .g-open {
        position: absolute;
        top: 5px;
        right: 5px;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
        color: white;
        font-size: 11px;
    }

    .g-open button {
        cursor: pointer;
        background-color: white;
        background-color: white;
        box-shadow: none;
        border: solid black 1px;
    }

    .g-open button:hover {
        background-color: aqua;
    }

    .g-open button:active {
        background-color: yellow;
    }

    .g-explanation-container {
        position: absolute;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
        width: 300px;
        height: 100%;
        top: 0px;
        right: 0px;
        background-color: white;
        padding: 5px;
    }
   
</style>