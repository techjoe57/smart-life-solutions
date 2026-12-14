### How Django discovers and registers application

***

The settings in `config/settings.py` make up the control panel of the Django project. Together, they tell Django which features to load, how to process web requests, where to save data, and how to manage users.

1. `INSTALLED APPS` (The Project's Active Features)
- What it does: It is a list of all the modular "apps" and plugins active in your Django project. This includes built-in tools (like the admin panel and authentication) as well as custom apps you create (like `blog` or `store`).

- Why it matters: Django only scans an app for database models, templates, and management commands if that app is listed here. If you build a new app and forget to add it to `INSTALLED_APPS`, Django will completely ignore its models.py file during migrations.


2. `MIDDLEWARE` (The Request & Response Security Checkpoints)

- What it does: It is an ordered list of hooks that inspect, modify, or block web requests before they reach your views, and responses before they go back to the user's browser.

- Why it matters: Middleware handles critical behind-the-scenes jobs automatically on every page load. For example, `AuthenticationMiddleware` attaches the logged-in `request.user` to every request, while `CsrfViewMiddleware` protects your forms from security attacks.


3. `DATABASES` (Your Data Storage Connection)

- What it does: It is a dictionary that configures which database engine Django uses (such as SQLite, PostgreSQL, or MySQL) and stores the credentials needed to connect to it.

- Why it matters: By default, Django sets up a lightweight SQLite file (`db.sqlite3`) under the `'default'` key so you can start coding immediately. When you launch a real website, you update this dictionary with your production database's name, username, password, and host address.


4. `ROOT_URLCONF` (Your Website's Main Traffic Router)

- What it does: It holds a Python import path (usually `'myproject.urls'`) pointing to the main `urls.py` file of your project.

- Why it matters: Whenever a user visits a web address on your site, Django looks at `ROOT_URLCONF` first to find the master map of URLs. From there, Django matches the URL pattern and routes the user to the right view function.


5. `STATIC_URL` (The Web Address for Design Assets)

- What it does: It defines the base URL prefix (by default `'/static/'`) that browsers use to request your CSS stylesheets, JavaScript files, and layout images.

- Why it matters: When you write `{% static 'css/style.css' %}` in an HTML template, Django combines STATIC_URL with your file path to generate `/static/css/style.css`. It tells Django's server where to serve design files from rather than treating them like normal web pages.

***

6. How Django Determines Which User Model to Use

Django determines which user model controls authentication by checking the `AUTH_USER_MODEL` setting in `settings.py`.

1. The Default Behavior: If you do not define `AUTH_USER_MODEL` in your settings, Django defaults to `'auth.User'`. This uses Django's built-in User model from the `django.contrib.auth app`.

2. Using a Custom User Model: If you create your own user model (for example, to let users log in with an email address instead of a username), you override this setting using the format `'app_name.ModelName'`:

![Python example](image.png)