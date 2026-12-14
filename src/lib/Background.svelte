<script>

    const explanations = {
        experiential: 'works that require a temporal experience (the passage of time) or digital/sensory interaction to be fully appreciated',
        discoverable: 'works that give viewers the freedom to derive their own takeaways',
        narrative: 'works driven by the author—often in a linear fashion—with a clear beginning, middle, and end',
        informative: 'works where the primary goal is communicating a clear thread of information, aided by multimedia elements',
    }

    const deselect = () => {
        if (visibility.on) {
            visibility.on = false;
            visibility.category = ''
        }
    }

</script>

    <div class="g-green"></div>
    <div class="g-yellow"></div>
    <div class="g-pink"></div>
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div class="g-blue" onclick={() => {deselect(); console.log('click')}}></div>
    <div class="g-center"></div>

    {#each Array(500) as _, i}
        <div class="g-vertical-line" style="left:calc(5px + {i * 5}px)"></div>
        <div class="g-horizontal-line" style="top:calc(5px + {i * 5}px)"></div>
    {/each}

    <div class="g-middle top">discoverable <br/><span>{explanations.discoverable}</span></div> 
    <div class="g-middle right">experiential <br/><span>{explanations.experiential}</span></div>
    <div class="g-middle left">informative <br/><span>{explanations.informative}</span></div>
    <div class="g-middle bottom">narrative <br/><span>{explanations.narrative}</span></div>

    <div class="g-credit">created by<br/>jillian vordick</div>
    <div class="g-interaction-text">click on a category to explore selected works</div>


<style>

    .g-middle {
        position: absolute;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
        font-size: 18px;
        line-height: 1;
        color: white;
        font-weight: bold;
        text-shadow: 0px 0px 2px black;
        text-align: center;
    }

    .g-middle span {
        font-size: 13px;
        font-weight: normal;
        color: white;
        text-shadow: none;
    }

    .g-middle.top {left: 50%; transform: translate(-50%); top: 10px; max-width: max-content;}
    .g-middle.bottom {left: 50%; transform: translate(-50%); bottom: 10px; max-width: max-content;}
    .g-middle.left {left: 10px; transform: translate(0, -50%); top: 50%;  max-width: 150px;}
    .g-middle.right {right: 10px; transform: translate(0, -50%); top: 50%;  max-width: 150px;}

    .g-credit {
        position: absolute; 
        bottom: 5px; 
        left: 5px; 
        color: rgba(255, 255, 255, 0.586);
        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif; 
        font-size: 11px;
    }

    .g-interaction-text {
        position: absolute;
        top: 5px;
        left: 5px;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
        color: rgba(255, 255, 255, 0.586);
        font-size: 11px;
        width: 130px;
    }

    .g-vertical-line {
        position: absolute;
        top: 0;
        height: 100%;
        border-right: #ffffff10 solid 1px;
    }

    .g-horizontal-line {
        position: absolute;
        left: 0;
        width: 100%;
        border-top: #ffffff10 solid 1px;
    }

    .g-blue {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-image: linear-gradient(to bottom left, rgba(98, 196, 238, 0.694), #ffffff00);
        opacity: 1;
    }

    .g-pink {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-image: linear-gradient(to top left, rgb(245, 154, 210), #ffffff00);
        opacity: 1;
    }

    .g-yellow {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-image: linear-gradient(to top right, yellow, #ffffff00);
        opacity: 1;
    }

    .g-green {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-image: linear-gradient(to bottom right, rgb(3, 134, 25), #ffffff00);
        opacity: 1;
    }

    .g-center {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 25%;
        height: 25%;
        background-image: radial-gradient(circle, rgba(255, 255, 255, 0.355) 10%, #ffffff00 50%);
        transform: translate(-50%, -50%);
        border-radius: 50%;
        opacity: 0.8;
        mix-blend-mode: luminosity;
    }
    
</style>