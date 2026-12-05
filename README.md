# Considerations in Javascript

Quotes are tricky to deal with particularly multiple embedded quotes.

Avoid using quotes like:

  ```link.insertAdjacentHTML("beforebegin", '<span class=\'skiplink-span\'>Skip link connects to id=\'' + anchorHash + '\'</span>');```

Instead use:

  ```link.insertAdjacentHTML("beforebegin", '<span class="skiplink-span">Skip link connects to id="' + anchorHash + '"</span>');```
  
One situation where this is difficult is when you want to put double quotes within a double-quoted string, like in this href attribute here: 

  ```document.querySelector('body').insertAdjacentHTML('afterbegin','<aside id="wai-info-box" tabindex="-1" class="wai-error"><header>Missing skip link?<a href="javascript:document.querySelector("#wai-info-box").remove();" aria-label="dismiss">X</a></header><div>' + error + '</div></aside>');```

Instead of that, use &quot; entities, like this: 

  ```document.querySelector('body').insertAdjacentHTML('afterbegin','<aside id="wai-info-box" tabindex="-1" class="wai-error"><header>Missing skip link?<a href="javascript:document.querySelector(&quot;#wai-info-box&quot;).remove();" aria-label="dismiss">X</a></header><div>' + error + '</div></aside>');```

# Creating bookmarklets from Javascript

1. Copy Javascript to [Bookmarkleter](https://chriszarate.github.io/bookmarkleter/#1)
2. Copy encoded Bookmarklet from the above and paste into a text file
3. Search for \%22 and replace with %27 - the minifier converts "\'" to "\"" which causes problems when the code is copied into the [? ... original text was cut off]. 

# New build process 2026-11-28

This is an attempt to automate the process above.

Run this one time post-git-clone: 

```sh
npm install
```

Run this every time you want to build the bookmarklets:

```sh
npm run build
```

That will create some files in `build-output/`.  My goal is that they're identical to the files that would have been created by the older manual process higher up in this file. 

