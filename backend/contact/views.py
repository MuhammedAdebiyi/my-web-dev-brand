from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.core.mail import EmailMessage
from .models import ContactMessage

@api_view(['POST'])
def contact_view(request):
    name = request.data.get("name")
    email = request.data.get("email")
    subject = request.data.get("subject", "No subject provided")
    message = request.data.get("message")

    if not name or not email or not message:
        return Response(
            {"error": "Please fill in all required fields."},
            status=status.HTTP_400_BAD_REQUEST
        )

    ContactMessage.objects.create(
        name=name,
        email=email,
        subject=subject,
        message=message
    )

    # 📧 Compose the email
    email_subject = f"📩 Message from {name} <{email}>"
    email_body = f"""
    You have a new contact form submission:

    👤 Name: {name}
    ✉️ Email: {email}
    🧾 Subject: {subject}

    💬 Message:
    {message}

    -------------------------
    Reply directly to this email: {email}
    """

    mail = EmailMessage(
        subject=email_subject,
        body=email_body,
        from_email="devbyadebiyi@gmail.com", 
        to=["devbyadebiyi@gmail.com"],
        headers={"Reply-To": email},  
    )
    mail.send(fail_silently=False)

    return Response({"success": "Message sent successfully!"}, status=status.HTTP_200_OK)
