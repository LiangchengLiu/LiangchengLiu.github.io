---
layout: page
title: Awards
permalink: /awards/
nav: true
nav_order: 3
---

{% assign honors = site.data.cv | where: "title", "Honors & Awards" | first %}
<ul class="list-group list-group-flush">
  {% for award in honors.contents %}
    <li class="list-group-item px-0 py-3">
      <div class="d-flex flex-wrap justify-content-between align-items-baseline">
        <h5 class="font-weight-bold mr-3 mb-1">{{ award.title }}</h5>
        {% if award.year %}<span class="text-nowrap">{{ award.year }}</span>{% endif %}
      </div>
      <div>{{ award.institution }}</div>
      {% for detail in award.description %}
        <div class="small">{{ detail }}</div>
      {% endfor %}
    </li>
  {% endfor %}
</ul>
