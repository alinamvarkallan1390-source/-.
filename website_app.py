#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""سایت خفن نیونی – اجرا روی لوکال هاست با Flask"""

from flask import Flask, render_template, request, jsonify, redirect, url_for
from datetime import datetime

app = Flask(__name__, template_folder="templates", static_folder="static")
app.secret_key = "neon-site-secret-key-change-me"

PROJECTS = [
    {
        "title": "بازی نیونی فضا",
        "desc": "بازی شوتinja فضا با کانواس و جاوااسکریپت.",
        "image": "https://via.placeholder.com/300x200/00f2ff/000000?text=Space+Shooter",
        "link": "#",
    },
    {
        "title": "ابزار تولید رمز عبور",
        "desc": "تولید رمز عبور قوی و تصادفی.",
        "image": "https://via.placeholder.com/300x200/00cec9/000000?text=Password+Generator",
        "link": "/tools/passgen",
    },
    {
        "title": "تبدیل واحدها",
        "desc": "تبدیل سریع واحدهای مختلف.",
        "image": "https://via.placeholder.com/300x200/6c5ce7/000000?text=Converter",
        "link": "/tools/converter",
    },
]


@app.route("/")
def index():
    """صفحه اصلی سایت"""
    return render_template("website/index.html", projects=PROJECTS)


@app.route("/tools/passgen")
def passgen():
    """صفحه تولید رمز عبور"""
    return render_template("website/passgen.html")


@app.route("/tools/converter")
def converter():
    """صفحه تبدیل واحد"""
    return render_template("website/converter.html")


@app.route("/api/time")
def api_time():
    """API زمان فعلی سرور"""
    return jsonify({"time": datetime.now().isoformat(), "status": "ok"})


@app.route("/contact", methods=["POST"])
def contact():
    """دریافت پیام تماس"""
    name = request.form.get("name", "")
    email = request.form.get("email", "")
    message = request.form.get("message", "")
    if not name or not message:
        return jsonify({"error": "لطفاً نام و پیام را وارد کنید."}), 400
    return jsonify({"success": f"پیام شما '{name}' با دریافت شد!"})


if __name__ == "__main__":
    print("=" * 50)
    print("🌐 سایت خفن نیونی اجرا شد!")
    print("📍 آدرس: http://localhost:5001")
    print("=" * 50)
    app.run(host="0.0.0.0", port=5001, debug=True)
