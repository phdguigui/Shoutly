using Shoutly.API;
using Shoutly.API.Hubs.OverlayHub;
using Shoutly.Application;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

builder.Services.AddSwaggerGen();

// Add services to the container.
builder.Services.AddApi();
builder.Services.AddApplication();

builder.Services.AddSignalR();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.MapHub<OverlayHub>("/overlay-hub");

app.Run();
